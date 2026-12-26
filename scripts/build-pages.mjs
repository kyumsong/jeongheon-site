// 사용법: node scripts/build-pages.mjs   (npm run pages)
//   → 한국어: src/pages/…   영어: src/pages/en/…   일본어: src/pages/ja/…
//
// 무엇을 어디서 고치나요?
//   · 책 제목·목차·시리즈 이름 ......... scripts/site-data/{ko,en,ja,zh-hant,zh-hans,ar}.json  (각 언어판 VOL.000 부록에서 옮김)
//   · 화면 문장(왜·무엇을·어떻게 등) .... scripts/lang/{ko,en,ja,zh-hant,zh-hans,ar}.mjs  (zh-hans 는 zh-hant 에서 자동 변환)
//   · 디자인(색·글꼴 크기 등) ........... scripts/site.css
//   · 새 언어 추가 ...................... lang/xx.mjs 와 site-data/xx.json 을 만들고 아래 LANGS 에 한 줄 추가
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import ko from './lang/ko.mjs';
import en from './lang/en.mjs';
import ja from './lang/ja.mjs';
import zhHant from './lang/zh-hant.mjs';
import zhHans from './lang/zh-hans.mjs';
import ar from './lang/ar.mjs';
import es from './lang/es.mjs';
import fa from './lang/fa.mjs';
import vi from './lang/vi.mjs';
import ru from './lang/ru.mjs';

const LANGS = [ko, en, ja, zhHant, zhHans, ar, fa, es, vi, ru];
const HERE = dirname(new URL(import.meta.url).pathname);
const CSS = readFileSync(join(HERE, 'site.css'), 'utf8');
const OUT = process.argv[2] || 'src/pages';
const PREVIEW = process.argv[3] === 'preview';
const SITE = 'https://www.faithbuilder.kr';
const PLAY = JSON.parse(readFileSync(join(HERE, 'site-data', 'play.json'), 'utf8'));
const bookUrl = (code, b, P) => PLAY[code]?.books[b.v] ? 'https://play.google.com/store/books/details?id=' + PLAY[code].books[b.v] : P.play(b.t);
const seriesUrl = (code, s) => PLAY[code]?.series[s.from] ? 'https://play.google.com/store/books/series?id=' + PLAY[code].series[s.from] : '';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

