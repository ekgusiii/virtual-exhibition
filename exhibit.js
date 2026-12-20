// 전시 장치 — 입장 화면 · 작품 설명 · 관람 순서 안내 · 관객의 감각 기록
// index.html(하나의 공간)에 얹는 레이어. 3D 로직은 건드리지 않고, 상태만 읽어서 HTML로 보여준다.

/* ---------- 전시 정보 (여기만 고치면 전체에 반영) ---------- */
export const EXHIBITION = {
  title: '남은 감각',
  en: 'WHAT REMAINS',
  question: '기억에 남는 전시는<br>어떤 감각으로 남아 있나요?',
  artist: '김다현',
  year: '2026',
  medium: '3D 조형 · WebGL',
};

// 감각 기록을 모으고 싶을 때 — 폼 서비스(Formspree, Google Apps Script 등)의 주소를 넣으면 기록이 POST로 함께 전송된다. 비워두면 이 기기에만 저장.
const RECORD_ENDPOINT = '';

/* ---------- 작품 (조형물 12점) — 번호는 코드의 형태 순서와 같다 ---------- */
const WORKS = [
  { title: '구멍', sense: '시선이 빠져나가는 감각', desc: '구멍이 숭숭 뚫린 흰 덩어리. 구멍마다 시선이 다른 쪽으로 새어 나간다.', role: '어디를 보고 있는지 잊게 하는, 방향 상실의 첫 단서.' },
  { title: '엇갈린 빔', sense: '길이 겹치는 감각', desc: '서로 엇갈려 기댄 철 빔. 어느 쪽이 받치고 어느 쪽이 기대는지 알 수 없다.', role: '지나갈 길과 막힌 길을 구분하기 어렵게 하는 구조.' },
  { title: '되돌아오는 고리', sense: '끝이 없는 감각', desc: '서 있는 뫼비우스 띠. 따라가면 처음 자리로 돌아온다.', role: '같은 곳을 도는 듯한 반복의 감각.' },
  { title: '어긋난 층', sense: '조금씩 밀려나는 감각', desc: '층마다 조금씩 돌아가며 쌓인 판. 하나하나는 반듯한데 전체는 기울어 있다.', role: '작은 어긋남이 쌓여 길을 잃게 되는 과정.' },
  { title: '구겨진 기억', sense: '흐릿한 윤곽의 감각', desc: '구겨진 면으로 깎인 파편 덩어리. 보는 자리마다 다른 모양이 된다.', role: '기억이 떠올릴 때마다 달라진다는 것.' },
  { title: '덮인 기둥', sense: '가려진 형체의 감각', desc: '천으로 덮인 기둥. 주름 아래에 무엇이 있는지 보이지 않는다.', role: '알 수 없는 것 앞에서 느끼는 낯섦.' },
  { title: '물방울', sense: '투명한 경계의 감각', desc: '유리로 된 물방울. 안이 비쳐 보이지만 경계는 분명하지 않다.', role: '벽인지 빈 곳인지 가늠하기 어려운 경계.' },
  { title: '굽이치는 벽', sense: '따라 걷는 감각', desc: '길게 굽이치는 벽. 위로 갈수록 얇아져 칼날처럼 선다.', role: '벽을 따라 걷다 방향을 놓치게 하는 동선.' },
  { title: '잘린 원기둥', sense: '어긋난 단면의 감각', desc: '비스듬히 잘려 어긋난 가느다란 원기둥.', role: '익숙한 형태가 갑자기 낯설어 보이는 순간.' },
  { title: '감아 오르는 띠', sense: '올려다보는 감각', desc: '감아 올라가는 가는 띠. 위로 갈수록 좁아지며 시선을 끌어올린다.', role: '몸을 작게 느끼게 하는 수직의 축.' },
  { title: '비틀린 첨탑', sense: '압도되는 감각', desc: '비틀리며 솟는 첨탑.', role: '공간의 높이로 관객의 크기를 다시 가늠하게 한다.' },
  { title: '구부러진 벽', sense: '휘어지는 시야의 감각', desc: '윗선이 톱니처럼 솟은 구부러진 벽.', role: '똑바로 걷는다고 믿는 방향이 휘어 있다는 감각.' },
];

