// 선 아이콘 (Lucide, ISC 라이선스) — 이모지 대신 기종과 상관없이 같은 모양
window.ic = (() => {
  const ICONS = {"history": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 7v5l4 2\"/>", "phone": "<path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\"/>", "edit": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/><path d=\"m15 5 4 4\"/>", "nophone": "<path d=\"M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91\"/><line x1=\"22\" x2=\"2\" y1=\"2\" y2=\"22\"/>", "game": "<line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\"/><line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\"/><line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\"/><line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\"/><path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z\"/>", "pin": "<path d=\"M12 17v5\"/><path d=\"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z\"/>", "msg": "<path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\"/>", "memo": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"M12 11h4\"/><path d=\"M12 16h4\"/><path d=\"M8 11h.01\"/><path d=\"M8 16h.01\"/>", "pause": "<rect x=\"14\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/><rect x=\"6\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/>", "check": "<path d=\"M20 6 9 17l-5-5\"/>", "alert": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>", "home": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>", "cart": "<circle cx=\"8\" cy=\"21\" r=\"1\"/><circle cx=\"19\" cy=\"21\" r=\"1\"/><path d=\"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12\"/>", "receipt": "<path d=\"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z\"/><path d=\"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8\"/><path d=\"M12 17.5v-11\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>", "wallet": "<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\"/><path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\"/>", "x": "<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>", "chev": "<path d=\"m9 18 6-6-6-6\"/>", "menu": "<line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\"/><line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\"/><line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\"/>"};
  return (name, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ""}</svg>`;
})();
// 직원 화면 공통 왼쪽 메뉴
//  · 넓은 화면(900px 이상): 왼쪽에 항상 보이는 메뉴
//  · 휴대폰: 상단 ☰ 버튼 → 왼쪽에서 메뉴가 열림
// 메뉴 추가는 아래 MENU 배열에 한 줄 추가하면 됩니다.
(function(){
  const MENU = [
    { href: "./",              label: "입실 현황", icon: "home", match: p => !/(purchase|receipt)\.html$/.test(p) },
    { href: "./purchase.html", label: "구매요청",  icon: "cart", match: p => p.endsWith("purchase.html") },
    { href: "./receipt.html",  label: "간이영수증", icon: "receipt", match: p => p.endsWith("receipt.html") },
  ];

  const css = `
  .snav{position:fixed;top:0;left:0;bottom:0;width:208px;background:var(--card);border-right:1px solid var(--line);padding:22px 12px;z-index:30;display:flex;flex-direction:column;gap:4px;transition:transform .2s}
  .snav .sbrand{font-size:12px;letter-spacing:.2em;color:var(--sub);padding:0 10px 14px}
  .ic{flex:none;vertical-align:-3px}
  .snav .ic{width:18px;height:18px} .menubtn .ic{width:20px;height:20px}
  .snav a{display:flex;align-items:center;gap:10px;padding:11px 12px;border-radius:10px;color:var(--ink);text-decoration:none;font-weight:600;font-size:15px}
  .snav a:hover{background:var(--bg)}
  .snav a.on{background:var(--accent);color:#fff}
  .snav-bg{position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:29;opacity:0;pointer-events:none;transition:opacity .2s}
  .menubtn{display:none;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:10px;width:44px;height:44px;font-size:18px;margin-right:8px;flex:0 0 auto}
  @media (min-width:900px){ body{padding-left:208px} }
  @media (max-width:899px){
    .snav{transform:translateX(-100%);box-shadow:4px 0 20px rgba(0,0,0,.15)}
    body.nav-open .snav{transform:none}
    body.nav-open .snav-bg{opacity:1;pointer-events:auto}
    .menubtn{display:inline-flex;align-items:center;justify-content:center}
    .top{align-items:center !important}
    .top > .brand:first-of-type{flex:1}
  }
  body.locked .snav, body.locked .snav-bg, body.locked .menubtn{display:none !important}
  body.locked{padding-left:0 !important}
  @media (prefers-reduced-motion:reduce){ .snav,.snav-bg{transition:none} }`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  const path = location.pathname;
  const nav = document.createElement("nav");
  nav.className = "snav"; nav.setAttribute("aria-label", "직원 메뉴");
  nav.innerHTML = `<div class="sbrand">NARINSOOM</div>` + MENU.map(m =>
    `<a href="${m.href}" class="${m.match(path) ? "on" : ""}"${m.match(path) ? ' aria-current="page"' : ""}>${ic(m.icon)}${m.label}</a>`).join("");
  const bg = document.createElement("div"); bg.className = "snav-bg";
  document.body.prepend(bg); document.body.prepend(nav);

  const btn = document.createElement("button");
  btn.className = "menubtn"; btn.type = "button"; btn.setAttribute("aria-label", "메뉴 열기"); btn.innerHTML = ic("menu");
  document.querySelectorAll(".top").forEach(t => t.prepend(btn.cloneNode(true)));
  const toggle = open => document.body.classList.toggle("nav-open", open);
  document.addEventListener("click", e => {
    if(e.target.closest(".menubtn")) return toggle(true);
    if(e.target === bg) return toggle(false);
  });
  document.addEventListener("keydown", e => { if(e.key === "Escape") toggle(false); });
})();