for (const P of LANGS) {
  const D = JSON.parse(readFileSync(join(HERE, 'site-data', `${P.code}.json`), 'utf8'));
  const books = {};
  D.courses.forEach((c) => c.parts.forEach((p) => p.series.forEach((s) => s.books.forEach((b) => { books[b.v] = { c, s, b }; }))));
  const TOTAL = { books: Object.keys(books).length, series: D.courses.reduce((n, c) => n + c.parts.reduce((m, p) => m + p.series.length, 0), 0) };

  // 한 페이지의 위치(path: 언어 뿌리 기준, 예 'what/blueprint/')에서 쓸 도우미
  const ctx = (path) => {
    const depth = (P.prefix + path).split('/').filter(Boolean).length;
    const R = '../'.repeat(depth);
    const x = { R, L: R + P.prefix, path, TOTAL, esc, play0: P.play0, title0: P.title0 };
    x.bookLink = (v) => { const k = books[v]; return `<a href="${x.L}roadmap/${k.c.id}/#v${v}">${P.bookRef(v, esc(k.b.t))}</a>`; };
    x.courseCards = () => D.courses.map((c) => {
      const T = P.course[c.id];
      const chips = c.parts.flatMap((p) => p.series).map((s) => `<span class="chip">${esc(s.name)}</span>`).join('');
      return `<a class="course" href="${x.L}roadmap/${c.id}/">
      <div class="num" style="background:${c.color}">${c.no}</div>
      <div><h4 style="color:${c.color}">${esc(T.name)}${T.sub ? ` <small>(${esc(T.sub)})</small>` : ''}<small>${P.countBooks(c.count)}</small></h4>
      <p>${esc(T.short)}</p>
      <div class="chips">${chips}</div>
      <div class="go" style="color:${c.color};margin-top:10px">${P.ui.courseGo} →</div></div></a>`;
    }).join('\n');
    x.blueprint = () => blueprint(x);
    return x;
  };

  // 자동 언어 이동: 한국어 첫 화면(/)에 처음 들어온 사람만, 기기 언어가 영어·일본어·중국어·아랍어·스페인어이면 그 언어판으로 보냅니다.
  // 언어 띠에서 언어를 한 번 고르면 그 선택을 기억해 다시 옮기지 않습니다. 검색 로봇과 사이트 안에서 온 사람은 옮기지 않습니다.
  const AUTO_LANG = `
<script>(function(){try{if(localStorage.getItem('fbLang'))return;if(/bot|crawl|spider|slurp|google|yeti|naver|daum|bing|facebookexternalhit|kakaotalk-scrap/i.test(navigator.userAgent))return;if(document.referrer&&document.referrer.indexOf(location.hostname)>-1)return;var l=((navigator.languages&&navigator.languages[0])||navigator.language||'').toLowerCase(),t='';if(l.indexOf('ko')===0)return;if(l.indexOf('en')===0)t='en/';else if(l.indexOf('ja')===0)t='ja/';else if(l.indexOf('ar')===0)t='ar/';else if(l.indexOf('es')===0)t='es/';else if(l.indexOf('fa')===0)t='fa/';else if(l.indexOf('vi')===0)t='vi/';else if(l.indexOf('ru')===0)t='ru/';else if(l.indexOf('zh')===0)t=/hant|tw|hk|mo/.test(l)?'zh-hant/':'zh-hans/';if(t)location.replace('/'+t);}catch(e){}})();</script>`;

  function head(x, { title, desc, path }) {
    return `<!DOCTYPE html>
<html lang="${P.htmlLang}"${P.dir ? ` dir="${P.dir}"` : ''}>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">${P.code === 'ko' && path === '' ? AUTO_LANG : ''}
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}/${P.prefix}${path}">
<meta property="og:url" content="${SITE}/${P.prefix}${path}">
<meta property="og:image" content="${SITE}/${P.og}">
<meta property="og:site_name" content="${esc(P.siteName)}">
<meta property="og:locale" content="${P.locale}">
<meta name="twitter:card" content="summary_large_image">
${LANGS.map((Q) => `<link rel="alternate" hreflang="${Q.htmlLang}" href="${SITE}/${Q.prefix}${path}">`).join('\n')}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${P.fonts}" rel="stylesheet">
<style>:root{--sans:${P.sans};--serif:${P.serif}}${CSS}${P.css || ''}</style>
</head>
<body>`;
  }

  // 언어 띠: 모든 언어 이름이 늘 화면 맨 위에 보이도록 합니다(눌러야 펼쳐지는 방식이 아님).
  const langs = (x) => `<div class="langbar" dir="ltr"><div class="wrap">${LANGS.map((Q) => `<a href="${x.R}${Q.prefix}${x.path}"${Q === P ? ' class="on" aria-current="true"' : ''} lang="${Q.htmlLang}"${Q.dir ? ` dir="${Q.dir}"` : ''} onclick="try{localStorage.setItem('fbLang','${Q.code}')}catch(e){}">${Q.label}</a>`).join('')}</div></div>`;

  const nav = (x) => `${langs(x)}
<header class="top"><div class="wrap"><nav>
  <a class="brand" href="${x.L}"><span class="lf">${P.ui.brand}</span><span class="ls">${P.ui.brandShort || P.ui.brand}</span></a>
  <span class="links"><a class="q" href="${x.L}why/">${P.parts[0].q}</a><a class="q" href="${x.L}what/">${P.parts[1].q}</a><a class="q" href="${x.L}how/">${P.parts[2].q}</a><a class="bk" href="${x.L}books/">${P.booksUi.nav}</a><a href="${x.L}vol000/">${P.ui.navBook}</a><a href="${x.L}about/">${P.ui.navAbout}</a>${P.ui.navSupport ? `<a href="${x.L}about/support/">${P.ui.navSupport}</a>` : ''}</span>
</nav></div></header>`;

  const footer = (x) => `
<footer><div class="wrap">${P.footer(x)}</div></footer>`;

  const crumb = (x, items) => `<div class="crumbbar"><div class="wrap"><a href="${x.L}">${P.ui.home}</a>${items.map(([t, h]) => h ? ` <i>›</i> <a href="${h}">${t}</a>` : ` <i>›</i> <span>${t}</span>`).join('')}</div></div>`;

  const nextBtn = (href, q, t) => `<a href="${href}" style="display:block;text-decoration:none;background:var(--navy);color:#fff;border-radius:14px;padding:18px 22px;min-width:260px"><span style="font-size:13px;color:var(--gold);letter-spacing:.12em">${P.ui.next}</span><b style="display:block;font-family:var(--serif);font-size:22px;color:var(--gold-l)">${q}</b><span style="font-size:15px">${t} →</span></a>`;
  const prevBtn = (href, q, t) => `<a href="${href}" style="display:block;text-decoration:none;border:1.5px solid var(--navy);color:var(--navy);border-radius:14px;padding:18px 22px;min-width:220px"><span style="font-size:13px;color:var(--mute);letter-spacing:.12em">${P.ui.prev}</span><b style="display:block;font-family:var(--serif);font-size:22px">${q}</b><span style="font-size:15px">← ${t}</span></a>`;

  // ---------- 성장 청사진 ----------
  function blueprint(x) {
    const B = P.bp;
    const data = {};
    for (const [k, n] of Object.entries(B.nodes)) data[k] = { k: n.k, t: n.t, d: n.d, ref: n.ref || '', books: (n.books || []).map((v) => x.bookLink(v)).join(' · ') };
    const btn = (k, cls) => `<button type="button" class="${cls}" data-k="${k}"><b>${B.nodes[k].t}</b>${B.nodes[k].sub ? `<span>${B.nodes[k].sub}</span>` : ''}</button>`;
    return `
  <div class="bp-wrap">
    <div class="bp" role="group" aria-label="${esc(B.aria)}">
      ${btn('grace', 'n-g')}
      ${btn('faith', 'n-p b-faith')}
      ${btn('union', 'n-p b-union')}
      ${btn('walk', 'n-p b-walk')}
      ${btn('image', 'n-p b-image')}
      <div class="b-mis">${btn('real', 'n-c')}${btn('expand', 'n-c')}</div>
      ${btn('end', 'n-g b-end')}
      ${btn('xn', 'n-t b-xn')}
      ${btn('dis', 'n-t b-dis')}
      ${btn('wit', 'n-t b-wit')}
      ${btn('nw', 'n-t b-new')}
      <div class="bp-note">${B.note}</div>
    </div>
    <aside class="bp-panel" aria-live="polite">
      <div class="k" id="bpk">${B.panelK}</div>
      <h4 id="bpt">${B.panelT}</h4>
      <p id="bpd">${B.panelD}</p>
      <div class="v" id="bpv"></div>
      <div id="bpb" style="margin-top:10px"></div>
    </aside>
  </div>
  <script>(function(){var D=${JSON.stringify(data)};var bs=document.querySelectorAll('.bp button');
  function show(k,el){var d=D[k];if(!d)return;bs.forEach(function(b){b.classList.toggle('on',b===el)});
  document.getElementById('bpk').textContent=d.k;document.getElementById('bpt').textContent=d.t;document.getElementById('bpd').textContent=d.d;
  document.getElementById('bpv').textContent=d.ref?${JSON.stringify(B.refLabel)}+d.ref:'';document.getElementById('bpb').innerHTML=d.books?${JSON.stringify(B.booksLabel)}+d.books:'';
  if(window.innerWidth<860){document.querySelector('.bp-panel').scrollIntoView({behavior:'smooth',block:'nearest'})}}
  bs.forEach(function(b){b.addEventListener('click',function(){show(b.getAttribute('data-k'),b)})});})();</script>`;
  }

  // 첫 화면 아래 두 버튼(저자 소개 · 후원)
  const HOME_BTN = { ko: ['저자 소개', '후원하기'], en: ['About the author', 'Support the ministry'], ja: ['著者紹介', 'この働きを支援する'], 'zh-hant': ['作者介紹', '支持這事工'], 'zh-hans': ['作者介绍', '支持这事工'], ar: ['عن المؤلف', 'ادعم الخدمة'], es: ['Acerca del autor', 'Apoya el ministerio'], fa: ['دربارهٔ نویسنده', 'از این خدمت حمایت کنید'], vi: ['Về tác giả', 'Ủng hộ mục vụ'], ru: ['Об авторе', 'Поддержать служение'] };
  // ---------- 첫 화면 ----------
  function index() {
    const x = ctx('');
    return head(x, { title: P.meta.indexTitle, desc: P.meta.indexDesc(TOTAL), path: '' }) + `
${langs(x)}
<main class="intro">
  <div class="wrap">
    <div class="who"><a href="${x.L}about/author/">${P.ui.whoName}</a> · <a href="${x.L}about/author/#publisher">${P.ui.whoPub}</a></div>
    <div class="in">
      <div class="coverbox"><div class="cover"><img src="${x.R}${P.cover}" alt="${esc(P.title0)}" width="640" height="${P.coverH}"><div class="badge"><b>${P.ui.free}</b><small>FREE</small></div></div><a class="readfree" href="${P.play0}" target="_blank" rel="noopener">${P.ui.readFree}</a></div>
      <div>
        <div class="eyebrow">${P.ui.kicker}</div>
        <h1>${P.title0Html}</h1>
        <p class="sub">${P.sub0}</p>
        <div class="qs">
          ${P.parts.slice(0, 3).map((p) => `<a href="${x.L}${p.id}/"><b>${p.q}</b><span>${p.qt}</span><i>→</i></a>`).join('\n          ')}
        </div>
        <a class="booksbtn" href="${x.L}books/"><b>${P.booksUi.introBtn}</b><span>${P.booksUi.introSub(TOTAL).replace(/[0-9٠-٩۰-۹]+\s?(권|冊|本|books|libros|كتابًا|کتاب|cuốn|книг)?/, (m) => `<em class="bnum">${m}</em>`)}</span><i>→</i></a>${(() => { const c = P.parts.flatMap((pt) => pt.leaves).find((l) => l.slug === 'consulting'); return c ? `
        <a class="booksbtn cbtn" href="${x.L}about/consulting/"><b>${P.ui.consultBtn || c.t}</b><span>${P.ui.consultSub || c.one}</span><i>→</i></a>` : ''; })()}
        <div class="pills"><a href="${x.L}about/author/">${HOME_BTN[P.code][0]}</a><a href="${x.L}about/support/">${HOME_BTN[P.code][1]}</a></div>
      </div>
    </div>
  </div>
</main>
</body></html>`;
  }

  const ORDER = P.parts.flatMap((p) => p.leaves.map((l) => ({ p, l })));

  function hubPage(p, pi) {
    const x = ctx(`${p.id}/`);
    const headHtml = p.head ? p.head(x) : `<div class="parthead"><div class="wrap"><div class="q" style="font-size:clamp(40px,7vw,64px)">${p.q}</div><h2>${p.qt}</h2></div></div>`;
    const cards = p.leaves.map((l) => `<a class="hubcard" href="${x.L}${p.id}/${l.slug}/"><span class="n">${l.ch}</span><span class="tx"><b>${l.t}</b><span>${l.one}</span></span><i>→</i></a>`).join('');
    const prevP = P.parts[pi - 1], nextP = P.parts[pi + 1];
    return head(x, { title: `${p.q} — ${p.qt} | ${P.title0}`, desc: `${p.qt}. ${P.title0}`, path: `${p.id}/` }) + nav(x) + crumb(x, [[p.q]]) + headHtml + `
<section class="blk"><div class="wrap"><div class="hub">${cards}</div>
<div class="pager">${prevP ? `<a href="${x.L}${prevP.id}/">← ${prevP.q}</a>` : `<a href="${x.L}">← ${P.ui.home}</a>`}${nextP ? `<a href="${x.L}${nextP.id}/">${nextP.q} →</a>` : `<a href="${x.L}">${P.ui.home} →</a>`}</div>
</div></section>` + footer(x) + '\n</body></html>';
  }

  function leafPage(k) {
    const { p, l } = ORDER[k];
    const x = ctx(`${p.id}/${l.slug}/`);
    const prev = ORDER[k - 1], next = ORDER[k + 1];
    const sameP = (o) => o && o.p === p;
    const prevHtml = sameP(prev) ? prevBtn(`${x.L}${p.id}/${prev.l.slug}/`, prev.l.t, prev.l.ch) : prevBtn(`${x.L}${p.id}/`, p.q, P.ui.toList);
    const nextHtml = sameP(next) ? nextBtn(`${x.L}${p.id}/${next.l.slug}/`, next.l.t, next.l.ch) : (next ? nextBtn(`${x.L}${next.p.id}/`, next.p.q, next.p.qt) : nextBtn(x.L, P.ui.home, P.ui.firstScreen));
    return head(x, { title: `${l.t} | ${p.q} — ${P.title0}`, desc: `${l.t} — ${l.one}.`, path: `${p.id}/${l.slug}/` }) + nav(x) + crumb(x, [[p.q, `${x.L}${p.id}/`], [l.t]]) + l.html(x) + `
${p.id === 'about' ? '' : `<section class="blk"><div class="wrap"><div class="pager" style="margin:0">${prevHtml}${nextHtml}</div></div></section>`}` + footer(x) + '\n</body></html>';
  }

  // ---------- 책 소개 페이지 (VOL.000) ----------
  function vol000Page() {
    const x = ctx('vol000/');
    const toc = D.vol000toc.map(({ pt, chs }) => `<div class="pt">${pt ? `<b>${esc(pt)}</b>` : ''}${chs.map(({ n, t, subs }) =>
      `<details><summary><i>${esc(n)}</i>${esc(t)}</summary><ul>${subs.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></details>`).join('')}</div>`).join('')
      + `<div class="pt"><details><summary><i>${P.ui.appendixN}</i><a href="${x.L}what/roadmap/" style="text-decoration:none">${P.ui.appendixT}</a></summary></details></div>`;
    return head(x, { title: P.meta.vol0Title, desc: P.meta.vol0Desc, path: 'vol000/' }) + nav(x) + crumb(x, [[P.ui.navBook]]) + `
<section class="hero"><div class="wrap"><div class="in">
  <div class="cover"><img src="${x.R}${P.cover}" alt="${esc(P.title0)}" width="640" height="${P.coverH}"><div class="badge"><b>${P.ui.free}</b><small>FREE</small></div></div>
  <div>
    <div class="eyebrow">${P.ui.vol0Kicker}</div>
    <h1>${P.title0Html}</h1>
    <p class="sub">${P.sub0}</p>
    <p class="lead">${P.ui.byline}</p>
    <a class="btn red" href="${P.play0}" target="_blank" rel="noopener">${P.ui.readFree}</a>
    <a class="btn line" href="${x.L}why/">${P.ui.browseFirst}</a>
  </div>
</div></div></section>
${P.vol0Body(x)}
<section class="blk alt" style="padding-top:0"><div class="wrap">
  <h4 style="font-size:22px;color:var(--navy)">${P.ui.tocTitle} <span class="small">— ${P.ui.tocHint}</span></h4>
  <div class="toc">${toc}</div>
</div></section>
${P.vol0Who(x)}` + footer(x) + '\n</body></html>';
  }

  // ---------- 과정 페이지 ----------
  const seriesHtml = (c, list, x) => list.map((s) => `
      <div class="series"><h3 style="color:${c.color}">${esc(s.name)}</h3>
      <div class="meta">${s.tag ? esc(s.tag) + ' · ' : ''}${P.volRange ? P.volRange(s.from, s.to) : `VOL.${s.from}–${s.to}`} · ${P.countBooks(s.books.length)}${seriesUrl(P.code, s) ? ` · <a href="${seriesUrl(P.code, s)}" target="_blank" rel="noopener" style="color:${c.color}">${P.ui.seriesAll} →</a>` : ''}</div>
      ${s.d ? `<p class="sd">${esc(s.d)}</p>` : ''}
      <div class="books">${s.books.map((b) => `
        <div class="book" id="v${b.v}"><img class="bc" src="${x.R}covers/${P.code}/${b.v}.jpg" alt="" width="200" height="320" loading="lazy" onerror="this.remove()"><div class="v" style="color:${c.color}">${P.vol ? P.vol(b.v) : `VOL.${b.v}`}</div><h4>${P.bookTitle(esc(b.t))}</h4>${b.d ? `<p>${esc(b.d)}</p>` : ''}
        ${b.toc && b.toc.length ? `<details><summary>${P.ui.tocShow}</summary><ol>${b.toc.map((t) => `<li>${esc(t)}</li>`).join('')}</ol></details>` : ''}
        <a class="buy" href="${bookUrl(P.code, b, P)}" target="_blank" rel="noopener" style="color:${c.color}">${P.ui.buy} →</a>${P.stores ? `<div class="stores">${P.stores.map((st) => `<a href="${st.url(b.t, b.v)}" target="_blank" rel="noopener">${st.name}</a>`).join('')}</div>` : ''}</div>`).join('')}
      </div></div>`).join('');

  function coursePage(c, i) {
    const x = ctx(`roadmap/${c.id}/`);
    const T = P.course[c.id];
    const parts = c.parts.map((p, pi) => {
      const series = seriesHtml(c, p.series, x);
      const pn = T.partNames ? T.partNames[pi] : '';
      const pin = T.partIntros ? T.partIntros[pi] : '';
      return `<div class="part">${pn ? `<h2>${esc(pn)}</h2>` : ''}${pin ? `<div class="pintro">${esc(pin)}</div>` : ''}${series}</div>`;
    }).join('');
    const prev = D.courses[i - 1], next = D.courses[i + 1];
    const nm = (cc) => P.course[cc.id].name;
    return head(x, { title: `${c.no}. ${T.name} | ${P.ui.roadmap}`, desc: `${T.name} — ${T.short}`, path: `roadmap/${c.id}/` }) + nav(x)
      + crumb(x, [[P.parts[1].q, `${x.L}what/`], [P.ui.roadmap, `${x.L}what/roadmap/`], [T.name]]) + `
  <div class="chead" style="background:${c.color}"><div class="wrap">
    <a class="crumb" href="${x.L}what/roadmap/">← ${P.ui.roadmapAll}</a>
    <div class="eyebrow" style="color:#f0dfb8;margin-top:18px">${P.ui.stageLabel ? P.ui.stageLabel(c.no) : `STAGE ${c.no}`} · ${esc(T.area)}</div>
    <h1>${esc(T.name)}${T.sub ? ` <span style="font-size:.6em">(${esc(T.sub)})</span>` : ''}</h1>
    <p>${esc(T.lead)}</p>
    <p style="margin-top:10px;opacity:.85">${P.courseMeta(c.parts.flatMap((p) => p.series).length, c.count)}</p>
  </div></div>
<main class="wrap">
  ${parts}
  ${T.note ? `<div class="note">${esc(T.note)}</div>` : ''}
  <div class="note" style="background:var(--navy);color:#fff;border:0">${P.courseBookNote(c.id, x)}</div>
  <div class="pager">
    ${prev ? `<a href="../${prev.id}/">← ${prev.no}. ${esc(nm(prev))}</a>` : `<a href="${x.L}what/blueprint/">← ${P.bp.short}</a>`}
    ${next ? `<a href="../${next.id}/">${next.no}. ${esc(nm(next))} →</a>` : `<a href="${x.L}how/">${P.parts[2].qt} →</a>`}
  </div>
</main>
<div style="height:40px"></div>
` + footer(x) + '\n</body></html>';
  }


  // ---------- 교재 목록 (출간 도서) ----------
  // 새가족 · 기초 · 중급(교리·핵심 본문·내면) · 고급, 여섯 묶음
  const GROUPS = [];
  D.courses.forEach((c) => {
    if (c.id === 'intermediate') c.parts.forEach((p, pi) => GROUPS.push({ id: ['doctrine', 'passages', 'inner'][pi], c, parts: [p], pi }));
    else GROUPS.push({ id: c.id, c, parts: c.parts });
  });
  const gCount = (g) => g.parts.reduce((n, p) => n + p.series.reduce((m, s) => m + s.books.length, 0), 0);
  const gName = (g) => P.booksUi.groups[g.id];
  const gLead = (g) => (g.pi !== undefined ? P.course.intermediate.partIntros[g.pi] : P.course[g.c.id].short);

  function booksHub() {
    const x = ctx('books/');
    const cards = GROUPS.map((g, k) => `<a class="hubcard" href="${x.L}books/${g.id}/"><span class="n" style="color:${g.c.color}">${k + 1}</span><span class="tx"><b style="color:${g.c.color}">${esc(gName(g))}</b><span>${P.countBooks(gCount(g))} · ${g.parts.flatMap((p) => p.series).map((s) => esc(s.name)).join(' · ')}</span></span><i>→</i></a>`).join('');
    return head(x, { title: `${P.booksUi.title} | ${P.siteName}`, desc: P.booksUi.lead(TOTAL), path: 'books/' }) + nav(x) + crumb(x, [[P.booksUi.title]]) + `
<div class="parthead"><div class="wrap"><div class="q" style="font-size:clamp(34px,6vw,54px)">${P.booksUi.title}</div><h2>${P.booksUi.sub(TOTAL)}</h2><p>${P.booksUi.lead(TOTAL)}</p></div></div>
<section class="blk"><div class="wrap"><div class="hub">${cards}</div>
<p class="small" style="margin-top:18px">${P.booksUi.note(x)}</p>
</div></section>` + footer(x) + '\n</body></html>';
  }

  function groupPage(g, k) {
    const x = ctx(`books/${g.id}/`);
    const c = g.c;
    const parts = g.parts.map((p, pi) => {
      const pn = g.pi === undefined && P.course[c.id].partNames ? P.course[c.id].partNames[pi] : '';
      const pin = g.pi === undefined && P.course[c.id].partIntros ? P.course[c.id].partIntros[pi] : '';
      return `<div class="part">${pn ? `<h2>${esc(pn)}</h2>` : ''}${pin ? `<div class="pintro">${esc(pin)}</div>` : ''}${seriesHtml(c, p.series, x)}</div>`;
    }).join('');
    const prev = GROUPS[k - 1], next = GROUPS[k + 1];
    return head(x, { title: `${gName(g)} | ${P.booksUi.title}`, desc: `${gName(g)} — ${gLead(g)}`, path: `books/${g.id}/` }) + nav(x)
      + crumb(x, [[P.booksUi.title, `${x.L}books/`], [esc(gName(g))]]) + `
  <div class="chead" style="background:${c.color}"><div class="wrap">
    <a class="crumb" href="${x.L}books/">← ${P.booksUi.all}</a>
    <h1 style="margin-top:16px">${esc(gName(g))}</h1>
    <p>${esc(gLead(g))}</p>
    <p style="margin-top:10px;opacity:.85">${P.courseMeta(g.parts.flatMap((p) => p.series).length, gCount(g))}</p>
  </div></div>
<main class="wrap">
  ${parts}
  <div class="note" style="background:var(--navy);color:#fff;border:0">${P.booksUi.where(x, c.id, P.course[c.id].name)}</div>
  <div class="pager">
    ${prev ? `<a href="../${prev.id}/">← ${esc(gName(prev))}</a>` : `<a href="${x.L}books/">← ${P.booksUi.all}</a>`}
    ${next ? `<a href="../${next.id}/">${esc(gName(next))} →</a>` : `<a href="${x.L}books/">${P.booksUi.all} →</a>`}
  </div>
</main>
<div style="height:40px"></div>
` + footer(x) + '\n</body></html>';
  }

  function write(path, html) {
    // path: 언어 뿌리 기준 'what/blueprint/' 꼴 → 파일 이름으로
    const full = P.prefix + path;
    let rel;
    if (PREVIEW) rel = full + 'index.html';
    else rel = full === '' ? 'index.html' : full.replace(/\/$/, '') + '.html';
    if (!PREVIEW && full !== '' && path === '') rel = full + 'index.html'; // en/index.html
    const f = join(OUT, rel);
    mkdirSync(dirname(f), { recursive: true });
    if (PREVIEW) html = html.replace(/href="((?:\.\.\/)*(?:[\w-]+\/)*)(#[\w-]+)?"/g, (m, a, h) => (a === '' && h) ? m : `href="${a}index.html${h || ''}"`);
    // 아랍어: 화살표 방향을 뒤집고, 가운뎃점(·)은 아랍 숫자 0(٠)과 헷갈리므로 세로줄로 바꿉니다.
    if (P.dir === 'rtl') html = html.replace(/[→←]/g, (m) => (m === '→' ? '←' : '→')).replace(/ ?· ?/g, ' | ');
    writeFileSync(f, html);
  }

  write('', index());
  P.parts.forEach((p, i) => write(`${p.id}/`, hubPage(p, i)));
  ORDER.forEach(({ p, l }, k) => write(`${p.id}/${l.slug}/`, leafPage(k)));
  write('vol000/', vol000Page());
  D.courses.forEach((c, i) => write(`roadmap/${c.id}/`, coursePage(c, i)));
  write('books/', booksHub());
  GROUPS.forEach((g, k) => write(`books/${g.id}/`, groupPage(g, k)));
  // 예전 주소(/vol080/)로 들어오는 사람을 새 주소로 보냄 (한국어만)
  if (P.code === 'ko') write('vol080/', `<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8"><meta http-equiv="refresh" content="0; url=../vol000/"><link rel="canonical" href="${SITE}/vol000/"><title>이동합니다</title></head><body><a href="../vol000/">『페이스빌더 양육 시스템 소개』 책 소개로 이동</a></body></html>`);
  console.log(`[${P.code}] ${2 + P.parts.length + ORDER.length + D.courses.length + 1 + GROUPS.length} pages`);
}

// ---------- 검색엔진용: sitemap.xml, robots.txt (public 폴더에 씀) ----------
if (!PREVIEW && OUT === 'src/pages') {
  const urls = [];
  for (const P of LANGS) {
    const D = JSON.parse(readFileSync(join(HERE, 'site-data', `${P.code}.json`), 'utf8'));
    const paths = ['', ...P.parts.map((p) => `${p.id}/`), ...P.parts.flatMap((p) => p.leaves.map((l) => `${p.id}/${l.slug}/`)), 'vol000/', ...D.courses.map((c) => `roadmap/${c.id}/`), 'books/', 'books/newcomer/', 'books/basic/', 'books/doctrine/', 'books/passages/', 'books/inner/', 'books/advanced/'];
    paths.forEach((pth) => urls.push(`  <url><loc>${SITE}/${P.prefix}${pth}</loc>${LANGS.map((Q) => `<xhtml:link rel="alternate" hreflang="${Q.htmlLang}" href="${SITE}/${Q.prefix}${pth}"/>`).join('')}</url>`));
  }
  writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
  writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
  console.log(`sitemap.xml: ${urls.length} pages`);
}