/* ---------- 공간 (설치 5곳) ---------- */
const ROOMS = {
  hall:   { title: '멀어지는 문', sense: '닿지 않는 감각', desc: '어두운 복도. 걸을수록 끝의 문이 멀어진다.', role: '가도 도착하지 않는 감각.' },
  cubes:  { title: '떠 있는 방', sense: '바라보는 공간의 감각', desc: '여섯 얼굴로 바뀌는 큐브의 방. 가까이 가면 피하고, 가만히 있으면 다가온다.', role: '공간이 관객에게 반응하는 감각.' },
  office: { title: '안개 낀 사무실', sense: '익숙한 곳이 낯설어지는 감각', desc: '안개 낀 사무실. 오래 서 있으면 멀리서 형체가 다가온다.', role: '일상의 장소가 낯설게 바뀌는 순간.' },
  ink:    { title: '먹의 장면들', sense: '장면으로 남는 감각', desc: '먹으로 그린 여섯 장면. 장면마다 다른 방식으로 반응한다.', role: '기억이 장면으로 남는 방식.' },
  slit:   { title: '틈', sense: '소리와 정적의 감각', desc: '하얗게 닫힌 방. 낮은 틈 너머로 발만 보이는 그림자들이 소리를 낸다.', role: '소란이 한순간에 끊기는 정적.' },
};
const ROOM_ORDER = ['hall', 'cubes', 'office', 'ink', 'slit'];
const pad = n => String(n).padStart(2, '0');

