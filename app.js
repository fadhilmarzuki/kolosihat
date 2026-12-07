// KoloSihat — prototaip Fasa 1 (PWA). Semua data kekal dalam telefon pengguna (localStorage).
{
const S = window.KS_TEXT;
const KEY = 'kolosihat-v1';
const APP_VERSION = '1.3.0';
const LANGS = ['Bahasa Melayu', 'English', '中文', 'தமிழ்'];
const LANG_CODE = ['ms', 'en', 'zh', 'ta'];
const LOCALE = ['ms-MY', 'en-MY', 'zh-MY', 'ta-MY'];
const FS = [16, 18, 21, 24];
const VIDEO = 'https://www.youtube.com/watch?v=1w24erOh8I8';
const SHARE_URL = 'https://fadhilmarzuki.github.io/kolosihat/'; // tukar jika domain/nama repo berubah
const VIDEO_INTRO = 'https://www.youtube.com/watch?v=gSrvbfky5OU'; // Video penerangan (boleh ditukar)
const MAPS = 'https://www.google.com/maps/search/klinik+kesihatan';
// Surat rujukan: nama organisasi yang dicadangkan (tertakluk persetujuan NCSM). Tukar LETTER_DRAFT kepada false selepas diluluskan.
const ORG = 'Persatuan Kanser Kebangsaan Malaysia (NCSM)';
const ORG_EN = 'National Cancer Society Malaysia';
const LETTER_DRAFT = true;
const RIB = 'M12 2.5c-2.4 0-4 1.9-4 4.3 0 1.9 1 3.8 2.3 5.7L5.5 20.5l2.9 1.2L12 15.6l3.6 6.1 2.9-1.2-4.8-8c1.3-1.9 2.3-3.8 2.3-5.7 0-2.4-1.6-4.3-4-4.3zm0 2.6c1 0 1.6.8 1.6 1.8 0 1.1-.6 2.4-1.6 3.8-1-1.4-1.6-2.7-1.6-3.8 0-1 .6-1.8 1.6-1.8z';

const DEF = { lang: 0, size: 1, calc: { sym: 0, fam: 0, age: 1, sex: 1, smoke: 0, dm: 0 }, calcDone: false, guideSeen: false, ticks: [false, false, false, false, false], timerDone: false, timerMin: 5, res: null, resDate: null, seen: { kenali: false, cegah: false }, ref: { name: '', ic: '', tel: '' }, onboarded: false };
let st;
try { st = Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { st = Object.assign({}, DEF); }
st.calc = Object.assign({}, DEF.calc, st.calc);
st.seen = Object.assign({}, DEF.seen, st.seen);
st.ref = Object.assign({}, DEF.ref, st.ref);
delete st.photo; // fungsi gambar dibuang dalam v1.1.1
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* storan penuh atau disekat */ } };

