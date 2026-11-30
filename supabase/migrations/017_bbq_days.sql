-- 2026-11-30 연박 손님: 숯불을 날짜별로 받음
-- responses.bbq_days = [{"date":"2026-12-05","time":"19:00"}, {"date":"2026-12-06","time":null}]
-- bbq_time 은 그대로 둠 (가장 이른 숯불 시간 — 1박 손님·기존 문자와 호환)
alter table public.responses add column if not exists bbq_days jsonb;

drop function if exists public.submit_response(text,int,int,time,time,text,text,boolean);
create or replace function public.submit_response(
  p_code text, p_people int, p_pets int, p_checkin_time time,
  p_bbq_time time, p_memo text, p_phone text, p_agree boolean,
  p_bbq_days jsonb default null)
returns boolean
language plpgsql security definer set search_path = public as $$
declare
  v_res  public.reservations;
  v_room public.rooms;
  v_day  jsonb;
  v_d    date;
  v_t    time;
  v_days jsonb := null;
  v_bbq  time := p_bbq_time;
begin
  select * into v_res from public.reservations
   where code = p_code and status = 'active' and checkin + nights >= public.kst_today();
  if not found then raise exception '예약을 찾을 수 없습니다'; end if;
  select * into v_room from public.rooms where name = v_res.room;

  if p_people is null or p_people < 2 or p_people > v_room.max_people then
    raise exception '인원이 범위를 벗어났습니다'; end if;
  if coalesce(p_pets,0) < 0 or coalesce(p_pets,0) > v_room.max_pets then
    raise exception '반려견 수가 범위를 벗어났습니다'; end if;
  if p_checkin_time is null or p_checkin_time < '15:00' or p_checkin_time > '21:00' then
    raise exception '입실 시간은 15:00~21:00입니다'; end if;

  -- 날짜별 숯불 (연박): 머무는 날짜만, 시간은 17:00~20:00 또는 null(안 함)
  if p_bbq_days is not null and jsonb_typeof(p_bbq_days) = 'array' and jsonb_array_length(p_bbq_days) > 0 then
    v_days := '[]'::jsonb; v_bbq := null;
    for v_day in select * from jsonb_array_elements(p_bbq_days) loop
      v_d := (v_day->>'date')::date;
      if v_d < v_res.checkin or v_d >= v_res.checkin + v_res.nights then
        raise exception '숯불 날짜가 숙박 기간을 벗어났습니다'; end if;
      v_t := nullif(v_day->>'time','')::time;
      if v_t is not null and (v_t < '17:00' or v_t > '20:00') then
        raise exception '숯불 시간은 17:00~20:00입니다'; end if;
      v_days := v_days || jsonb_build_object('date', v_d, 'time', to_char(v_t,'HH24:MI'));
      if v_t is not null and (v_bbq is null or v_t < v_bbq) then v_bbq := v_t; end if;
    end loop;
  elsif v_bbq is not null and (v_bbq < '17:00' or v_bbq > '20:00') then
    raise exception '숯불 시간은 17:00~20:00입니다';
  end if;

  if v_res.need_phone then
    if p_phone is null or p_phone !~ '^01[016789]-[0-9]{3,4}-[0-9]{4}$' then
      raise exception '휴대폰 번호 형식이 올바르지 않습니다'; end if;
    if not coalesce(p_agree,false) then
      raise exception '개인정보 수집·이용 동의가 필요합니다'; end if;
  end if;

  insert into public.responses as s
    (reservation_id, people, pets, checkin_time, bbq_time, bbq_days, memo, phone, privacy_agreed_at)
  values
    (v_res.id, p_people, coalesce(p_pets,0), p_checkin_time, v_bbq, v_days, left(p_memo,500),
     case when v_res.need_phone then p_phone end,
     case when v_res.need_phone then now() end)
  on conflict (reservation_id) do update set
    people = excluded.people, pets = excluded.pets,
    checkin_time = excluded.checkin_time, bbq_time = excluded.bbq_time, bbq_days = excluded.bbq_days,
    memo = excluded.memo,
    phone = coalesce(excluded.phone, s.phone),
    privacy_agreed_at = coalesce(excluded.privacy_agreed_at, s.privacy_agreed_at),
    updated_at = now();
  return true;
end;
$$;
grant execute on function public.submit_response(text,int,int,time,time,text,text,boolean,jsonb) to anon, authenticated;

-- 직원 화면: 기간에 '머무는' 예약 모두 (연박 손님이 이전 주에 입실했어도 보이게) + 날짜별 숯불
create or replace function public.staff_week(p_token text, p_from date, p_to date) returns json
language plpgsql stable security definer set search_path = public as $$
begin
  if not public._staff_token_ok(p_token) then raise exception 'invalid_token'; end if;
  return json_build_object(
    'rooms', (select coalesce(json_agg(r), '[]'::json) from public.rooms r),
    'reservations', (
      select coalesce(json_agg(x order by x.checkin), '[]'::json) from (
        select v.id, v.code, v.room, v.checkin, v.nights, v.guest_name, v.pms_phone,
               v.need_phone, v.paid, v.fee_hold, v.pms_memo, v.source,
               v.memo_people, v.memo_pets, v.bbq_prepaid,
               v.link_sent_at, v.checkin_sent_at, v.fee_sent_at, v.fee_amount,
               v.contact_phone, v.contact_name,
               (select row_to_json(s) from (
                  select people, pets, checkin_time, bbq_time, bbq_days, memo, phone
                  from public.responses where reservation_id = v.id) s) as response
        from public.reservations v
        where v.status = 'active' and v.checkin <= p_to and v.checkin + v.nights > p_from) x));
end;
$$;

-- 봇: 날짜별 숯불 포함
create or replace function public.bot_day(p_token text, p_date date, p_by text default 'checkin')
returns json
language plpgsql stable security definer set search_path = public as $$
begin
  if not public._bot_ok(p_token) then raise exception 'invalid_bot_token'; end if;
  return json_build_object(
    'rooms', (select coalesce(json_agg(r), '[]'::json) from public.rooms r),
    'reservations', (
      select coalesce(json_agg(x order by x.room), '[]'::json) from (
        select v.*,
          (select row_to_json(s) from (
             select people, pets, checkin_time, bbq_time, bbq_days, memo, phone
             from public.responses where reservation_id = v.id) s) as response
        from public.reservations v
        where v.status = 'active'
          and case when p_by = 'checkout' then v.checkin + v.nights = p_date else v.checkin = p_date end) x));
end;
$$;