const CSS = `
  .ex-btn { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; padding: 0; letter-spacing: inherit; }
  #exHud { text-shadow: 0 0 6px #000, 0 0 12px #000; position: fixed; right: calc(22px + env(safe-area-inset-right)); top: calc(18px + env(safe-area-inset-top)); z-index: 7; display: flex; gap: 18px; align-items: center; font-size: 10.5px; letter-spacing: .28em; color: #8a8a8a; opacity: 0; transition: opacity 2s ease; pointer-events: none; }
  #exHud.on { opacity: .8; pointer-events: auto; }
  #exHud .ex-btn { color: #bdbdbd; opacity: .75; } #exHud .ex-btn:hover { opacity: 1; }
  #exLabel { position: fixed; left: calc(34px + env(safe-area-inset-left)); bottom: 34px; width: min(330px, calc(100vw - 68px)); z-index: 6; pointer-events: none; opacity: 0; transform: translateY(6px); transition: opacity 1.2s ease, transform 1.2s ease; border-left: 1px solid rgba(255,255,255,.28); padding: 14px 18px 14px 18px; background: rgba(0,0,0,.62); -webkit-backdrop-filter: blur(5px); backdrop-filter: blur(5px); color: #cfcfcf; box-sizing: border-box; }
  #exLabel.on { opacity: .94; transform: none; }
  #exLabel .no { font-size: 10px; letter-spacing: .4em; color: #7a7a7a; }
  #exLabel .ti { margin-top: 8px; font-size: 17px; font-weight: 300; letter-spacing: .18em; color: #eee; }
  #exLabel .me { margin-top: 6px; font-size: 10.5px; letter-spacing: .16em; color: #858585; }
  #exLabel .ds { margin-top: 14px; font-size: 12.5px; line-height: 1.9; letter-spacing: .06em; color: #bcbcbc; word-break: keep-all; }
  #exLabel .rl { margin-top: 12px; font-size: 11.5px; line-height: 1.85; letter-spacing: .05em; color: #8d8d8d; word-break: keep-all; }
  #exLabel .rl b { display: block; font-weight: 400; font-size: 10px; letter-spacing: .3em; color: #6e6e6e; margin-bottom: 3px; }
  body.touch #exLabel { bottom: auto; top: calc(58px + env(safe-area-inset-top)); left: calc(18px + env(safe-area-inset-left)); width: min(300px, calc(100vw - 36px)); }
  body.touch #exLabel .ds, body.touch #exLabel .rl { font-size: 11px; line-height: 1.75; }
  .exMk { position: fixed; left: 0; top: 0; z-index: 3; pointer-events: none; font-size: 10px; letter-spacing: .3em; color: #cfcfcf; opacity: 0; transition: opacity .8s ease; white-space: nowrap; will-change: transform; }
  .exMk i { display: block; font-style: normal; transform: translate(-50%, -50%); padding-left: .3em; }
  .exMk.on { opacity: .34; } .exMk.seen.on { opacity: .14; } .exMk.next.on { opacity: .95; }
  .exMk.next i::after { content: 'NEXT'; display: block; margin-top: 7px; font-size: 8px; letter-spacing: .4em; color: #9a9a9a; }
  .exMk.next i::before { content: ''; display: block; width: 1px; height: 26px; background: rgba(255,255,255,.55); margin: 0 auto 8px; }
  #exArrow { text-shadow: 0 0 6px #000; position: fixed; left: 0; top: 0; z-index: 6; pointer-events: none; opacity: 0; transition: opacity .8s ease; font-size: 10px; letter-spacing: .3em; color: #d0d0d0; will-change: transform; }
  #exArrow.on { opacity: .75; }
  #exArrow { text-align: center; } #exArrow i { display: block; width: 18px; height: 18px; margin: 0 auto; font-style: normal; font-size: 18px; line-height: 18px; text-align: center; transform-origin: 50% 50%; }
  #exArrow span { display: block; margin-top: 6px; text-align: center; font-size: 8.5px; letter-spacing: .35em; color: #8e8e8e; }
  #exToast { position: fixed; left: 50%; bottom: 24vh; transform: translateX(-50%); z-index: 8; width: max-content; max-width: calc(100vw - 40px); box-sizing: border-box; text-align: center; font-size: 14px; letter-spacing: .22em; line-height: 1.9; color: #f0f0f0; background: rgba(0,0,0,.72); border: 1px solid rgba(255,255,255,.3); padding: 16px 28px; opacity: 0; transition: opacity 1.6s ease; pointer-events: none; word-break: keep-all; }
  @keyframes exPulse { 0%,100% { color: #bdbdbd; text-shadow: none; } 50% { color: #fff; text-shadow: 0 0 10px #fff; } }
  #exHud .pulse { animation: exPulse 1.4s ease-in-out infinite; opacity: 1; }
  #exToast.on { opacity: 1; }
  .exPanel { position: fixed; z-index: 9; background: rgba(0,0,0,.88); -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); color: #c4c4c4; opacity: 0; pointer-events: none; transition: opacity .6s ease; -webkit-user-select: text; user-select: text; overflow-y: auto; -webkit-overflow-scrolling: touch; overscroll-behavior: contain; }
  .exPanel.on { opacity: 1; pointer-events: auto; }
  .exPanel h2 { margin: 0; font-weight: 300; font-size: 13px; letter-spacing: .5em; color: #eee; }
  .exPanel .x { position: absolute; right: 18px; top: 14px; font-size: 20px; color: #999; }
  #exGuide { right: 0; top: 0; bottom: 0; width: min(350px, 100vw); padding: 54px 28px 40px; border-left: 1px solid rgba(255,255,255,.14); transform: translateX(14px); transition: opacity .6s ease, transform .6s ease; }
  #exGuide.on { transform: none; }
  #exGuide p { margin: 16px 0 0; font-size: 12px; line-height: 1.9; letter-spacing: .05em; color: #9a9a9a; word-break: keep-all; }
  #exGuide ol { margin: 22px 0 0; padding: 0; list-style: none; }
  #exGuide ol li { display: flex; gap: 14px; margin-bottom: 14px; font-size: 12px; line-height: 1.8; letter-spacing: .05em; color: #bdbdbd; word-break: keep-all; }
  #exGuide ol li b { flex: none; width: 18px; font-weight: 400; font-size: 10px; letter-spacing: .1em; color: #6f6f6f; padding-top: 2px; }
  #exGuide h3 { margin: 30px 0 10px; font-weight: 400; font-size: 10px; letter-spacing: .4em; color: #777; }
  #exGuide ul { margin: 0; padding: 0; list-style: none; }
  #exGuide ul li { display: flex; gap: 12px; align-items: baseline; padding: 6px 0; font-size: 12px; letter-spacing: .08em; color: #8e8e8e; border-bottom: 1px solid rgba(255,255,255,.06); }
  #exGuide ul li em { font-style: normal; flex: none; width: 22px; font-size: 10px; color: #6a6a6a; letter-spacing: .1em; }
  #exGuide ul li span { flex: 1; } #exGuide ul li u { text-decoration: none; font-size: 10px; color: #6a6a6a; }
  #exGuide ul li.seen { color: #dcdcdc; } #exGuide ul li.seen u { color: #cfcfcf; }
  #exRec { inset: 0; display: flex; align-items: center; justify-content: center; padding: 20px; box-sizing: border-box; background: rgba(0,0,0,.9); }
  #exRec .box { position: relative; width: min(460px, 100%); max-height: 100%; overflow-y: auto; padding: 8px 4px; }
  #exRec .q { margin: 0; font-size: 14px; line-height: 2; letter-spacing: .1em; color: #dcdcdc; word-break: keep-all; }
  #exRec .sub { margin: 8px 0 0; font-size: 11.5px; line-height: 1.9; letter-spacing: .05em; color: #7d7d7d; word-break: keep-all; }
  #exRec label { display: block; margin-top: 20px; font-size: 10px; letter-spacing: .4em; color: #858585; }
  #exRec input, #exRec textarea { display: block; width: 100%; box-sizing: border-box; margin-top: 8px; padding: 8px 0; background: none; border: 0; border-bottom: 1px solid rgba(255,255,255,.22); border-radius: 0; color: #eee; font: inherit; font-size: 14px; letter-spacing: .05em; outline: none; -webkit-user-select: text; user-select: text; }
  #exRec textarea { resize: none; height: 92px; line-height: 1.8; margin-top: 22px; font-size: 15px; }
  #exRec .chips { display: flex; gap: 14px; align-items: center; margin-top: 14px; font-size: 11px; letter-spacing: .15em; color: #5f5f5f; } #exRec .chips .ex-btn { color: #9a9a9a; border: 1px solid rgba(255,255,255,.2); border-radius: 14px; padding: 4px 12px; } #exRec .chips .ex-btn:hover { color: #fff; border-color: rgba(255,255,255,.5); }
  #exRec .row .sm { font-size: 10px; letter-spacing: .2em; color: #666; margin-left: auto; }
  #exRec input:focus, #exRec textarea:focus { border-bottom-color: rgba(255,255,255,.6); }
  #exRec ::placeholder { color: #4d4d4d; }
  #exRec .row { display: flex; gap: 22px; align-items: center; margin-top: 30px; font-size: 11.5px; letter-spacing: .3em; }
  #exRec .row .ex-btn { color: #9a9a9a; } #exRec .row .go { color: #eee; border-bottom: 1px solid rgba(255,255,255,.5); padding-bottom: 3px; }
  #exRec .done { display: none; } #exRec.sent .done { display: block; } #exRec.sent .form { display: none; }
  #exRec .mine { margin-top: 26px; } #exRec .mine div { padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,.07); font-size: 12px; line-height: 1.8; letter-spacing: .05em; color: #9d9d9d; word-break: keep-all; }
  #exRec .mine div b { font-weight: 400; color: #6a6a6a; font-size: 10px; letter-spacing: .3em; margin-right: 8px; }
  /* 입장 화면 */
  #intro { padding: 0 28px; box-sizing: border-box; gap: 0 !important; }
  #intro .ex { max-width: 560px; display: flex; flex-direction: column; align-items: center; text-align: center; }
  #intro .ex > * { opacity: 0; animation: exFade 2.2s forwards; }
  #intro .ex .c1 { font-size: 10.5px; letter-spacing: .5em; color: #666; animation-delay: .3s; padding-left: .5em; }
  #intro .ex h1 { margin: 22px 0 0 !important; font-size: 16px !important; letter-spacing: .9em !important; padding-left: .9em; font-weight: 200; color: #ececec; animation-delay: .8s !important; }
  #intro .ex .en { margin-top: 12px; font-size: 10px; letter-spacing: .5em; color: #6a6a6a; padding-left: .5em; animation-delay: 1.2s; }
  #intro .ex .q { margin-top: clamp(30px, 7vh, 58px); font-size: clamp(15px, 2.6vw, 18px); line-height: 2.1; letter-spacing: .14em; color: #e2e2e2; font-weight: 300; word-break: keep-all; animation-delay: 2.2s; }
  #intro .ex .d { margin-top: clamp(26px, 6vh, 46px); font-size: 12px; line-height: 2.1; letter-spacing: .08em; color: #8a8a8a; word-break: keep-all; animation-delay: 3.6s; }
  #intro .ex .g { margin-top: clamp(20px, 4.5vh, 32px); font-size: 11px; line-height: 2.1; letter-spacing: .08em; color: #666; word-break: keep-all; animation-delay: 4.8s; }
  #intro .ex .k { margin-top: 14px; font-size: 10px; letter-spacing: .24em; color: #555; animation-delay: 5.4s; }
  #intro .h { animation-delay: 5.8s !important; letter-spacing: .2em; }
  @keyframes exFade { to { opacity: 1; } }
`;