const t = k => { const v = S[k]; return Array.isArray(v) ? v[st.lang] : k; };
const tl = k => S[k].map(r => r[st.lang]);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const ic = (d, c = 'currentColor', s = 26, w = 2.2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  back: '<path d="M15 6l-6 6 6 6"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', heart: '<path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/>',
  play: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>', book: '<path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/>',
  scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><rect x="8" y="9" width="8" height="6" rx="1"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>', home: '<path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  clip: '<path d="M9 3h6v3H9zM6 5H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-1"/><path d="m9 14 2 2 4-4"/>',
  check: '<path d="m5 12 5 5 9-10"/>', chev: '<path d="m6 9 6 6 6-6"/>', globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>', cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  chat: '<path d="M4 20l1.5-4.5A8 8 0 1 1 9 19z"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  plane: '<path d="M21 3 3 10.5l7 2.5 2.5 7z"/><path d="m10 13 5-5"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  fb: '<path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z"/>'
};
const ribbon = (c, s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path fill="${c}" d="${RIB}"/></svg>`;
const cassette = (c, tline) => `<svg width="44" height="76" viewBox="0 0 44 76" aria-hidden="true"><rect x="2" y="2" width="40" height="72" rx="9" fill="#F4F2EC" stroke="#C3BEB1"/><rect x="11" y="10" width="22" height="34" rx="3" fill="#fff" stroke="#C3BEB1"/>${c ? '<rect x="13" y="18" width="18" height="3" rx="1" fill="#B42318"/>' : ''}${tline ? `<rect x="13" y="32" width="18" height="3" rx="1" fill="#B42318" fill-opacity="${tline}"/>` : ''}<text x="35.5" y="21.5" font-size="6" font-weight="700" fill="#4A5568">C</text><text x="35.5" y="35.5" font-size="6" font-weight="700" fill="#4A5568">T</text><circle cx="22" cy="58" r="7" fill="#D9D5CA"/></svg>`;

// ---- kemajuan ----
const testDone = () => st.timerDone || st.ticks.every(Boolean);
// Lima bab pendidikan, mengikut susunan
const CH = [
  { r: () => 'kenali', t: 'c1T', s: 'c1S', done: () => st.seen.kenali },
  { r: () => 'risiko', t: 'c2T', s: 'c2S', done: () => st.calcDone },
  { r: () => 'panduan', t: 'c3T', s: 'c3S', done: () => testDone() },
  { r: () => (st.res ? 'keputusan' : 'rekod'), t: 'c4T', s: 'c4S', done: () => !!st.res },
  { r: () => 'cegah', t: 'c5T', s: 'c5S', done: () => st.seen.cegah }
];
const nextIdx = () => CH.findIndex(c => !c.done());

const apcs = () => { const c = st.calc; return [0, 2, 3][c.age] + c.sex + (c.fam ? 2 : 0) + c.smoke; };
const tierOf = s => (s >= 4 ? 2 : s >= 2 ? 1 : 0);
// Gejala atau sejarah keluarga darjah pertama: bukan untuk iFOBT, terus ke doktor/kolonoskopi
const gate = () => (st.calc.sym ? 'sym' : st.calc.fam ? 'fam' : null);

// ---- paparan ----
const shareBtn = lbl => `<button class="pill" data-act="share" aria-label="${esc(t('shareT'))}">${ic(I.share, '#1B2540', 20)}${lbl ? `<span class="pl">${esc(t('shareApp'))}</span>` : ''}</button>`;
const head = (title, n) => `<div class="ttl"><button class="iconbtn" data-go="home" aria-label="${esc(t('back'))}">${ic(I.back, '#1B2540')}</button><div>${n ? `<div class="chl">${esc(t('chapLbl').replace('{n}', n))}</div>` : ''}<h1>${esc(title)}</h1></div><span style="margin-left:auto">${shareBtn()}</span></div>`;
const nextBtn = n => n < 5 ? `<button class="btn" data-go="${CH[n].r()}"><span><small style="display:block;font-size:.75rem;opacity:.85">${esc(t('nextCh'))}</small>${esc(t(CH[n].t))}</span>${ic(I.arrow, '#fff', 22, 3)}</button>` : `<div class="card" style="text-align:center"><b>${esc(t('finishT'))}</b></div><button class="btn ghost" data-go="home">${esc(t('home'))}</button>`;
const vidCard = (href, title, sub, act) => `<a class="video" href="${href}" target="_blank" rel="noopener"${act ? ` data-act="${act}"` : ''}>
      <svg width="100%" height="100%" viewBox="0 0 350 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="position:absolute;inset:0"><circle cx="300" cy="30" r="100" fill="#2563C9" fill-opacity=".55"/><g transform="translate(150 30) scale(4)" opacity=".22"><path fill="#fff" d="${RIB}"/></g></svg>
      <span class="play">${ic('<path d="M8 5v14l11-7z" fill="#13234A" stroke="none"/>', '#13234A', 26)}</span>
      <span style="position:relative;font-weight:800;line-height:1.3">${esc(title)}</span>
      <span style="position:relative;font-size:.8rem;color:#C9D8F0">${esc(sub)}</span></a>`;

const refBtn = () => `<button class="btn" data-go="surat">${ic(I.clip, '#fff', 22)}${esc(t('refBtn'))}</button>`;

const V = {};
V.home = () => {
  const ni = nextIdx(), any = CH.some(c => c.done());
  const COL = [['#D6E6FF', '#2563C9'], ['#FFE3DC', '#C2452F'], ['#FFE9A8', '#8A6400'], ['#E9E1FF', '#5B45B8'], ['#DDF3E4', '#1F6B48']];
  return `
  <div class="top">
    <div class="logo">${ribbon('#2563C9', 28)}<span>kolo<b>sihat</b></span></div>
    <div style="display:flex;gap:8px">${shareBtn(true)}<button class="pill" data-go="tetapan" aria-label="${esc(t('settingsAria'))}">${ic(I.globe, '#1B2540', 20)}Aa</button></div>
  </div>
  <div class="stack">
    <section class="hero">
      <button class="mascot" data-act="mascot" aria-label="${esc(t('mascotAria'))}"><svg class="face" viewBox="0 0 170 170" aria-hidden="true"><circle cx="85" cy="85" r="80" fill="#B9D1FB"/><g class="eye"><circle cx="62" cy="80" r="9" fill="#1B2540"/><circle cx="65" cy="77" r="3" fill="#fff"/></g><g class="eye wink"><circle cx="102" cy="80" r="9" fill="#1B2540"/><circle cx="105" cy="77" r="3" fill="#fff"/></g><path d="M64 104q18 16 36 0" fill="none" stroke="#1B2540" stroke-width="6" stroke-linecap="round"/><circle cx="46" cy="100" r="8" fill="#FFB4A6"/><circle cx="120" cy="100" r="8" fill="#FFB4A6"/><g transform="translate(70 120) scale(1.25)"><path fill="#1B3E8C" d="${RIB}"/></g></svg></button>
      <span class="hint" aria-hidden="true">${esc(t('tapMe'))}</span>
      <div class="hi">${esc(t('hi'))}</div>
      <h1>${esc(t('heroT'))}</h1>
      <p>${esc(t('heroB'))}</p>
      <button class="btn" data-go="${ni < 0 ? 'home' : CH[ni].r()}">${esc(any ? t('contBtn') : t('startHere'))}${ic(I.arrow, '#fff', 22, 3)}</button>
      <p class="bubble" id="bubble" role="status" hidden></p>
    </section>
    ${vidCard(VIDEO_INTRO, t('vidT'), t('vidBy'))}
    <h2 style="margin:6px 0 0">${esc(t('journeyT'))}</h2>
    <ol class="journey">
      ${CH.map((c, i) => `<li><button class="ch${i === ni ? ' now' : ''}" data-go="${c.r()}">
        <span class="num" style="background:${c.done() ? '#1F6B48' : COL[i][0]};color:${c.done() ? '#fff' : COL[i][1]}">${c.done() ? ic(I.check, '#fff', 20, 3.2) + `<span class="sr">${esc(t('doneLbl'))}</span>` : i + 1}</span>
        <span class="tx"><b>${esc(t(c.t))}</b><span class="muted">${esc(t(c.s))}</span></span>
        ${ic('<path d="m9 6 6 6-6 6"/>', '#4A5878', 22, 2.4)}</button></li>`).join('')}
    </ol>
    <button class="alert" data-go="kenali" style="font:inherit;text-align:left;cursor:pointer">${ic(I.alert, '#C2452F', 28, 2.4)}<span>${esc(t('alert'))}</span></button>
    <p class="note">${esc(t('disclaimer'))} · ${esc(t('verLbl'))} ${APP_VERSION}</p>
  </div>`;
};

const IMG = {
  l2: ['', 'keluarga', 'rokok', 'gula-darah', 'obesiti', 'daging', ''],
  l3: ['', 'sembelit', 'sakit-buang-air', 'sakit-perut', 'hilang-selera', 'letih'],
  l5: ['senam', 'buah-sayur', 'pinggan-sihat', 'lemak', 'air', 'berhenti-rokok', 'timbang', 'tekanan-darah'],
  steps: ['langkah-tisu', 'langkah-cucuk', 'langkah-tutup', 'langkah-titis', 'langkah-baca']
};
const pic = (n, cls = 'th') => n ? `<img class="${cls}" src="img/${n}.jpg" alt="" loading="lazy">` : `<span class="${cls} th-empty" aria-hidden="true">${ribbon('#2563C9', 28)}</span>`;
V.belajar = () => {
  const acc = (title, inner, open) => `<details class="acc"${open ? ' open' : ''}><summary>${esc(title)}${ic(I.chev, '#1B2540', 22, 2.6)}</summary><div class="in">${inner}</div></details>`;
  const rows = (arr, imgs) => `<div class="rows">${arr.map((x, i) => `<div class="li">${pic(imgs[i])}<span>${esc(x)}</span></div>`).join('')}</div>`;
  return head(t('learnT')) + `<div class="stack">
    ${vidCard(VIDEO_INTRO, t('vidT'), t('vidBy'))}
    ${acc(t('l1T'), `<img class="wide" src="img/polip.jpg" alt=""><p>${esc(t('l1B'))}</p><p>${esc(t('l1C'))}</p>
      <details class="gfx"><summary>${esc(t('gfx'))}</summary><img class="wide" src="img/kolonoskopi.jpg" alt="" loading="lazy"><img class="wide" src="img/spesimen.jpg" alt="" loading="lazy"><p class="note" style="text-align:left">${esc(t('gfxCap'))}</p></details>`, true)}
    ${acc(t('l2T'), rows(tl('l2'), IMG.l2))}
    ${acc(t('l3T'), rows(tl('l3'), IMG.l3) + `<div class="tip" style="background:#FDECEA;color:#7A1A14">${ic(I.alert, '#9E2A1F', 24)}<span>${esc(t('l3N'))}</span></div>`)}
    ${acc(t('l5T'), rows(tl('l5'), IMG.l5))}
    ${acc(t('l4T'), `<img class="wide" src="img/klinik-udara.jpg" alt="" loading="lazy"><p>${esc(t('l4B'))}</p>`)}
    <button class="btn" data-go="risiko">${esc(t('tRisk'))}${ic(I.arrow, '#fff', 22, 3)}</button>
    <details class="gfx"><summary>${esc(t('credT'))}</summary><p class="note" style="text-align:left">${esc(t('credB'))}</p></details>
  </div>`;
};

V.kenali = () => {
  const rows = (arr, imgs) => `<div class="rows">${arr.map((x, i) => `<div class="li">${pic(imgs[i])}<span>${esc(x)}</span></div>`).join('')}</div>`;
  return head(t('c1T'), 1) + `<div class="stack">
    ${vidCard(VIDEO_INTRO, t('vidT'), t('vidBy'))}
    <section class="card stack" style="gap:10px"><img class="wide" src="img/polip.jpg" alt=""><p>${esc(t('l1B'))}</p><p>${esc(t('l1C'))}</p>
      <details class="gfx"><summary>${esc(t('gfx'))}</summary><img class="wide" src="img/kolonoskopi.jpg" alt="" loading="lazy"><img class="wide" src="img/spesimen.jpg" alt="" loading="lazy"><p class="note" style="text-align:left">${esc(t('gfxCap'))}</p></details></section>
    <section class="card stack" style="gap:12px"><h2>${esc(t('l3T'))}</h2>${rows(tl('l3'), IMG.l3)}
      <div class="tip" style="background:#FDECEA;color:#7A1A14">${ic(I.alert, '#9E2A1F', 24)}<span>${esc(t('l3N'))}</span></div></section>
    ${nextBtn(1)}
  </div>`;
};

V.cegah = () => {
  const rows = (arr, imgs) => `<div class="rows">${arr.map((x, i) => `<div class="li">${pic(imgs[i])}<span>${esc(x)}</span></div>`).join('')}</div>`;
  return head(t('c5T'), 5) + `<div class="stack">
    <section class="card stack" style="gap:12px">${rows(tl('l5'), IMG.l5)}</section>
    <section class="card stack" style="gap:10px"><h2>${esc(t('l4T'))}</h2><img class="wide" src="img/klinik-udara.jpg" alt="" loading="lazy"><p>${esc(t('l4B'))}</p></section>
    ${nextBtn(5)}
    <details class="gfx"><summary>${esc(t('credT'))}</summary><p class="note" style="text-align:left">${esc(t('credB'))}</p></details>
  </div>`;
};

V.risiko = () => {
  const c = st.calc, g = gate();
  const q = (key, label, opts) => `<div class="card q"><h3>${esc(label)}</h3><div class="opts">${opts.map((o, i) => `<button class="opt" data-calc="${key}" data-v="${i}" aria-pressed="${c[key] === i}">${esc(o)}</button>`).join('')}</div></div>`;
  let result, next;
  if (g) {
    result = `<section class="res" style="background:#9E2A1F" aria-live="polite">
      <div style="font-size:1.5rem;font-weight:900">${esc(t(g + 'T'))}</div>
      <p>${esc(t(g + 'B'))}</p></section>`;
    next = `<img class="wide" src="img/klinik.jpg" alt="" loading="lazy" style="border-radius:24px">${refBtn()}<a class="btn ghost" href="${MAPS}" target="_blank" rel="noopener">${ic(I.pin, '#1B2540', 22)}${esc(t('findClinic'))}</a>`;
  } else {
    const s = apcs(), tr = tierOf(s), bg = ['#1F6B48', '#2563C9', '#9E2A1F'][tr];
    result = `<section class="res" style="background:${bg}" aria-live="polite">
      <div class="row"><div><small>${esc(t('tierLbl'))}</small><div style="font-size:1.5rem;font-weight:900">${esc(S.tier[st.lang][tr])}</div></div><div class="big">${s}<small> / 7</small></div></div>
      <p>${esc(S.adv[st.lang][tr])}</p>
      ${c.dm ? `<p style="background:rgba(255,255,255,.15);border-radius:14px;padding:10px 12px">${esc(t('dmNote'))}</p>` : ''}
      <small>${esc(t('apcsNote'))}</small></section>`;
    next = nextBtn(2);
  }
  const rows = (arr, imgs) => `<div class="rows">${arr.map((x, i) => `<div class="li">${pic(imgs[i])}<span>${esc(x)}</span></div>`).join('')}</div>`;
  return head(t('c2T'), 2) + `<div class="stack">
    <details class="acc"><summary>${esc(t('l2T'))}${ic(I.chev, '#1B2540', 22, 2.6)}</summary><div class="in">${rows(tl('l2'), IMG.l2)}</div></details>
    <h2 style="margin:4px 0 0">${esc(t('kT'))}</h2>
    ${q('sym', t('qSym'), S.oYN[st.lang])}
    ${q('fam', t('qFam'), S.oYN[st.lang])}
    ${g ? '' : `<p class="muted">${esc(t('kIntro'))}</p>
    ${q('age', t('qAge'), S.oAge[st.lang])}
    ${q('sex', t('qSex'), S.oSex[st.lang])}
    ${q('smoke', t('qSmoke'), S.oSmoke[st.lang])}
    ${q('dm', t('qDm'), S.oYN[st.lang])}`}
    ${result}
    ${next}
  </div>`;
};

let timer = { left: null, id: null };
const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
V.panduan = () => {
  const steps = tl('steps');
  const left = timer.left == null ? st.timerMin * 60 : timer.left;
  const g = gate();
  return head(t('c3T'), 3) + `<div class="stack">
    ${g ? `<div class="tip" style="background:#FDECEA;color:#7A1A14;flex-direction:column"><b>${esc(t(g + 'T'))}</b><span>${esc(t('notKit'))}</span><button class="btn ghost" data-go="risiko" style="min-height:48px">${esc(t('checkAgain'))}</button></div>` : ''}
    ${vidCard(VIDEO, 'Cara-cara Menggunakan Kit Saringan Kanser Usus (iFOBT)', t('byMakna') + ' · ' + t('watch'), 'video')}
    <div class="tip">${ic(I.alert, '#8A4B08', 24)}<span>${esc(t('tip'))}</span></div>
    <p class="muted">${esc(t('tapHint'))}</p>
    <div class="card" style="padding:4px 16px">
      ${steps.map((s, i) => `<button class="step" data-tick="${i}" aria-pressed="${st.ticks[i]}"><span class="n">${st.ticks[i] ? ic(I.check, '#fff', 18, 3.2) : i + 1}</span><span class="stx"><span>${esc(s)}</span>${IMG.steps[i] ? `<img class="sth" src="img/${IMG.steps[i]}.jpg" alt="" loading="lazy">` : ''}</span></button>`).join('')}
    </div>
    <section class="card stack" style="gap:10px">
      <h2>${esc(t('timerT'))}</h2>
      <div class="timer">
        <button class="round" data-act="minus" aria-label="${esc(t('minLess'))}">−</button>
        <span class="clock" id="clock" aria-live="polite">${fmt(left)}</span>
        <button class="round" data-act="plus" aria-label="${esc(t('minMore'))}">+</button>
      </div>
      <p class="muted" id="tmsg">${left === 0 ? `<b style="color:#1F6B48">${esc(t('tDone'))}</b>` : esc(t('timerHint'))}</p>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px">
        <button class="btn" data-act="tstart" style="min-height:52px">${esc(t('tStart'))}</button>
        <button class="btn ghost" data-act="treset" style="min-height:52px">${esc(t('tReset'))}</button>
      </div>
    </section>
    <button class="btn" data-go="rekod">${esc(t('toRecord'))}${ic(I.arrow, '#fff', 22, 3)}</button>
  </div>`;
};

let pick = null;
V.rekod = () => {
  if (pick == null && st.res) pick = st.res;
  const ch = (k, c, tline, label, sub) => `<button class="choice" data-pick="${k}" aria-pressed="${pick === k}">${c === null ? `<span style="width:44px;height:76px;display:flex;align-items:center;justify-content:center;font-size:2rem;font-weight:900;color:var(--muted)">?</span>` : cassette(c, tline)}<span><b>${esc(label)}</b><span class="muted">${esc(sub)}</span></span></button>`;
  return head(t('c4T'), 4) + `<div class="stack">
    <h2 style="margin:0">${esc(t('rT'))}</h2>
    <p class="muted">${esc(t('rHint'))}</p>
    ${ch('neg', true, 0, t('lNeg'), t('oNeg'))}
    ${ch('pos', true, .45, t('lPos'), t('oPos'))}
    ${ch('inv', false, 0, t('lInv'), t('oInv'))}
    ${ch('unsure', null, 0, t('lUnsure'), t('oUnsure'))}
    <p class="muted" id="pmsg" role="status"></p>
    <button class="btn" data-act="saveRes">${esc(t('seeNext'))}${ic(I.arrow, '#fff', 22, 3)}</button>
  </div>`;
};

V.keputusan = () => {
  const r = st.res;
  if (!r) return head(t('c4T'), 4) + `<div class="stack"><div class="card"><p>${esc(t('noResult'))}</p></div><button class="btn" data-go="rekod">${esc(t('toRecord'))}</button></div>`;
  const d = st.resDate ? new Date(st.resDate) : new Date();
  const df = x => x.toLocaleDateString(LOCALE[st.lang], { day: 'numeric', month: 'long', year: 'numeric' });
  const wa = `https://wa.me/?text=${encodeURIComponent(t('shareMsg'))}`;
  const shareBtn = `<a class="btn wa" href="${wa}" target="_blank" rel="noopener">${ic(I.chat, '#145A32', 22)}${esc(t('share'))}</a>`;
  let body;
  if (r === 'pos' || r === 'unsure') {
    body = `<section class="card stack" style="border:2px solid #E7B3AC;gap:12px">
      <span class="badge" style="background:#B42318">${esc(r === 'pos' ? t('lPos') : t('lUnsure'))}</span>
      <h2 style="font-size:1.35rem">${esc(r === 'pos' ? t('posT') : t('unsureT'))}</h2>
      <p class="muted">${esc(t('posB'))}</p></section>
      <section class="card"><h2>${esc(t('nextSteps'))}</h2><ol class="next">${tl('posS').map(x => `<li>${esc(x)}</li>`).join('')}</ol></section>
      <div class="tip">${ic(I.cam, '#8A4B08', 24)}<span>${esc(t('photoTip'))}</span></div>
      ${refBtn()}
      <a class="btn ghost" href="${MAPS}" target="_blank" rel="noopener">${ic(I.pin, '#1B2540', 22)}${esc(t('findClinic'))}</a>`;
  } else if (r === 'neg') {
    const nx = new Date(d); nx.setFullYear(nx.getFullYear() + 1);
    body = `<section class="card stack" style="border:2px solid #B9DFC8;gap:12px">
      <span class="badge" style="background:#1F6B48">${esc(t('lNeg'))}</span>
      <h2 style="font-size:1.35rem">${esc(t('negT'))}</h2>
      <p class="muted">${esc(t('negB'))}</p>
      <p style="background:#E8F5EC;border-radius:14px;padding:12px;color:#145A32">${esc(t('nextTest'))} <b style="white-space:nowrap">${esc(df(nx))}</b></p></section>`;
  } else {
    body = `<section class="card stack" style="border:2px solid #F2D3A8;gap:12px">
      <span class="badge" style="background:#8A4B08">${esc(t('lInv'))}</span>
      <h2 style="font-size:1.35rem">${esc(t('invT'))}</h2>
      <p class="muted">${esc(t('invB'))}</p><p>${esc(t('getKit'))}</p></section>
      <button class="btn" data-act="redo">${esc(t('redo'))}</button>`;
  }
  return head(t('c4T'), 4) + `<div class="stack">${body}${shareBtn}
    <p class="note">${esc(t('recordedOn'))} ${esc(df(d))}</p>
    ${nextBtn(4)}</div>`;
};