export function createExhibit({ THREE, camera, giants, getState, ui }) {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  document.title = EXHIBITION.title + ' — ' + EXHIBITION.en;

  /* ---------- 1. 입장 화면 ---------- */
  const intro = document.getElementById('intro');
  if (intro) {
    intro.innerHTML = `<div class="ex">
      <div class="c1">온라인 가상 전시 · ${EXHIBITION.year}</div>
      <h1>${EXHIBITION.title}</h1>
      <div class="en">${EXHIBITION.en}</div>
      <div class="q">${EXHIBITION.question}</div>
      <div class="d">작품보다 방향감 상실이라는 낯선 감각이<br>오래 남았습니다.<br>이 전시는 그 감각을 다시 만들어 본 것입니다.</div>
      <div class="g">${WORKS.length}점의 조형물과 ${ROOM_ORDER.length}개의 공간 · 순서 없이 자유롭게 둘러보세요<br>가까이 가면 설명이 나타나고, 닿으면 다른 공간으로 들어갑니다</div>
      <div class="k">${ui.isTouch ? '왼쪽 스틱 · JUMP · RUN' : 'W A S D 이동 · SPACE 점프 · X 달리기'} · 드래그 시점</div>
    </div><div class="h">헤드폰을 착용하고, 화면을 클릭하세요</div>`;
  }

  /* ---------- 작품 정보 · 관람 순서 ---------- */
  const meshes = giants.meshes, N = Math.min(WORKS.length, meshes.length);
  const info = meshes.slice(0, N).map((m, i) => {
    const bb = m.geometry.boundingBox || (m.geometry.computeBoundingBox(), m.geometry.boundingBox);
    const rad = Math.hypot((bb.max.x - bb.min.x) / 2, (bb.max.z - bb.min.z) / 2), h = bb.max.y - bb.min.y;
    const pts = [], g = new Set();                                     // 바닥에 닿은 실제 윤곽 — 큰 조형물의 바운딩 반경에 속지 않도록
    (m.userData.foot || []).forEach(k => { const [ix, iz] = k.split(',').map(Number), x = (ix + 0.5) * 0.3, z = (iz + 0.5) * 0.3, q = Math.floor(x / 1.2) + ',' + Math.floor(z / 1.2); if (!g.has(q)) { g.add(q); pts.push(x, z); } });
    return { i, m, rad, pts, top: Math.min(h * 0.55, 10), no: 0 };
  });
  { // 가까운 곳부터 이어지는 길 — 원점에서 출발해 가장 가까운 작품을 차례로 잇는다. 번호가 곧 추천 동선
    const left = new Set(info), wp = new THREE.Vector3(); let cx = 0, cz = 0, k = 1;
    while (left.size) {
      let best = null, bd = 1e9;
      left.forEach(w => { w.m.getWorldPosition(wp); const d = Math.hypot(wp.x - cx, wp.z - cz); if (d < bd) { bd = d; best = w; } });
      best.no = k++; left.delete(best); best.m.getWorldPosition(wp); cx = wp.x; cz = wp.z;
    }
  }
  const byNo = [...info].sort((a, b) => a.no - b.no);
  const seenW = new Set(), seenR = new Set();

  /* ---------- 2. 작품 설명 (벽 캡션) ---------- */
  const label = document.createElement('div'); label.id = 'exLabel'; document.body.appendChild(label);
  let labelKey = null;
  const showLabel = (key, no, d) => {
    if (key === labelKey) return; labelKey = key;
    if (key == null) { label.classList.remove('on'); return; }
    label.classList.remove('on');
    const set = () => {
      label.innerHTML = `<div class="no">${no}</div><div class="ti">${d.title}</div><div class="me">${EXHIBITION.artist} · ${EXHIBITION.year} · ${EXHIBITION.medium}</div><div class="ds">${d.desc}</div><div class="rl"><b>전시에서의 역할</b>${d.role}</div>`;
      void label.offsetWidth; label.classList.add('on');
    };
    setTimeout(() => { if (labelKey === key) set(); }, 350);
  };

  /* ---------- 3. 관람 순서 안내: HUD · 숫자 표시 · 다음 지점 · 도록 ---------- */
  const hud = document.createElement('div'); hud.id = 'exHud';
  hud.innerHTML = `<span id="exProg"></span><button class="ex-btn" id="exBg">안내 G</button><button class="ex-btn" id="exBr">기록 R</button>`;
  document.body.appendChild(hud);
  const prog = hud.querySelector('#exProg');
  const markers = info.map(w => { const el = document.createElement('div'); el.className = 'exMk'; el.innerHTML = `<i>${pad(w.no)}</i>`; document.body.appendChild(el); w.el = el; return el; });
  const arrow = document.createElement('div'); arrow.id = 'exArrow'; arrow.innerHTML = '<i>›</i><span></span>'; document.body.appendChild(arrow);
  const toast = document.createElement('div'); toast.id = 'exToast'; document.body.appendChild(toast);
  let toastT = 0; const say = (t, ms = 14000) => { toast.innerHTML = t; toast.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('on'), ms); };

  const guide = document.createElement('div'); guide.id = 'exGuide'; guide.className = 'exPanel';
  guide.innerHTML = `<button class="ex-btn x" aria-label="닫기">×</button><h2>관람 안내</h2>
    <p>정해진 순서는 없습니다. 다만 이런 흐름으로 둘러볼 수 있습니다.</p>
    <ol>
      <li><b>01</b><span>검은 공간에 놓인 ${WORKS.length}점의 조형물 사이를 걷습니다.</span></li>
      <li><b>02</b><span>조형물에 닿으면 ${ROOM_ORDER.length}개의 공간 중 한 곳으로 들어갑니다.</span></li>
      <li><b>03</b><span>공간을 지나면 다시 검은 공간으로 돌아옵니다.</span></li>
      <li><b>04</b><span>둘러본 뒤, 남아 있는 감각을 기록합니다.</span></li>
    </ol>
    <p>화면의 숫자는 조형물의 위치이고, 밝게 표시된 숫자가 다음 지점입니다. 화면 가장자리의 화살표는 그 방향을 가리킵니다.</p>
    <h3>조형물</h3><ul id="exLW"></ul><h3>공간</h3><ul id="exLR"></ul>`;
  document.body.appendChild(guide);
  const listW = guide.querySelector('#exLW'), listR = guide.querySelector('#exLR');
  const renderLists = () => {
    listW.innerHTML = byNo.map(w => `<li class="${seenW.has(w.i) ? 'seen' : ''}"><em>${pad(w.no)}</em><span>${WORKS[w.i].title}</span><u>${seenW.has(w.i) ? '●' : '○'}</u></li>`).join('');
    listR.innerHTML = ROOM_ORDER.map(id => `<li class="${seenR.has(id) ? 'seen' : ''}"><em>—</em><span>${ROOMS[id].title}</span><u>${seenR.has(id) ? '●' : '○'}</u></li>`).join('');
    prog.textContent = `아직 못 본 작품 ${N - seenW.size} · 지나온 공간 ${seenR.size}`;
  };
  renderLists();

  /* ---------- 4. 관객의 감각 기록 — 한 칸, 한 줄이면 충분하게 ---------- */
  const rec = document.createElement('div'); rec.id = 'exRec'; rec.className = 'exPanel';
  rec.innerHTML = `<div class="box"><button class="ex-btn x" aria-label="닫기">×</button>
    <div class="form">
      <div class="q">지금 느껴지는 감각은<br>무엇인가요?</div>
      <textarea data-k="text" maxlength="300" placeholder="지금 느끼는 걸 그대로, 한두 줄만 적어도 돼요"></textarea>
      <div class="chips"><span>막히면</span><button class="ex-btn" data-c="색">색</button><button class="ex-btn" data-c="소리">소리</button><button class="ex-btn" data-c="분위기">분위기</button><button class="ex-btn" data-c="공간">공간</button></div>
      <div class="row"><button class="ex-btn go" id="exSend">남기기</button><button class="ex-btn" id="exCancel">닫기</button></div>
    </div>
    <div class="done"><div class="q">남겨졌습니다.</div><div class="sub">다음 전시의 재료가 될 수 있어요.</div>
      <div class="row"><button class="ex-btn" id="exAgain">하나 더</button><button class="ex-btn" id="exClose2">닫기</button><button class="ex-btn sm" id="exSave">내려받기</button></div></div></div>`;
  document.body.appendChild(rec);
  const KEY = 'exhibit.records.v1', ta = rec.querySelector('textarea');
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } };
  const store = a => { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) { /* 저장 불가 환경 */ } };
  let modal = false, closeT = 0;
  const openRec = () => { if (modal) return; modal = true; hud.querySelector('#exBr').classList.remove('pulse'); guide.classList.remove('on'); rec.classList.remove('sent'); rec.classList.add('on'); setTimeout(() => ta.focus(), 300); };
  const closeRec = () => { modal = false; clearTimeout(closeT); rec.classList.remove('on'); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); };
  const send = () => {
    const text = ta.value.trim(); if (!text) { ta.focus(); return; }
    const r = { t: new Date().toISOString(), text, seenWorks: [...seenW].map(i => WORKS[i].title), seenRooms: [...seenR] };
    const all = load(); all.push(r); store(all);
    if (RECORD_ENDPOINT) { try { fetch(RECORD_ENDPOINT, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(r) }); } catch (e) { /* 전송 실패해도 기기에는 남는다 */ } }
    ta.value = ''; rec.classList.add('sent'); clearTimeout(closeT); closeT = setTimeout(() => { if (rec.classList.contains('sent')) closeRec(); }, 2600);   // 잠시 뒤 저절로 닫힌다
  };
  rec.addEventListener('keydown', e => {
    e.stopPropagation();                                                                                            // 글을 쓰는 동안 몸이 움직이지 않도록
    if (e.key === 'Escape') closeRec();
    else if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.target === ta) { e.preventDefault(); send(); }   // Enter로 남기기, Shift+Enter는 줄바꿈
  });
  rec.addEventListener('keyup', e => e.stopPropagation());
  rec.querySelectorAll('[data-c]').forEach(b => { b.onclick = () => { ta.value += (ta.value && !ta.value.endsWith('\n') ? '\n' : '') + b.dataset.c + ' — '; ta.focus(); }; });
  rec.querySelector('.x').onclick = rec.querySelector('#exCancel').onclick = rec.querySelector('#exClose2').onclick = closeRec;
  rec.querySelector('#exAgain').onclick = () => { clearTimeout(closeT); rec.classList.remove('sent'); ta.focus(); };
  rec.querySelector('#exSend').onclick = send;
  rec.querySelector('#exSave').onclick = () => {
    clearTimeout(closeT);
    const blob = new Blob([JSON.stringify(load(), null, 2)], { type: 'application/json' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'sense-records.json'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  const toggleGuide = () => { if (modal) return; guide.classList.toggle('on'); };
  guide.querySelector('.x').onclick = () => guide.classList.remove('on');
  hud.querySelector('#exBg').onclick = toggleGuide; hud.querySelector('#exBr').onclick = openRec;
  addEventListener('keydown', e => {
    if (!started || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.code === 'KeyG') toggleGuide(); else if (e.code === 'KeyR') { e.preventDefault(); openRec(); } else if (e.key === 'Escape') guide.classList.remove('on');
  });

  /* ---------- 매 프레임 ---------- */
  let started = false, prevSpace = 'void', nearIdx = -1, nearT = 0, roomT = 0, since = 0, prompted = false, doneNote = false;
  const wp = new THREE.Vector3(), pv = new THREE.Vector3();
  const roomLabel = id => { const n = ROOM_ORDER.indexOf(id) + 1; showLabel('r:' + id, '공간 ' + pad(n), ROOMS[id]); };
  let nextIdx = -1;

  function update(dt) {
    if (!started) return;
    const { space, H, busy } = getState();
    since += dt;
    if (space !== prevSpace) { prevSpace = space; roomT = 0; nearIdx = -1; nearT = 0; if (space === 'void') { showLabel(null); } }
    // 공간 안: 작품 설명은 들어서고 잠시 뒤 나타났다가, 오래 머물면 물러난다
    if (space !== 'void' && ROOMS[space]) {
      roomT += dt;
      if (!busy && roomT > 2.5 && roomT < 16) roomLabel(space); else showLabel(null);
      if (roomT > 6 && !seenR.has(space)) { seenR.add(space); renderLists(); }
    }
    // 검은 공간: 가까이 간 조형물의 설명
    const inVoid = space === 'void' && !busy;
    if (space === 'void') {
      let best = -1, bd = 1e9;
      for (let k = 0; k < N; k++) {
        const w = info[k]; w.m.getWorldPosition(wp); pv.set(H.x, 0, H.z); w.m.worldToLocal(pv);
        let d;
        if (w.pts.length) { let m2 = 1e12; for (let q = 0; q < w.pts.length; q += 2) { const dx = pv.x - w.pts[q], dz = pv.z - w.pts[q + 1], e = dx * dx + dz * dz; if (e < m2) m2 = e; } d = Math.sqrt(m2); }
        else d = Math.hypot(H.x - wp.x, H.z - wp.z) - w.rad;
        w.d = d; if (d < bd) { bd = d; best = k; }
      }
      const SHOW = 9, KEEP = 12;                                // 작품에서 9 안으로 들어오면 열리고, 12 밖으로 나가야 닫힌다
      let cur = -1;
      if (nearIdx >= 0 && info[nearIdx].d < KEEP) cur = (best !== nearIdx && info[best].d + 1.5 < info[nearIdx].d && bd < SHOW) ? best : nearIdx;
      else if (bd < SHOW) cur = best;
      if (cur !== nearIdx) { nearIdx = cur; nearT = 0; }
      if (inVoid && nearIdx >= 0) {
        const w = info[nearIdx]; showLabel('w:' + w.i, pad(w.no), WORKS[w.i]); nearT += dt;
        if (nearT > 2.5 && !seenW.has(w.i)) { seenW.add(w.i); renderLists(); }
      } else showLabel(null);
    }
    // 숫자 표시와 다음 지점
    const next = byNo.find(w => !seenW.has(w.i));
    const W = innerWidth, Hh = innerHeight;
    camera.updateMatrixWorld();
    let arrowOn = false;
    for (let k = 0; k < N; k++) {
      const w = info[k], el = w.el, show = inVoid && !modal;
      if (!show) { el.classList.remove('on'); continue; }
      w.m.getWorldPosition(wp); pv.set(wp.x, w.top, wp.z).project(camera);
      const behind = pv.z > 1, x = (pv.x * 0.5 + 0.5) * W, y = (-pv.y * 0.5 + 0.5) * Hh;
      const vis = !behind && x > 20 && x < W - 20 && y > 20 && y < Hh - 20 && (w.d === undefined || w.d > 2);
      const isNext = next && w === next;
      el.classList.toggle('seen', seenW.has(w.i)); el.classList.toggle('next', !!isNext);
      el.classList.toggle('on', vis && (isNext || (w.d !== undefined && w.d < 46)));
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      if (isNext && !vis && !modal) {                              // 화면 밖이면 가장자리 화살표
        let dx = pv.x, dy = -pv.y; if (behind) { dx = -dx; dy = -dy; }
        const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
        const mx = W / 2 - 52, my = Hh / 2 - 52, s = Math.min(mx / (Math.abs(dx) || 1e-6), my / (Math.abs(dy) || 1e-6));
        arrow.style.transform = `translate(${(W / 2 + dx * s).toFixed(1)}px, ${(Hh / 2 + dy * s).toFixed(1)}px) translate(-50%, -50%)`;
        arrow.firstChild.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
        arrow.lastChild.textContent = 'NEXT ' + pad(w.no); arrowOn = true;
      }
    }
    arrow.classList.toggle('on', arrowOn);
    // 기록을 권하는 순간 — 한 번만, 조용히
    if (!prompted && !modal && space === 'void' && !busy && (seenW.size >= 3 || seenR.size >= 2 || since > 180)) { prompted = true; hud.querySelector('#exBr').classList.add('pulse'); say('지금 느껴지는 감각이 있다면 &nbsp;·&nbsp; R 을 눌러 기록해 보세요', 16000); }
    if (!doneNote && seenW.size === N && N > 0 && !modal && space === 'void' && !busy) { doneNote = true; say(`${N}점을 모두 둘러보셨습니다 &nbsp;·&nbsp; R 을 눌러 지금의 감각을 기록해 보세요`, 9000); }
  }

  return {
    start() { started = true; setTimeout(() => hud.classList.add('on'), 3500); },
    update,
    get modal() { return modal; },
  };
}