// ---- surat rujukan (dijana dalam telefon; tiada data dihantar) ----
let letterView = false;
const refReasons = () => {
  const out = [];
  if (st.calcDone && st.calc.sym) out.push('Mempunyai gejala atau tanda amaran kanser kolorektal (dilaporkan sendiri).');
  if (st.calcDone && st.calc.fam) out.push('Ada ahli keluarga terdekat (ibu, bapa, adik-beradik atau anak) yang pernah menghidap kanser kolorektal.');
  const d = st.resDate ? new Date(st.resDate).toLocaleDateString('ms-MY', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  if (st.res === 'pos') out.push(`Keputusan ujian iFOBT kendiri di rumah: POSITIF, dibaca sendiri oleh pengguna${d ? ' pada ' + d : ''}.`);
  if (st.res === 'unsure') out.push(`Keputusan ujian iFOBT kendiri di rumah: TIDAK PASTI, dibaca sendiri oleh pengguna${d ? ' pada ' + d : ''}.`);
  return out;
};
const icDigits = s => String(s).replace(/\D/g, '');
const icFmt = s => { const d = icDigits(s); return d.length === 12 ? `${d.slice(0, 6)}-${d.slice(6, 8)}-${d.slice(8)}` : s; };
// Umur dan jantina daripada No. KP (YYMMDD-PB-###G); null jika tarikh tidak sah
const icInfo = s => {
  const d = icDigits(s); if (d.length !== 12) return null;
  const yy = +d.slice(0, 2), mm = +d.slice(2, 4), dd = +d.slice(4, 6), now = new Date();
  let y = 2000 + yy; if (y > now.getFullYear()) y -= 100;
  const b = new Date(y, mm - 1, dd);
  if (b.getMonth() !== mm - 1 || b.getDate() !== dd) return null;
  let age = now.getFullYear() - y; if (now < new Date(now.getFullYear(), mm - 1, dd)) age--;
  return { age, sex: +d[11] % 2 ? 'Lelaki' : 'Perempuan' };
};
const refNo = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return `KS-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${icDigits(st.ref.ic).slice(-4)}`; };
V.surat = () => {
  const rs = refReasons(), r = st.ref;
  if (!rs.length) return head(t('refT')) + `<div class="stack"><div class="card"><p>${esc(t('noRef'))}</p></div><button class="btn" data-go="risiko">${esc(t('c2T'))}</button><button class="btn ghost" data-go="rekod">${esc(t('c4T'))}</button></div>`;
  const ready = r.name && icDigits(r.ic).length === 12 && r.tel;
  if (!letterView || !ready) {
    const f = (id, lbl, val, attrs) => `<label class="fld"><span>${esc(lbl)}</span><input id="${id}" value="${esc(val)}" ${attrs}></label>`;
    return head(t('refT')) + `<div class="stack">
      <p>${esc(t('refIntro'))}</p>
      <section class="card stack" style="gap:14px">
        ${f('fName', t('nameLbl'), r.name, 'autocomplete="name" maxlength="80"')}
        ${f('fIc', t('icLbl'), r.ic ? icFmt(r.ic) : '', 'inputmode="numeric" autocomplete="off" maxlength="14" placeholder="700101-02-1234"')}
        ${f('fTel', t('telLbl'), r.tel, 'type="tel" inputmode="tel" autocomplete="tel" maxlength="16" placeholder="012-345 6789"')}
        <p class="muted" id="fmsg" role="alert" style="margin:0;color:var(--danger)"></p>
      </section>
      <p class="note">${esc(t('privNote'))}</p>
      <button class="btn" data-act="mkRef">${esc(t('makeLetter'))}${ic(I.arrow, '#fff', 22, 3)}</button>
      ${r.name || r.ic || r.tel ? `<button class="btn ghost" data-act="clearRef">${esc(t('clearRef'))}</button>` : ''}
    </div>`;
  }
  const info = icInfo(r.ic), today = new Date().toLocaleDateString('ms-MY', { day: 'numeric', month: 'long', year: 'numeric' });
  const g = gate(), s = apcs(), extra = [];
  if (st.calcDone && !g) extra.push(`Skor risiko APCS: ${s} / 7 (${S.tier[0][tierOf(s)]}).`);
  if (st.calcDone && st.calc.dm) extra.push('Pengguna melaporkan menghidap diabetes.');
  const row = (k, v) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`;
  return head(t('refT')).replace('class="ttl"', 'class="ttl noprint"') + `<div class="stack">
    <p class="muted noprint">${esc(t('showLetter'))}</p>
    <article class="letter" lang="ms">
      <header><div class="lh">${ribbon('#2563C9', 34)}<div><b>${esc(ORG)}</b><small>${esc(ORG_EN)}</small><small>Program Saringan Kendiri Kanser Kolorektal di Rumah</small></div></div></header>
      <table class="meta">${row('No. rujukan', refNo())}${row('Tarikh', today)}</table>
      <p>Kepada:<br>Pegawai Perubatan<br>Klinik Kesihatan / Klinik Swasta</p>
      <p>Tuan/Puan,</p>
      <h3>RUJUKAN UNTUK PENILAIAN LANJUT KANSER KOLOREKTAL</h3>
      <table class="meta">${row('Nama', r.name)}${row('No. KP', icFmt(r.ic))}${info ? row('Umur / Jantina', `${info.age} tahun / ${info.sex}`) : ''}${row('No. telefon', r.tel)}</table>
      <p>Individu di atas telah menggunakan aplikasi KoloSihat dan dinasihatkan untuk berjumpa doktor atas sebab berikut:</p>
      <ol>${rs.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
      ${extra.length ? `<p>Maklumat tambahan:</p><ul>${extra.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      <p>Mohon jasa baik tuan/puan untuk menilai individu ini dan mempertimbangkan rujukan kolonoskopi mengikut garis panduan klinikal semasa.</p>
      <p>Sekian, terima kasih.</p>
      <p class="fine">Maklumat dalam surat ini diisi sendiri oleh pengguna melalui aplikasi KoloSihat dan belum disahkan oleh pengamal perubatan. Surat ini bukan diagnosis. Dijana secara automatik oleh KoloSihat versi ${APP_VERSION}; tandatangan tidak diperlukan.${LETTER_DRAFT ? ' [Draf prototaip: format dan nama organisasi tertakluk kepada persetujuan NCSM.]' : ''}</p>
    </article>
    <button class="btn noprint" data-act="print">${esc(t('printLetter'))}</button>
    <button class="btn ghost noprint" data-act="editRef">${esc(t('editLetter'))}</button>
    <a class="btn ghost noprint" href="${MAPS}" target="_blank" rel="noopener">${ic(I.pin, '#1B2540', 22)}${esc(t('findClinic'))}</a>
  </div>`;
};

V.tetapan = () => head(t('setT')) + `<div class="stack">
  <h2>${esc(t('langLbl'))}</h2>
  <div class="langs">${LANGS.map((n, i) => `<button class="opt" lang="${LANG_CODE[i]}" style="min-height:58px;border-radius:18px" data-lang="${i}" aria-pressed="${st.lang === i}">${n}</button>`).join('')}</div>
  ${t('draft') ? `<p class="note">${esc(t('draft'))}</p>` : ''}
  <h2>${esc(t('sizeLbl'))}</h2>
  <div class="sizes">${FS.map((px, i) => `<button data-size="${i}" aria-pressed="${st.size === i}"><span style="font-size:${[18, 23, 28, 34][i]}px">A</span><small>${esc(S.sizes[st.lang][i])}</small></button>`).join('')}</div>
  <h2>${esc(t('previewLbl'))}</h2>
  <section class="hero" style="padding:18px"><h1 style="max-width:none">${esc(t('heroT'))}</h1><p style="max-width:none">${esc(t('heroB'))}</p></section>
  <button class="btn" data-go="home">${esc(t('done'))}</button>
</div>`;

V.mula = () => `<div class="stack ob">
  <div class="logo" style="justify-content:center">${ribbon('#2563C9', 34)}<span>kolo<b>sihat</b></span></div>
  <h1>${esc(t('obT'))}</h1>
  <p class="muted">${esc(t('obSub'))}</p>
  <h2>Bahasa · Language · 语言 · மொழி</h2>
  <div class="langs">${LANGS.map((n, i) => `<button class="opt" lang="${LANG_CODE[i]}" style="min-height:62px;border-radius:18px" data-lang="${i}" aria-pressed="${st.lang === i}">${n}</button>`).join('')}</div>
  ${t('draft') ? `<p class="note">${esc(t('draft'))}</p>` : ''}
  <h2>${esc(t('sizeLbl'))}</h2>
  <div class="sizes">${FS.map((px, i) => `<button data-size="${i}" aria-pressed="${st.size === i}"><span style="font-size:${[18, 23, 28, 34][i]}px">A</span><small>${esc(S.sizes[st.lang][i])}</small></button>`).join('')}</div>
  <section class="hero" style="padding:18px"><h1 style="max-width:none">${esc(t('heroT'))}</h1></section>
  <button class="btn" data-act="obDone">${esc(t('obGo'))}${ic(I.arrow, '#fff', 22, 3)}</button>
</div>`;

// ---- maskot ----
let tipAt = -1;
function mascot() {
  const tips = tl('tips'), b = document.getElementById('bubble'), m = document.querySelector('.mascot');
  let n; do { n = Math.floor(Math.random() * tips.length); } while (n === tipAt && tips.length > 1);
  tipAt = n;
  if (b) { b.textContent = tips[n]; b.hidden = false; }
  const h = document.querySelector('.hint'); if (h) h.remove();
  if (m) { m.classList.remove('wave'); void m.offsetWidth; m.classList.add('wave'); }
}

// ---- kongsi ----
const shareLink = () => { const r = route(); return SHARE_URL + (['kenali', 'risiko', 'panduan', 'cegah'].includes(r) ? '#' + r : ''); };
function openShare() {
  const url = shareLink(), msg = t('appShareMsg'), full = msg + ' ' + url, e = encodeURIComponent;
  const opt = (href, bg, icon, label) => `<a class="sopt" href="${href}" target="_blank" rel="noopener"><span style="background:${bg}">${icon}</span>${esc(label)}</a>`;
  const el = document.getElementById('sheet');
  el.innerHTML = `<div class="sh" role="dialog" aria-modal="true" aria-labelledby="shT">
    <h2 id="shT">${esc(t('shareT'))}</h2><p class="muted">${esc(t('shareSub'))}</p>
    <div class="sgrid">
      ${opt('https://wa.me/?text=' + e(full), '#25D366', ic(I.chat, '#fff', 26), 'WhatsApp')}
      ${opt('https://t.me/share/url?url=' + e(url) + '&text=' + e(msg), '#2AABEE', ic(I.plane, '#fff', 26), 'Telegram')}
      ${opt('https://www.facebook.com/sharer/sharer.php?u=' + e(url), '#1877F2', ic(I.fb, '#fff', 26), 'Facebook')}
      <button class="sopt" data-act="copy"><span style="background:#4A5878">${ic(I.link, '#fff', 26)}</span>${esc(t('copyLink'))}</button>
    </div>
    <p class="muted" id="cpmsg" role="status" style="text-align:center;min-height:1.5em"></p>
    ${navigator.share ? `<button class="btn ghost" data-act="native">${ic(I.share, '#1B2540', 22)}${esc(t('moreOpt'))}</button>` : ''}
    <button class="btn" data-act="closeShare">${esc(t('close'))}</button></div>`;
  el.hidden = false;
}
const closeShare = () => { const el = document.getElementById('sheet'); el.hidden = true; el.innerHTML = ''; };

// ---- navigasi ----
const NAV = [['home', I.home, 'navHome'], ['belajar', I.book, 'navLearn'], ['panduan', I.scan, 'navTest'], ['keputusan', I.clip, 'navResult']];
const route = () => { const h = location.hash.slice(1); return V[h] ? h : 'home'; };
const app = document.getElementById('app'), bar = document.querySelector('#bar div');
function render() {
  document.documentElement.lang = LANG_CODE[st.lang];
  document.documentElement.style.setProperty('--fs', FS[st.size] + 'px');
  const r = route();
  const ob = !st.onboarded;
  app.innerHTML = ob ? V.mula() : V[r]();
  document.getElementById('bar').hidden = ob;
  if (ob) return;
  const cur = r === 'kenali' || r === 'cegah' ? 'belajar' : r === 'risiko' || r === 'tetapan' ? 'home' : r === 'rekod' || r === 'surat' ? 'keputusan' : r;
  bar.innerHTML = NAV.map(([k, icon, lbl]) => `<button data-go="${k}" class="${k === cur ? 'on' : ''}" ${k === cur ? 'aria-current="page"' : ''}>${ic(icon, k === cur ? '#2563C9' : '#4A5878', 26, 2)}${esc(t(lbl))}</button>`).join('');
  if (r === 'risiko') { st.calcDone = true; save(); }
  if (r === 'kenali' || r === 'cegah') { st.seen[r] = true; save(); }
}
const go = r => { if (location.hash.slice(1) === r) { render(); } else { location.hash = r; } window.scrollTo(0, 0); };
window.addEventListener('hashchange', () => { if (route() !== 'surat') letterView = false; render(); window.scrollTo(0, 0); });

function tick() {
  timer.left = Math.max(0, timer.left - 1);
  const c = document.getElementById('clock'); if (c) c.textContent = fmt(timer.left);
  if (timer.left === 0) {
    clearInterval(timer.id); timer.id = null; st.timerDone = true; save();
    const m = document.getElementById('tmsg'); if (m) m.innerHTML = `<b style="color:#1F6B48">${esc(t('tDone'))}</b>`;
    try { navigator.vibrate && navigator.vibrate([300, 150, 300]); } catch (e) { /* tiada getaran */ }
  }
}

document.addEventListener('click', e => {
  const el = e.target.closest('[data-go],[data-calc],[data-tick],[data-act],[data-pick],[data-lang],[data-size]');
  if (!el) return;
  const d = el.dataset;
  if (d.go) { go(d.go); return; }
  if (d.calc) { st.calc[d.calc] = +d.v; save(); render(); return; }
  if (d.tick) { st.ticks[+d.tick] = !st.ticks[+d.tick]; save(); render(); return; }
  if (d.pick) { pick = d.pick; render(); return; }
  if (d.lang) { st.lang = +d.lang; save(); render(); return; }
  if (d.size) { st.size = +d.size; save(); render(); return; }
  switch (d.act) {
    case 'share': openShare(); break;
    case 'closeShare': closeShare(); break;
    case 'native':
      navigator.share({ title: 'KoloSihat', text: t('appShareMsg'), url: shareLink() }).then(closeShare).catch(() => {}); break;
    case 'copy': {
      const url = shareLink(), done = () => { const m = document.getElementById('cpmsg'); if (m) m.textContent = t('copied'); };
      const fallback = () => { const ta = document.createElement('textarea'); ta.value = url; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (er) { /* tiada */ } ta.remove(); };
      try { navigator.clipboard.writeText(url).then(done, fallback); } catch (er) { fallback(); }
      break;
    }
    case 'video': st.guideSeen = true; save(); break;
    case 'minus': case 'plus':
      if (timer.id) break;
      st.timerMin = Math.min(30, Math.max(1, st.timerMin + (d.act === 'plus' ? 1 : -1))); timer.left = null; save(); render(); break;
    case 'tstart':
      if (timer.id) break;
      if (timer.left == null || timer.left === 0) timer.left = st.timerMin * 60;
      st.guideSeen = true; save(); timer.id = setInterval(tick, 1000); break;
    case 'treset':
      clearInterval(timer.id); timer.id = null; timer.left = null; render(); break;
    case 'saveRes':
      if (!pick) { const m = document.getElementById('pmsg'); if (m) m.textContent = t('pickFirst'); break; }
      st.res = pick; st.resDate = Date.now(); save(); go('keputusan'); break;
    case 'mkRef': {
      const v = id => (document.getElementById(id)?.value || '').trim();
      const name = v('fName'), icv = v('fIc'), tel = v('fTel'), m = document.getElementById('fmsg');
      const err = !name ? 'errName' : icDigits(icv).length !== 12 ? 'errIc' : !/^\+?[\d\s-]{9,16}$/.test(tel) || icDigits(tel).length < 9 ? 'errTel' : null;
      if (err) { if (m) m.textContent = t(err); break; }
      st.ref = { name, ic: icDigits(icv), tel }; save(); letterView = true; render(); window.scrollTo(0, 0); break;
    }
    case 'editRef': letterView = false; render(); break;
    case 'clearRef': st.ref = { name: '', ic: '', tel: '' }; save(); letterView = false; render(); { const m = document.getElementById('fmsg'); if (m) { m.style.color = '#1F6B48'; m.textContent = t('cleared'); } } break;
    case 'print': window.print(); break;
    case 'mascot': mascot(); break;
    case 'obDone': st.onboarded = true; save(); render(); window.scrollTo(0, 0); break;
    case 'redo':
      st.res = null; st.resDate = null; st.ticks = [false, false, false, false, false]; st.timerDone = false; pick = null; save(); go('panduan'); break;
  }
});

document.getElementById('sheet').addEventListener('click', e => { if (e.target.id === 'sheet') closeShare(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeShare(); });
render();
if ('serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js').catch(() => { /* tidak disokong dalam pratonton */ }); }
}
