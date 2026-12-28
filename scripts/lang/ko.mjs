import { readFileSync } from 'node:fs';
// 한국어 화면 문장. 책 제목·목차는 site-data/ko.json 에 있습니다.
const TITLE0 = '페이스빌더 양육 시스템 소개';
const SUB0 = '왜, 무엇을, 어떻게 양육해야 하는가';
const play = (t) => 'https://play.google.com/store/search?q=' + encodeURIComponent('송정헌 ' + t) + '&c=books';
const PLAY_ALL = 'https://play.google.com/store/search?q=' + encodeURIComponent('송정헌') + '&c=books';
// 구글 플레이 책·시리즈 주소(id)는 site-data/play.json 에 있습니다.
const PLAYD = JSON.parse(readFileSync(new URL('../site-data/play.json', import.meta.url), 'utf8')).ko;
const PLAY0 = 'https://play.google.com/store/books/details?id=' + PLAYD.books['000'];

const q = (t) => encodeURIComponent(('송정헌 ' + t.replace(/[^가-힣0-9A-Za-z ]/g, ' ')).replace(/\s+/g, ' ').trim());
// 한국어판은 교보문고·알라딘·YES24에서도 살 수 있습니다.
// 책마다 서점의 상품 번호(site-data/stores-ko.json)로 바로 연결하고, 번호가 없으면 서점 검색으로 연결합니다.
const SID = JSON.parse(readFileSync(new URL('../site-data/stores-ko.json', import.meta.url), 'utf8'));
const STORES = [
  { name: '교보문고', url: (t, v) => SID.kyobo[v] ? 'https://ebook-product.kyobobook.co.kr/dig/epd/ebook/' + SID.kyobo[v] : 'https://search.kyobobook.co.kr/search?keyword=' + q(t) },
  { name: '알라딘', url: (t, v) => SID.aladin[v] ? 'https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=' + SID.aladin[v] : 'https://www.aladin.co.kr/search/wsearchresult.aspx?SearchTarget=All&SearchWord=' + q(t) },
  { name: 'YES24', url: (t, v) => SID.yes24[v] ? 'https://www.yes24.com/product/goods/' + SID.yes24[v] : 'https://www.yes24.com/product/search?query=' + q(t) },
];

export default {
  code: 'ko', stores: STORES, prefix: '', htmlLang: 'ko', locale: 'ko_KR', label: '한국어',
  siteName: '송정헌 목사 · 페이스빌더 출판사',
  fonts: 'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;600;700&family=Noto+Serif+KR:wght@600;700&display=swap',
  sans: "'Noto Sans KR',system-ui,sans-serif", serif: "'Noto Serif KR',serif",
  og: 'og-ko.jpg', cover: 'covers/ko-vol000.jpg', coverH: 1024,
  title0: TITLE0, title0Html: '페이스빌더 <br>양육 시스템 소개', sub0: SUB0, play0: PLAY0, play,
  bookRef: (v, t) => `VOL.${v} 『${t}』`,
  bookTitle: (t) => `『${t}』`,
  countBooks: (n) => `${n}권`,
  courseMeta: (s, b) => `${s}개 시리즈 · ${b}권 · 책마다 〔목차 보기〕를 누르면 장 제목이 펼쳐집니다`,
  courseBookNote: (id, x) => `이 과정이 로드맵 전체에서 어떤 자리에 있는지는 『${TITLE0}』 ${({ newcomer: '10장', basic: '11–12장', intermediate: '13장', advanced: '14장' })[id]}에서 자세히 설명합니다. <a href="${x.L}vol000/" style="color:var(--gold-l)">책 소개 보기 →</a>`,
  ui: {
    consultBtn: '양육 컨설팅으로 섬깁니다', consultSub: '한국 교회와 선교지 교회가 스스로 성도를 세우도록 곁에서 돕습니다',
    whoName: '송정헌 목사', whoPub: '페이스빌더 출판사',
    brand: '송정헌 목사', navBook: '새 책', navAbout: '소개', navSupport: '후원', home: '처음', firstScreen: '첫 화면으로',
    next: '다음', prev: '이전', toList: '목록으로', who: '송정헌 목사 · 페이스빌더 출판사', free: '무료',
    kicker: 'VOL.000 · 목회자와 지도자를 위한 안내서', readFree: '구글 플레이 북스에서 무료로 읽기', bookIntro: '책 소개와 목차', aboutLink: '저자 소개 · 후원',
    courseGo: '과정과 목차 보기', roadmap: '페이스빌더 양육 로드맵', roadmapAll: '로드맵 전체 보기',
    seriesAll: '시리즈 전체 보기', tocShow: '목차 보기', buy: '구글 플레이 북스', vol0Kicker: 'VOL.000 · 새 책 소개',
    byline: '송정헌 지음 · 페이스빌더 출판사<br>부록 · 79권 교재의 책별 목차 수록', browseFirst: '홈페이지에서 먼저 둘러보기',
    tocTitle: '목차', tocHint: '장 제목을 누르면 절 제목이 펼쳐집니다', appendixN: '부록', appendixT: '책별 목차 (79권 교재 전체)',
  },
  booksUi: {
    nav: '교재', title: '페이스빌더 교재', all: '교재 전체 보기',
    sub: (T) => `과정별로 보는 ${T.books}권`,
    lead: (T) => `새가족 과정부터 고급 과정까지 페이스빌더 교재 ${T.books}권을 과정별로 모았습니다. 과정을 누르면 시리즈와 책, 책마다 목차를 보실 수 있습니다.`,
    note: (x) => `각 과정이 왜 그 자리에 있는지는 <a href="${x.L}what/roadmap/">양육 로드맵</a>에서 설명합니다.`,
    introBtn: '페이스빌더 교재 보기', introSub: (T) => `새가족 과정부터 고급 과정까지 ${T.books}권`,
    where: (x, id, name) => `이 교재들이 양육 로드맵의 ${name}에서 어떤 자리에 있는지 보기 → <a href="${x.L}roadmap/${id}/" style="color:var(--gold-l)">${name}</a>`,
    groups: { newcomer: '새가족 과정', basic: '기초 과정', doctrine: '중급 과정 · 교리', passages: '중급 과정 · 핵심 본문', inner: '중급 과정 · 내면', advanced: '고급 과정 · 지도자 훈련' },
  },
  meta: {
    indexTitle: `${TITLE0} | 송정헌 목사 · 페이스빌더 출판사`,
    indexDesc: (T) => `『${TITLE0}』 — ${SUB0}. 페이스빌더 교재 ${T.books}권의 양육 로드맵과 성장 청사진. 구글 플레이 북스에서 무료로 읽으실 수 있습니다.`,
    vol0Title: `『${TITLE0}』 — ${SUB0} | 페이스빌더 출판사`,
    vol0Desc: `VOL.000 『${TITLE0}』 — ${SUB0}. 송정헌 지음. 구글 플레이 북스에서 무료로 읽으실 수 있습니다. 부록에 79권 교재의 책별 목차 수록.`,
  },
  footer: () => `
  <div><b style="color:#fff">페이스빌더 출판사</b> (Faith Builder Press)</div>
  <div>대표 송정헌 목사</div>
  <div>문의 <a href="mailto:faithbuilder.kr@gmail.com">faithbuilder.kr@gmail.com</a></div>`,

  course: {
    newcomer: { name: '새가족 과정', area: '그리스도와의 만남', short: '복음 앞에 서서 예수님을 만나고, 교회에 정착하는 과정입니다.',
      lead: '복음 앞에 서서 예수님을 만나고, 교회에 정착하는 과정입니다.',
      note: '처음 믿는 분은 두 권을 모두 공부하고, 다른 교회에서 오신 분은 『복음 위에 서다』를 공부합니다. 새가족 시리즈와 기초양육 시리즈는 과정을 마친 뒤에도, 새로 오신 분을 섬기거나 다른 사람을 양육할 때 교재로 다시 펴 보시면 좋습니다.' },
    basic: { name: '기초 과정', area: '그리스도 안에서의 성장 ①', short: '그리스도와 연합한 사람으로 뿌리를 내리는 과정입니다.',
      lead: '그리스도와 연합한 사람으로 뿌리를 내리는 과정입니다. 1부에서는 그리스도와 연합한 사람의 정체성과, 그리스도와 동행하며 그분을 닮아 가는 삶을 배웁니다. 2부에서는 교회가 세대를 이어 물려준 신앙의 유산인 사도신경, 성례, 십계명, 주기도문을 배웁니다. 다시 말해, 그리스도와 연합한 사람이 무엇을 믿는지, 어떤 은혜의 방편으로 자라는지, 어떻게 사는지, 어떻게 기도하는지를 배우며 1부의 연합과 동행과 닮아 감을 더 깊이 다집니다.',
      partNames: ['1부 · 기초양육', '2부 · 신앙의 유산'],
      partIntros: ['두란노서원에서 펴낸 「일대일 제자양육」 교재의 주제를 이어받아 새롭게 쓴 교재로, 일대일 양육에서 그 교재를 대신해 사용할 수 있습니다.',
        '사도신경·성례·십계명·주기도문은 어느 한 교단이나 시대의 것이 아니라, 교회가 세대를 이어 함께 지켜 온 신앙의 기본입니다. 종교개혁자 루터와 칼빈도 성도를 가르칠 때 요리문답에서 이 네 가지를 중심에 두었습니다. 그런데 우리는 예배 때마다 이것을 외우고 행하면서도 그 뜻을 충분히 배우지 못했습니다. 다시 말해, 이미 받은 유산을 제대로 펼쳐 보지 못한 것입니다. 그래서 2부에서는 교회가 물려준 이 유산을 다시 배웁니다.'] },
    intermediate: { name: '중급 과정', area: '그리스도 안에서의 성장 ②', short: '성경 전체의 메시지와 교리를 체계적으로 배우는 과정입니다.',
      lead: '성경 전체의 메시지와 교리를 체계적으로 배우는 과정입니다. 기초 과정에서 만난 진리를 성경 전체의 흐름과 교리의 체계 안에서 더 깊이 이해하게 됩니다. 1부 교리에서 성경을 읽는 틀을 세우고, 2부 핵심 본문에서 성경의 핵심 장을 깊이 읽으며, 3부 내면에서 내 마음을 복음으로 다룹니다.',
      partNames: ['1부 · 교리', '2부 · 핵심 본문', '3부 · 내면'],
      partIntros: ['성경론에서 하나님 나라까지 일곱 시리즈 스물다섯 권을 차례로 공부합니다. 최초의 복음 시리즈를 하나님을 아는 지식 시리즈 다음에 두는 것은, 하나님이 누구신지를 배운 뒤 죄가 무엇이며 왜 예수 그리스도가 오셔야 했는지를 창세기 3장의 최초의 복음으로 확인하기 때문입니다.',
        '1부 교리에서 세운 틀로 성경의 핵심 본문을 깊이 읽습니다. 1부의 마지막 시리즈인 하나님 나라 시리즈는 「하나님 나라와 그의 의를 구하는 삶」으로 끝납니다. 산상수훈은 바로 그 삶을 예수님이 직접 가르치신 말씀이며, 그 한가운데에 “먼저 그의 나라와 그의 의를 구하라”(마 6:33)가 있습니다. 다시 말해, 1부에서 교리로 배운 하나님 나라를 2부에서는 예수님의 설교로 다시 배웁니다.',
        '1부의 교리와 2부의 본문에서 배운 진리로 내 마음을 들여다봅니다. 골리앗을 이겨라 시리즈의 마지막 권은 「사울: 모든 것을 가졌으나 돌이키지 않은 마음」으로 끝나고, 내 안의 사울을 직면하라 시리즈는 바로 그 사울에서 시작합니다. 그렇게 드러난 마음의 밑바닥에는 정죄감과 상처가 있기에, 자유와 치유 시리즈는 그것을 칭의와 연합의 복음으로 직접 다룹니다.'] },
    advanced: { name: '고급 과정', sub: '지도자 훈련 과정', area: '재생산 — 다른 사람을 세우는 사람', short: '다른 사람을 세우는 지도자로 훈련받는 과정입니다.',
      lead: '다른 사람을 세우는 지도자로 훈련받는 과정입니다. 먼저 로마서 8장 성령의 사람 시리즈에서 섬기는 사람이 누구이며 무슨 힘으로 섬기는지를 확인합니다. 다시 말해, 그리스도 안에 있는 자, 성령을 따르는 자, 하나님의 자녀라는 정체성 위에 섭니다. 이어서 교회론 시리즈에서 섬길 공동체가 무엇인지 알고, 귀납적 성경공부 시리즈에서 말씀을 스스로 연구하는 법을 익히며, 소그룹 시리즈에서 사람을 인도하는 법을 배웁니다.',
      note: '고급 과정의 네 시리즈는 로마서 8장 성령의 사람 시리즈부터 소그룹 시리즈까지 차례로 공부합니다.' },
  },

  bp: {
    aria: '페이스빌더 성장 청사진', short: '성장 청사진',
    note: '왼쪽: 그 단계에서 빚어지는 정체성 · 오른쪽: 연합으로 받는 신분 · 칸을 누르면 설명이 나옵니다',
    panelK: '8장 · 페이스빌더 성장 청사진', panelT: '양육으로 지어져 가는 사람',
    panelD: '양육 로드맵이 교회가 성도를 어떤 길로 이끄는지를 보여 주는 지도라면, 성장 청사진은 그 길을 걷는 성도 안에서 무엇이 일어나는지, 그리고 성도를 통해서 무엇이 일어나는지를 보여 주는 설계도입니다. 그림의 칸을 하나씩 눌러 보십시오.',
    refLabel: '성경 · ', booksLabel: '교재 · ',
    nodes: {
      grace: { k: '바탕', t: '은혜', sub: '하나님이 먼저 부르시고, 끝까지 이끄십니다', d: '모든 것의 바탕은 은혜입니다. 우리가 먼저 하나님을 찾은 것이 아닙니다. 하나님이 먼저 우리를 부르시고, 끝까지 이끄십니다. 그래서 청사진의 맨 위에 은혜를 두었습니다. 아래의 모든 단계는 은혜 위에 세워집니다.' },
      faith: { k: '통로', t: '믿음', sub: '성령으로 그리스도와 연합함 · 상호내주', d: '그 은혜를 받아들이는 통로가 믿음입니다. 믿음은 구원의 원인이 아니라 통로입니다. 그리고 믿음은 그리스도를 내 안에 영접하는 것이면서, 내가 그리스도 안으로 들어가는 것입니다. 이것을 상호내주라고 합니다. 다시 말해 믿음으로 일어나는 일의 본질은 성령으로 그리스도와 연합하는 것입니다.', ref: '엡 2:8', books: ['003'] },
      union: { k: '첫째', t: '그리스도와의 연합', sub: '칭의 · 성화의 시작 · 소속으로서의 로드십', d: '포도나무에 가지가 붙어 있듯이, 우리는 그리스도 안에 있고 그리스도는 우리 안에 계십니다. 그리스도의 죽음과 부활이 나의 죽음과 부활이 되므로 의롭다 하심을 받습니다(칭의). 그런데 칭의는 끝이 아니라 성화의 시작입니다. 또 연합한 사람은 그리스도의 주권 아래로 옮겨집니다. 이것을 소속으로서의 로드십이라고 부를 수 있습니다.', ref: '요 15:5 · 골 1:13', books: ['003'] },
      walk: { k: '둘째', t: '그리스도와의 동행', sub: '성화의 뿌리 · 다스림을 받는 삶으로서의 로드십', d: '성령께서 내 안에 계시는 것이 곧 연합이므로, 연합한 그 순간부터 동행이 시작됩니다. 동행은 그리스도께서 성령으로 날마다 나를 다스리시고, 내가 그분을 삶의 주인으로 인정하는 삶입니다. 이것을 다스림을 받는 삶으로서의 로드십이라고 부를 수 있고, 이 주권 인정이 성화의 뿌리입니다. 그래서 경건의 시간과 교제와 전도로 하나님과 지체들과 이웃과 친밀한 관계를 맺게 됩니다.', books: ['004'] },
      image: { k: '셋째', t: '그리스도의 형상', sub: '성화의 열매 · 그리스도처럼 살아감', d: '주인으로 모신 분의 다스림을 받는 사람은 그분을 닮아 갑니다. 하나님을 알아 가고, 시험을 이기고, 순종하고, 섬기는 삶입니다. 이것이 성화의 열매입니다. 그런데 신분은 연합으로 이미 주어졌고, 열매는 그 신분 위에서 평생 자라 갑니다. 다시 말해 연합은 신분의 문제이고, 형상은 수준의 문제입니다.', ref: '고후 3:18', books: ['005'] },
      real: { k: '사명 ①', t: '하나님 나라의 실현', sub: '삶으로, 내가 속한 자리에서', d: '내가 속한 교회와 가정과 일터와 학교와 사회에 하나님의 뜻이 이루어지는 것입니다. 그렇게 해서 하나님 나라가 어떤 나라인지를 세상에 보여 줍니다. 실현은 주로 삶으로 이루어집니다. 그리고 실현된 삶이 확장의 문을 엽니다.', ref: '마 6:10 · 마 5:16' },
      expand: { k: '사명 ②', t: '하나님 나라의 확장', sub: '삶과 복음의 말로, 이웃에게', d: '아직 하나님 나라 밖에 있는 이웃을 하나님 나라로 초대해, 그가 새로운 하나님의 백성이 되는 것입니다. 실현이 내가 속한 자리를 향한다면, 확장은 아직 하나님 나라 밖에 있는 사람을 향합니다. 그리고 확장은 삶과 복음의 말로 이루어집니다.', ref: '마 28:19' },
      end: { k: '목적지', t: '하나님 나라의 완성을 향하여', sub: '그리스도의 장성한 분량이 충만한 데까지', d: '이 모든 여정은 한 목적지를 향해 갑니다. 우리가 그리스도의 장성한 분량이 충만한 데까지 이르는 날, 곧 하나님 나라가 완성되는 날입니다. 그날까지 우리는 완성된 사람이 아니라 지어져 가는 사람입니다. 그리고 사명의 현장에서 한계와 죄성을 다시 마주할 때마다, 우리는 그리스도의 다스림 앞으로 다시 돌아갑니다.', ref: '엡 4:13' },
      xn: { k: '정체성', t: '그리스도인', sub: '그리스도께 속한 사람', d: '그리스도와 연합한 사람이 그리스도인입니다. 이름 그대로 그리스도께 속한 사람입니다. 다시 말해 그리스도인은 세상에서 부름받아 그리스도께 속한 하나님의 백성입니다. 교회의 첫째 얼굴, 곧 부름받은 하나님의 백성의 한 사람입니다.', ref: '벧전 2:9' },
      dis: { k: '정체성', t: '그리스도의 제자', sub: '따르며 배우고 닮아 가는 사람', d: '그리스도와 동행하며 그분을 닮아 가는 사람이 그리스도의 제자입니다. 제자는 스승을 따르며 배우고, 마침내 스승을 닮아 가는 사람입니다. 그리스도인이라는 신분은 단번에 주어지지만, 제자와 증인은 평생 자라 갑니다.', ref: '마 28:20' },
      wit: { k: '정체성', t: '그리스도의 증인', sub: '보냄받은 사람', d: '사명을 감당하는 사람이 그리스도의 증인입니다. 증인은 삶으로 하나님 나라를 보여 주고, 삶과 말로 이웃을 하나님 나라로 초대하는 사람입니다. 그리고 증인이 되려면 먼저 제자로 자라야 합니다. 그리스도를 닮아 가지 않는 사람은 그리스도를 보여 줄 수도, 전할 수도 없기 때문입니다.', ref: '행 1:8' },
      nw: { k: '연합으로 받는 신분', t: '새로운 신분', sub: '하나님의 자녀 · 성령의 전 · 그리스도의 지체', d: '하나님의 아들과 연합했으므로 하나님의 자녀가 되고, 성령께서 내 안에 계시므로 성령의 전이 되며, 그리스도의 몸에 붙었으므로 그리스도의 지체가 됩니다. 이 세 신분은 모두 연합의 서로 다른 얼굴입니다. 그리고 신분은 단번에 주어지고, 우리의 형편에 따라 흔들리지 않습니다.', ref: '갈 4:6 · 고전 6:19 · 고전 12:27' },
    },
  },

  parts: [
    { id: 'why', q: '왜', qt: '교회는 왜 양육해야 하는가', head: () => `<div class="parthead" id="why"><div class="wrap">
  <div class="q">왜</div>
  <h2>교회는 왜 양육해야 하는가</h2>
  <p>양육은 교회가 해도 되고 안 해도 되는 프로그램이 아니라, 교회가 교회이기 위해 반드시 해야 하는 일입니다. 이 책은 그 근거를 두 자리에서 찾습니다. 교회를 향한 하나님의 마음과 성도 한 사람을 향한 하나님의 마음입니다.</p>
  <span class="ch">제1부 · 1–6장</span>
</div></div>`, leaves: [
      { slug: 'church', ch: '1–4장', t: '교회의 세 얼굴', one: '부름받은 백성, 보냄받은 증인, 제자로 훈련하는 공동체', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">1–4장 · 교회를 향한 하나님의 마음</div>
  <h3 class="t">교회의 세 얼굴</h3>
  <p class="lead">양육이 왜 필요한지는 교회 프로그램에서가 아니라 교회론에서 찾아야 합니다. 교회가 무엇인지에 따라 교회가 무엇을 해야 하는지가 정해지기 때문입니다. 그리고 교회에는 세 가지 얼굴이 있습니다.</p>
  <div class="grid g3" style="margin-top:24px">
    <div class="card face"><div class="k">교회의 특권 · 1장</div><h4>세상에서 부름받은<br>하나님의 백성</h4><p>교회는 부르심에서 시작됩니다. 하나님은 우리를 세상에서 불러내어 그분의 백성으로 삼으셨습니다.</p></div>
    <div class="card face f2"><div class="k">교회의 사명 · 2–3장</div><h4>세상으로 보냄받은<br>그리스도의 증인</h4><p>그런데 하나님은 부르신 백성을 다시 세상으로 보내셨습니다. 증인은 입으로 전하고 삶으로 그리스도를 보여 주는 사람입니다.</p></div>
    <div class="card face f3"><div class="k">교회의 일 · 4장</div><h4>하나님의 백성을 그리스도의<br>제자로 훈련하는 공동체</h4><p>증인이 되려면 제자로 훈련받고 성령의 다스림을 받아야 합니다. 그래서 교회는 성도를 제자로 훈련합니다.</p></div>
  </div>
  <div class="bridge">다시 말해, 부름받은 백성이 보냄받은 증인이 되려면 그 사이를 잇는 훈련이 반드시 있어야 합니다. 교회론을 바르게 이해하면 양육은 교회의 선택 사항이 아니라 교회의 본질이 됩니다.</div>
</div></section>` },
      { slug: 'believer', ch: '5장', t: '성도를 향한 하나님의 마음', one: '태어난 것에 머물지 않고 자라는 것', html: () => `<section class="blk alt"><div class="wrap">
  <div class="eyebrow">5장 · 성도를 향한 하나님의 마음</div>
  <h3 class="t">태어난 것에 머물지 않고 자라는 것</h3>
  <p class="lead">그런데 양육의 근거는 교회론에만 있지 않습니다. 하나님은 교회 전체를 향해서뿐 아니라, 그 교회를 이루는 성도 한 사람 한 사람을 향해서도 마음을 품고 계십니다. 갓난아기가 젖을 먹고 자라야 하듯이, 믿음으로 거듭난 것은 신앙의 끝이 아니라 시작입니다(벧전 2:2).</p>
  <ol class="steps">
    <li>성도는 <b>말씀을 먹고 성령의 인도를 받으며</b> 자랍니다.</li>
    <li>그렇게 자라는 성도는 <b>그리스도와 동행하고 그리스도를 닮아 갑니다.</b></li>
    <li>그리스도를 닮아 가는 성도가 <b>세상 속에서 그리스도의 제자요 증인</b>이 됩니다.</li>
  </ol>
  <div class="bridge">그러나 오늘날 한국 교회에는 태어나기만 하고 자라지 않은 그리스도인이 많습니다. 성도가 자라지 않으면 교회는 세상에서 그리스도를 보여 주지 못합니다. 다시 말해, 성도 한 사람이 자라기를 원하시는 하나님의 마음과 교회를 세상으로 보내시려는 하나님의 마음은 결국 하나의 마음입니다.</div>
</div></section>` },
      { slug: 'training', ch: '6장', t: '어떻게 훈련할 것인가', one: '설교의 한계를 넘어 소수의 모임과 읽기형 교재로', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">6장 · 어떻게 훈련할 것인가</div>
  <h3 class="t">설교에서 소그룹으로, 소그룹에서 삶으로</h3>
  <p class="lead">훈련은 프로그램이 아니라 삶 전체에서 일어나며, 우리를 훈련하시는 분은 성령님이십니다. 그래서 설교가 중요합니다. 그러나 설교만으로는 한 사람 한 사람의 삶을 다루기 어렵습니다. 이 한계를 넘으려면 다음이 필요합니다.</p>
  <div class="grid g3" style="margin-top:22px">
    <div class="card"><div class="k">소수의 모임</div><h4>함께 모여 양육받기</h4><p>소수가 함께 모여 말씀을 나누어야 그 말씀이 각 사람의 삶에 뿌리내립니다.</p></div>
    <div class="card"><div class="k">읽기형 교재</div><h4>읽고 나누는 교재</h4><p>동반자가 먼저 읽고 공부해 오면, 양육자는 나눔 질문으로 대화를 이끕니다. 웬만한 평신도 양육자도 인도할 수 있습니다.</p></div>
    <div class="card"><div class="k">교회의 일정</div><h4>양육을 위한 시간</h4><p>공예배 중심의 일정에는 양육할 시간이 없습니다. 양육이 본질이라면 교회의 일정이 그에 맞게 바뀌어야 합니다.</p></div>
  </div>
  <div class="bridge">그래서 교회는 삶에서 훈련이 일어나도록 <b>최소한의 양육 시스템</b>을 갖추어야 합니다. 그렇다면 무엇을, 어떤 순서로 양육해야 할까요?</div>
</div></section>` },
    ] },
    { id: 'what', q: '무엇을', qt: '무엇을, 어떤 순서로 양육할 것인가', head: () => `<div class="parthead" id="what"><div class="wrap">
  <div class="q">무엇을</div>
  <h2>무엇을, 어떤 순서로 양육할 것인가</h2>
  <p>예수님은 “내가 너희에게 분부한 모든 것을 가르쳐 지키게 하라”(마 28:20)고 하셨습니다. 그 ‘모든 것’ 안에는 적어도 세 영역이 있습니다. 그리고 그 세 영역이 성장 청사진과 양육 로드맵이 됩니다.</p>
  <span class="ch">제2부 · 7–14장</span>
</div></div>`, leaves: [
      { slug: 'nurture', ch: '7장', t: '양육이란 무엇인가', one: '분부하신 모든 것의 세 영역: 만남·성장·재생산', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">7장 · 양육이란 무엇인가</div>
  <h3 class="t">분부하신 모든 것의 세 영역</h3>
  <p class="lead">예수님께서 제자들에게 하신 것이 양육입니다. 그리고 그 내용은 예수님께서 분부하신 모든 것입니다. 제자가 되는 데서 그치지 않고 제자를 삼는 것까지가 그 안에 들어 있습니다.</p>
  <div class="areas">
    <div class="area e"><b>그리스도와의 만남</b><span>Encounter</span><small>새가족 과정</small></div>
    <div class="area g"><b>그리스도 안에서의 성장</b><span>Growth</span><small>기초 과정 · 중급 과정</small></div>
    <div class="area r"><b>제자를 삼는 재생산</b><span>Reproduction</span><small>고급 과정</small></div>
  </div>
</div></section>` },
      { slug: 'blueprint', ch: '8장', t: '성장 청사진', one: '양육으로 지어져 가는 사람 — 누르면 설명이 열리는 그림', html: (x) => `<section class="blk alt" id="blueprint"><div class="wrap">
  <div class="eyebrow">8장 · 페이스빌더 성장 청사진</div>
  <h3 class="t">양육으로 지어져 가는 사람</h3>
  <p class="lead">양육의 목표는 그리스도와의 연합, 그리스도와의 동행, 그리스도의 형상이라는 세 단어로 정리됩니다. 그렇다면 그렇게 자라 가는 사람은 어떤 사람이 되며, 무엇을 위해 살아갈까요? 그 답을 교회론과 겹쳐 한 장의 그림으로 그린 것이 성장 청사진입니다.</p>
  ${x.blueprint()}
  <div class="bridge">다시 말해, 성장 청사진은 교회의 세 얼굴이 성도 한 사람 안에서 이루어져 가는 모습입니다. 그리스도인은 부름받은 하나님의 백성의 한 사람이고, 제자와 증인은 교회가 훈련하고 보내는 그 사람의 모습입니다. 그렇다면 교회는 이 사람을 어떤 길로 세워 갈까요? 그 길이 양육 로드맵입니다.</div>
</div></section>` },
      { slug: 'roadmap', ch: '9–14장', t: '양육 로드맵', one: '네 과정 · 21개 시리즈 · 79권, 과정마다 책별 목차', html: (x) => `<section class="blk" id="roadmap"><div class="wrap">
  <div class="eyebrow">9–14장 · 페이스빌더 양육 로드맵</div>
  <h3 class="t">세 영역, 네 과정 · ${x.TOTAL.series}개 시리즈 · ${x.TOTAL.books}권</h3>
  <p class="lead">만남·성장·재생산의 세 영역이 로드맵의 네 과정이 됩니다. 둘째 영역인 그리스도 안에서의 성장을 기초 과정과 중급 과정으로 나누었기 때문입니다. 기초 과정은 성장의 전체 그림을 먼저 보여 주고, 중급 과정은 그 그림을 더 깊고 구체적으로 공부하게 합니다.</p>
  <div class="grid g2" style="margin-top:24px">${x.courseCards()}</div>
  <p class="small" style="margin-top:16px">로드맵을 따라갈수록 무게 중심이 지식에서 삶으로, 나에게서 다른 사람에게로 옮겨 갑니다. 과정마다 책 카드의 〔목차 보기〕를 누르면 각 권의 장 제목을 보실 수 있습니다. 한국어·영어·일본어·중국어·아랍어·페르시아어·스페인어·베트남어·러시아어판은 모두 같은 VOL 번호를 씁니다.</p>

  <h4 id="where" style="font-size:21px;color:var(--navy);margin-top:40px;scroll-margin-top:80px">나는 지금 어디에 서 있나요?</h4>
  <div class="where">
    <a href="${x.L}roadmap/newcomer/"><b>처음 교회에 왔어요</b><span>새가족 과정 · 『복음 앞에 서다』부터</span></a>
    <a href="${x.L}roadmap/newcomer/#v002"><b>다른 교회에서 옮겨 왔어요</b><span>새가족 과정 · 『복음 위에 서다』</span></a>
    <a href="${x.L}roadmap/basic/"><b>새가족 과정을 마쳤어요</b><span>기초 과정 · 기초양육 시리즈부터</span></a>
    <a href="${x.L}roadmap/intermediate/"><b>기초 과정을 마쳤어요</b><span>중급 과정 · 성경 시리즈부터</span></a>
    <a href="${x.L}roadmap/advanced/"><b>리더로 섬기고 싶어요</b><span>고급 과정 · 로마서 8장 시리즈부터</span></a>
  </div>
</div></section>` },
    ] },
    { id: 'how', q: '어떻게', qt: '로드맵을 교회에 어떻게 적용할 것인가', head: () => `<div class="parthead" id="how"><div class="wrap">
  <div class="q">어떻게</div>
  <h2>로드맵을 교회에 어떻게 적용할 것인가</h2>
  <p>제3부는 양육 시스템을 교회의 운영 시스템과 어떻게 접목할지를 오랫동안 고민하며 내린 잠정적인 결론입니다. 유일한 정답이라고 고집하려는 것이 아니라, 같은 길을 걷는 동료 목회자들과 후배 목회자들에게 드리는 하나의 제안입니다.</p>
  <span class="ch">제3부 · 15–18장</span>
</div></div>`, leaves: [
      { slug: 'system', ch: '15장', t: '최소한의 양육 시스템', one: '먼저 비우고, 설교 나눔 소그룹 위에 양육 소그룹을', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">15장 · 최소한의 양육 시스템</div>
  <h3 class="t">먼저 비워야 채울 수 있습니다</h3>
  <p class="lead">많은 교회가 기존의 예배와 모임과 행사를 그대로 둔 채 양육 과정을 하나 더 얹으려 합니다. 그러나 무엇인가를 줄여야 새로운 것을 할 공간이 생깁니다. 그 위에서, 모든 교회가 모든 것을 갖출 필요는 없지만 반드시 갖추어야 할 최소한이 있습니다.</p>
  <div class="grid g2" style="margin-top:22px">
    <div class="card"><div class="k">가장 기본이 되는 소그룹</div><h4>설교 나눔 소그룹</h4><p>담임목사의 주일 설교를 나눔지로 만들어 함께 나눕니다. 첫째 목표는 돌봄이지만, 인도자가 초점을 지키면 이 자리에서도 양육이 일어납니다. 그 위에 양육 소그룹을 세웁니다.</p></div>
    <div class="card"><div class="k">모든 성도가 거칠 과정</div><h4>새가족 과정과 기초 과정</h4><p>새가족 과정이 없으면 새로 온 사람이 손님으로 머물고, 기초 과정이 없으면 성도는 성장의 전체 그림을 한 번도 보지 못한 채 신앙생활을 하게 됩니다.</p></div>
    <div class="card"><div class="k">평생 깊어지는 과정</div><h4>중급 과정</h4><p>중급 과정은 단계라기보다 깊이입니다. 한 번 마치고 끝내는 과정이 아니라 평생에 걸쳐 꾸준히 나아가는 과정입니다.</p></div>
    <div class="card"><div class="k">지도자로 세울 사람의 과정</div><h4>고급 과정</h4><p>교회는 지도자로 세울 사람을 찾아 맡을 역할에 맞게 고급 과정을 밟게 합니다. 그래야 양육이 목회자 한 사람에게 매이지 않고 교회 전체로 퍼져 갑니다.</p></div>
  </div>
  <div class="bridge">그런데 아무리 좋은 시스템도 저절로 움직이지 않습니다. 다시 말해, 양육 시스템을 세운다는 것은 결국 그 시스템을 맡을 평신도 지도자를 세운다는 뜻입니다.</div>
</div></section>` },
      { slug: 'leaders', ch: '16–17장', t: '평신도 지도자', one: '사역리더·양육리더·소그룹리더와 그들이 밟을 과정', html: () => `<section class="blk alt" id="leaders"><div class="wrap">
  <div class="eyebrow">16–17장 · 평신도 지도자</div>
  <h3 class="t">세 종류의 평신도 지도자</h3>
  <div class="grid g3" style="margin-top:18px">
    <div class="card"><div class="k">MINISTRY LEADER</div><h4>사역리더 <span class="small">(부장)</span></h4><p>찬양팀이나 교육부서처럼 교회의 한 부서나 사역을 맡아 사람들을 이끌어 함께 섬기게 합니다.</p></div>
    <div class="card"><div class="k">NURTURE LEADER</div><h4>양육리더 <span class="small">(양육자)</span></h4><p>새가족 과정과 기초 과정의 교재로 동반자와 함께 공부하며 그를 세웁니다. 일대일 또는 두세 사람과 함께합니다.</p></div>
    <div class="card"><div class="k">SMALL GROUP LEADER</div><h4>소그룹리더 <span class="small">(소그룹 인도자)</span></h4><p>소그룹을 맡아 말씀을 함께 나누고 서로 돌보게 합니다. 설교 나눔 소그룹이 기본 자리입니다.</p></div>
  </div>
  <div class="flow">
    <div class="row"><div class="who"><b>사역리더</b><span>부장</span></div><ol><li>새가족·기초 과정</li><li>로마서 8장 시리즈 · 교회론 시리즈</li><li class="x">사역 현장</li></ol></div>
    <div class="row"><div class="who"><b>양육리더</b><span>양육자</span></div><ol><li>새가족·기초 과정</li><li>로마서 8장 시리즈 · 교회론 시리즈</li><li>귀납적 성경공부 · 소그룹 시리즈</li><li class="x">양육리더 훈련</li></ol></div>
    <div class="row"><div class="who"><b>소그룹리더</b><span>소그룹 인도자</span></div><ol><li>새가족·기초 과정</li><li>로마서 8장 시리즈 · 교회론 시리즈</li><li>귀납적 성경공부 · 소그룹 시리즈</li><li class="x">소그룹 경험 · 견습 리더</li></ol></div>
  </div>
  <p class="small" style="margin-top:12px">과정의 길이와 순서는 교회의 형편에 따라 달리할 수 있습니다. 과정 이수는 지도자가 되기 위한 필요조건이지 충분조건이 아닙니다. 지도자는 과정 이수가 아니라 성숙도로 세웁니다.</p>
  <div class="grid g2" style="margin-top:26px">
    <div class="card"><div class="k">17장 · 사역리더와 직분</div><h4>‘부장장로’ ‘부장집사’</h4><p>사역리더와 직분은 기준이 다릅니다. 그래서 부서를 이끄는 사역리더는 직분과 상관없이 ‘부장’이라 부르고, 직분이 있으면 역할을 앞에, 직분을 뒤에 붙여 부릅니다.</p></div>
    <div class="card"><div class="k">17장 · 장로를 세울 때</div><h4>가르치고, 돌보고, 다스리는 사람</h4><p>장로의 세 가지 일은 양육리더·소그룹리더·사역리더의 역할과 맞닿아 있습니다. 그래서 장로로 세울 사람은 세 역할을 모두 경험하게 하기를 제안합니다. 다만 그 경험이 직분으로 올라가는 사다리가 되어서는 안 됩니다.</p></div>
  </div>
</div></section>` },
      { slug: 'principles', ch: '18장', t: '양육 모임을 이끄는 원리', one: '한 주에 한 권, 전체에서 부분으로, 초점을 지키는 기술', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">18장 · 양육 모임을 이끄는 원리</div>
  <h3 class="t">교재는 도구입니다</h3>
  <p class="lead">교재의 설명은 이미 교재가 담고 있고, 동반자는 그 설명을 읽고 옵니다. 그러므로 양육 모임을 이끄는 사람은 교재를 다시 강의하지 않고, 나눔 질문으로 대화를 이끕니다.</p>
  <div class="principles">
    <div><b>한 주에 한 권</b><span>세 권 시리즈는 세 주, 다섯 권 시리즈는 다섯 주에 함께 마칩니다.</span></div>
    <div><b>예습의 최소한</b><span>교재를 미리 읽고, 교재가 묻는 질문에 빠짐없이 답해 옵니다.</span></div>
    <div><b>전체에서 부분으로</b><span>책 전체의 흐름을 먼저 보여 주고 각 과로 들어갑니다.</span></div>
    <div><b>초점을 지키는 기술</b><span>머릿속에 그 과의 논리 지도를 그려 두고 나눔의 초점을 지킵니다.</span></div>
    <div><b>가르칠 때 가장 잘 배웁니다</b><span>동반자가 배운 내용을 직접 설명해 보게 합니다.</span></div>
    <div><b>조급하지 않은 양육</b><span>사람은 평생에 걸쳐 누적적으로 변화됩니다.</span></div>
  </div>
</div></section>` },
      { slug: 'conclusion', ch: '결론', t: '양육받은 사람이 양육하는 사람이 될 때', one: '로드맵은 한 바퀴를 돕니다', html: (x) => `<section class="close"><div class="wrap">
  <div class="eyebrow">결론</div>
  <h3>양육받은 사람이 양육하는 사람이 될 때</h3>
  <p>페이스빌더 양육 로드맵은 한 방향으로 끝나는 길이 아니라 한 바퀴를 도는 길입니다.</p>
  <div class="loop"><span>부름받은 백성</span><i>→</i><span>그리스도의 제자</span><i>→</i><span>보냄받은 증인</span><i>→</i><span>새로운 한 사람</span><i>↺</i></div>
  <p>그리고 이 일은 거창한 시스템이 아니라 언제나 한 사람에게서 시작됩니다.</p>
  <a class="btn red" style="margin-top:18px" href="${PLAY0}" target="_blank" rel="noopener">『${TITLE0}』 무료로 읽기</a>
  <a class="btn line" href="${x.L}vol000/">책 소개와 목차</a>
</div></section>` },
    ] },
    { id: 'about', q: '소개', qt: '송정헌 목사 · 페이스빌더 출판사', leaves: [
      { slug: 'author', ch: '저자', t: '송정헌 목사', one: '신앙 고백, 경력과 학력, 출판사의 세 가지 비전', html: (x) => `<section class="blk" id="about"><div class="wrap">
  <div class="eyebrow">ABOUT</div>
  <h3 class="t">송정헌 목사</h3>
  <p class="lead">대한예수교장로회(합동) 교단 소속 목사이자, 문서 선교 기관인 페이스빌더 출판사(Faith Builder Press) 대표입니다. 성도들이 미리 읽고 깊이 묵상한 뒤 함께 토론할 수 있도록, 풍부하고 정밀하게 구성된 ‘완성형 읽기 자료 교재’를 집필하는 일, 그리고 한국 교회와 선교지 현지인 교회가 스스로 양육 시스템을 세우도록 돕는 일을 남은 인생의 사명으로 삼고 있습니다. 지금까지 ${x.TOTAL.books}권의 교재와 그 교재들을 안내하는 『${TITLE0}』를 구글 플레이 북스에서 전자책으로 펴냈고, 같은 책들을 영어·일본어·중국어(번체·간체)·아랍어·페르시아어·스페인어·베트남어·러시아어로도 펴냈습니다.</p>
  <div class="grid g2" style="margin-top:26px">
    <div class="card creed">
      <h4 style="margin-top:0">교리적으로</h4><p>개혁주의가 성경의 진리를 가장 잘 표현하는 교리라고 믿습니다. 그에 따라 웨스트민스터 신앙고백과 대·소요리문답을 교리적 표준문서로 존중합니다.</p>
      <h4>목회적으로</h4><p>교회는 세상에서 부름받은 하나님의 백성이자 세상으로 보냄받은 그리스도의 증인이라고 믿습니다. 그에 따라 하나님의 백성을 그리스도의 제자로 훈련하여 세상 속의 증인으로 세우는 양육을 목회의 중심에 둡니다.</p>
      <h4>설교자로서</h4><p>성경이 성도를 교훈하고 책망하며 바르게 교정함으로 하나님이 원하시는 의의 기준에 따라 살도록 만든다고 믿습니다. 그에 따라 성경 안에 담긴 하나님의 뜻을 순전하게 풀어 전하는 설교를 하고 있습니다.</p>
    </div>
    <div class="card">
      <h4>경력</h4>
      <ul class="tl">
        <li>현 페이스빌더 출판사 대표 · 청목원(목회자 재교육 기관) 강사 <span class="y">현재</span></li>
        <li>전주북문교회 담임목사 <span class="y">2016–2024</span></li>
        <li>밴쿠버 그레이스한인교회 선임부목사 (영성·양육) <span class="y">2010–2016</span></li>
        <li>태안사랑의교회 개척 <span class="y">2005–2010</span></li>
        <li>국제제자훈련원 컨설팅 담당 목사 · CAL 세미나 강사 <span class="y">2002–2005</span></li>
        <li>사랑의교회 사랑부 담당 목사 <span class="y">1999–2001</span></li>
      </ul>
      <h4 style="margin-top:22px">학력</h4>
      <ul class="tl">
        <li>총신대학교 신학대학원 (M.Div.) <span class="y">1996</span></li>
        <li>서울대학교 대학원 사회복지학과 수료 <span class="y">1993</span></li>
        <li>서울대학교 사회복지학과 졸업 <span class="y">1991</span></li>
      </ul>
      <p class="small" style="margin-top:12px"><a href="https://b2bministry.org" target="_blank" rel="noopener">청목원 홈페이지 →</a></p>
    </div>
  </div>
  <div class="card" id="publisher" style="margin-top:18px;scroll-margin-top:80px">
    <div class="k">FAITH BUILDER PRESS</div><h4>페이스빌더 출판사의 세 가지 비전</h4>
    <div class="grid g3" style="margin-top:10px">
      <div><b>Faith Builder</b><p>성도 개인이 스스로 말씀을 묵상하고 연구하여 흔들리지 않는 믿음의 집을 세우도록 돕습니다.</p></div>
      <div><b>Pace Builder</b><p>교역자와 평신도 리더가 체계적으로 성도를 양육하도록 검증된 ‘완성형 교재’로 동역합니다.</p></div>
      <div><b>Kingdom Builder</b><p>교재를 세계 각국의 언어로 번역해 선교지의 현지인 리더 양육을 돕습니다. 지금 영어·일본어·중국어(번체·간체)·아랍어·페르시아어·스페인어·베트남어·러시아어판이 나와 있습니다.</p></div>
    </div>
  </div>
</div></section>` },
      { slug: 'consulting', ch: '양육 컨설팅', t: '양육 컨설팅', one: '한국 교회와 선교지 교회가 스스로 성도를 세우도록 곁에서 돕습니다', html: (x) => `<section class="blk" id="consulting"><div class="wrap">
  <div class="eyebrow">양육 컨설팅</div>
  <h3 class="t">한국 교회와 선교지 교회가 스스로 성도를 세우도록</h3>
  <p class="lead">교재가 있어도 "우리 교회에서는 어떻게 하지?"라는 질문 앞에서 멈추는 경우가 많습니다. 양육 컨설팅은 바로 그 질문에 답하는 일입니다. 교회의 형편을 함께 살피고, 그 교회가 실제로 돌릴 수 있는 최소한의 양육 시스템을 세우며, 그 시스템을 감당할 첫 일꾼들을 세우기까지 곁에서 돕습니다.</p>

  <div class="grid g2" style="margin-top:24px">
    <div class="card"><div class="k">누구를 위한 컨설팅인가 ①</div><h4>개척교회·중소형교회 담임목사</h4><p>한국 교회의 대부분은 담임목사 한 사람이 설교와 심방과 행정을 거의 다 감당하는 교회입니다. 이런 교회에 부족한 것은 자료보다 시간과 사람입니다. 그래서 무엇을 빼고 무엇을 남길지 함께 정리하고, 이미 있는 모임 위에 양육을 얹는 길을 찾습니다.</p></div>
    <div class="card"><div class="k">누구를 위한 컨설팅인가 ②</div><h4>교회를 세우는 선교사</h4><p>선교사는 복음만 전하는 사람이 아니라, 결국 교회를 세우고 목회하는 사람입니다. 복음을 전한 뒤에 "이제 이들을 어떻게 세울 것인가"에서 막히는 경우가 많습니다. 페이스빌더 교재는 영어·일본어·중국어·아랍어·페르시아어·스페인어·베트남어·러시아어로도 나와 있으므로, 현지 지도자에게 현지어 교재를 건네며 양육을 시작하도록 돕습니다.</p></div>
  </div>

  <h4 style="font-size:21px;color:var(--navy);margin-top:40px">무엇을 돕는가</h4>
  <ol class="steps">
    <li><b>진단</b> — 교회의 규모, 지금 있는 모임과 프로그램, 일꾼의 형편을 함께 살핍니다.</li>
    <li><b>설계</b> — 그 교회에 맞는 최소한의 양육 시스템을 그립니다. 무엇을 내려놓을지, 설교 나눔 소그룹 위에 양육을 어떻게 세울지, 로드맵의 어느 과정에서 시작할지를 정합니다.</li>
    <li><b>세움</b> — 시스템을 감당할 첫 양육 인도자 두세 사람을 함께 세웁니다. 다시 말해, 목회자 혼자 끌고 가는 양육이 아니라 성도가 성도를 세우는 양육으로 옮겨 가도록 돕습니다.</li>
    <li><b>점검</b> — 정해진 간격으로 진행을 함께 돌아보고, 다음 단계를 정합니다.</li>
  </ol>

  <h4 style="font-size:21px;color:var(--navy);margin-top:40px">이런 방식으로 도울 수 있습니다</h4>
  <p style="margin-top:8px">아래 방식을 한꺼번에 진행하는 것이 아닙니다. 교회와 선교지의 형편을 듣고, 그에 맞는 방식을 함께 골라 시작합니다.</p>
  <div class="grid g2" style="margin-top:14px">
    <div class="card"><div class="k">하나</div><h4>목회자 양육</h4><p>일대일 제자훈련, 제자훈련, 페이스빌더 교재로 목회자를 직접 양육합니다. 목회자가 먼저 양육을 받아 보아야 성도를 양육할 수 있기 때문입니다.</p></div>
    <div class="card"><div class="k">둘</div><h4>목회자 대상 세미나</h4><p>왜 양육해야 하는지, 무엇을 어떤 순서로 가르칠지, 교회에서 어떻게 시작할지를 나눕니다. 『${TITLE0}』의 내용을 바탕으로 합니다.</p></div>
    <div class="card"><div class="k">셋</div><h4>평신도 대상 양육 동기부여 집회</h4><p>성도들이 왜 양육을 받아야 하는지, 양육을 통해 어떤 사람으로 자라 가는지를 말씀으로 나누어, 양육에 대한 마음을 열고 첫걸음을 내딛도록 돕습니다.</p></div>
    <div class="card"><div class="k">넷</div><h4>동행 컨설팅</h4><p>한 교회와 3–6개월 동안 함께하며 진단과 설계, 첫 인도자 훈련, 점검까지 이어 갑니다.</p></div>
    <div class="card"><div class="k">다섯</div><h4>온라인 컨설팅</h4><p>거리의 제약이 없도록 온라인으로 진행합니다. 해외 선교지나 멀리 있는 교회도 함께할 수 있습니다.</p></div>
  </div>

  <div class="card" style="margin-top:26px">
    <div class="k">비용</div><h4>후원으로 함께하는 컨설팅</h4>
    <p>양육 컨설팅은 비용을 따로 정하지 않고, <b>페이스빌더 사역을 위한 후원금</b>으로 대신합니다. 일시 후원이든 정기 후원이든, 교회와 선교지의 형편에 맞게 정해 주시면 됩니다. 값을 치르고 시작한 배움이 끝까지 이어지고 열매로 맺히듯, 후원으로 함께하는 컨설팅은 서로에게 더 책임 있는 동행이 됩니다. 그리고 그 후원은 다시 교재 집필과 선교지 번역으로 흘러가, 또 다른 교회를 세우는 데 쓰입니다. <a href="${x.L}about/support/">후원 방법 보기 →</a></p>
  </div>

  <div class="card" style="margin-top:18px">
    <div class="k">컨설턴트</div><h4>송정헌 목사</h4>
    <p>사랑의교회 국제제자훈련원에서 교회 컨설팅을 맡았고, CAL 세미나에서 귀납적 성경공부를 가르쳤습니다. 개척교회 담임, 캐나다 이민교회의 양육 담당, 전주북문교회 담임목사로 섬기며 작은 교회와 이민교회와 지역 교회의 양육을 모두 경험했습니다. 지금은 청목원에서 목회자들을 가르치며, 페이스빌더 양육 교재 ${x.TOTAL.books}권을 썼습니다. <a href="${x.L}about/author/">저자 소개 보기 →</a></p>
  </div>

  <div style="margin-top:30px;text-align:center">
    <p class="lead">상담과 문의는 이메일로 받습니다. 교회(또는 선교지)의 형편과 궁금하신 점을 간단히 적어 보내 주세요.</p>
    <a class="btn red" style="margin-top:12px" href="mailto:faithbuilder.kr@gmail.com?subject=${encodeURIComponent('양육 컨설팅 문의')}">faithbuilder.kr@gmail.com</a>
    <a class="btn ghost" href="${x.L}what/roadmap/">양육 로드맵 보기</a>
  </div>
</div></section>` },
      { slug: 'sermons', ch: '설교', t: '설교', one: '유튜브에서 듣는 설교', html: () => `<section class="blk alt" id="sermons"><div class="wrap">
  <div class="eyebrow">SERMONS</div>
  <h3 class="t">설교</h3>
  <div class="ser">
    <a href="https://www.youtube.com/watch?v=NX4t3tH9iuo" target="_blank" rel="noopener"><small>마태복음 16:16-19</small><b>마태복음에서 팔복을 해석하다</b></a>
    <a href="https://www.youtube.com/watch?v=fviRtssOEtY" target="_blank" rel="noopener"><small>레위기 11:45</small><b>레위기에서 거룩을 배우다</b></a>
    <a href="https://www.youtube.com/watch?v=9CMIhR2zsW8" target="_blank" rel="noopener"><small>창세기 22:2 · 에베소서 6:4 · 마태복음 7:11</small><b>부모가 되어가는 중입니다</b></a>
  </div>
  <a class="btn navy" style="margin-top:22px" href="https://youtube.com/@pastor.song-f3h" target="_blank" rel="noopener">유튜브에서 설교 더 보기</a>
</div></section>` },
      { slug: 'support', ch: '후원', t: '문서 선교에 함께해 주세요', one: '일시 후원, 연간 정기 후원, 해외 후원', html: (x) => `<section class="blk" id="support"><div class="wrap">
  <div class="eyebrow">SUPPORT</div>
  <h3 class="t">문서 선교에 함께해 주세요</h3>
  <p class="lead">바른 신학에 기초한 신앙 서적이 널리 보급되도록, 문서 선교 사역에 함께해 주실 분들의 후원을 받습니다. 후원금은 집필·연구와 전자책 제작, 그리고 <b>선교지 언어 번역과 보급</b>, 앞으로의 종이책 발간에 투명하게 사용됩니다. 형편에 맞는 방법으로 함께해 주십시오.</p>

  <div class="grid g3" style="margin-top:24px">
    <div class="card" id="once"><div class="k">한 번 · 원하실 때</div><h4>일시 후원</h4>
      <p>정해진 금액이나 약정 없이, 마음이 움직이실 때 원하시는 만큼 후원하실 수 있습니다.</p>
      <p style="margin-top:10px">국내 후원 계좌로 보내시고, 메모란에 <b>성함+후원</b>을 적어 주십시오.<br>(예: 홍길동후원)</p></div>
    <div class="card" id="members"><div class="k">한 해 단위 · 후원회원</div><h4>연간 정기 후원</h4>
      <p>한 해 동안 페이스빌더 사역과 함께하는 <b>후원회원</b>이 되어 주십시오. 개인과 교회 모두 가능합니다.</p>
      <p style="margin-top:10px">연 12만 원(한 달 1만 원 꼴)부터 형편에 맞게 정하시고, 한 번에 또는 매달 나누어 보내 주시면 됩니다. 메모란에는 <b>성함+회원</b>을 적어 주십시오.</p>
      <p style="margin-top:10px">회원께는 새 교재 소식과 기도 제목, 한 해 한 번 사역 보고를 보내 드립니다. 가입하신 뒤 성함(교회명)과 연락처를 <a href="mailto:faithbuilder.kr@gmail.com?subject=${encodeURIComponent('페이스빌더 연간 정기 후원 가입')}">이메일</a>로 알려 주십시오.</p></div>
    <div class="card" id="account" style="border:2px solid var(--gold)"><div class="k">국내 후원 계좌</div>
      <h4 style="font-size:20px;margin-top:6px">카카오뱅크<br>3333-32-6957067</h4>
      <p style="font-size:16px">예금주: 송정헌 (페이스빌더 후원 전용)</p>
      <p style="margin-top:10px">메모란<br><b>성함+후원</b> — 일시 후원<br><b>성함+회원</b> — 연간 정기 후원<br><b>성함+출판</b> — 출판 후원</p>
      <button class="btn navy" style="margin-top:14px" onclick="var b=this;navigator.clipboard&&navigator.clipboard.writeText('카카오뱅크 3333-32-6957067 송정헌').then(function(){b.textContent='계좌번호가 복사되었습니다'},function(){})">계좌번호 복사하기</button>
      <div style="margin-top:18px;text-align:center"><img src="/toss-qr.png" alt="토스 송금 QR코드" width="160" height="160" style="display:block;margin:0 auto;border-radius:8px;background:#fff"><p style="margin-top:6px;font-size:14px">토스를 쓰시면 휴대폰 카메라로 찍어<br>바로 송금하실 수 있습니다.</p></div></div>
  </div>

    <div class="card" id="abroad" style="margin-top:18px"><div class="k">해외에서 · PayPal</div><h4>해외 후원</h4>
      <p>해외에 계신 분은 페이팔(PayPal) 계정이나 신용카드로 후원하실 수 있습니다. 금액은 자유롭게 넣으시면 됩니다.</p>
      <a class="btn navy" style="margin-top:12px" href="https://www.paypal.com/ncp/payment/T4XE4A389NQGY" target="_blank" rel="noopener">PayPal로 후원하기</a></div>
  <p class="lead" style="margin-top:22px"><b>관심과 기도, 그리고 일독과 전파를 부탁드립니다. 감사합니다.</b></p>
</div></section>` },
      { slug: 'contact', ch: '연락', t: '교재 구입과 문의', one: '교재 찾는 법, 교회 교재 사용 문의', html: () => `<section class="blk alt" id="contact"><div class="wrap">
  <div class="eyebrow">CONTACT</div>
  <h3 class="t">교재 구입과 문의</h3>
  <div class="grid g2">
    <div class="card"><h4>교재 찾는 법</h4><p>페이스빌더 교재는 전자책으로 출간되어 있습니다.</p>
      <ol style="margin:10px 0 0;padding-left:22px;font-size:16px"><li>Play 스토어 또는 구글 플레이 북스를 엽니다.</li><li>검색창에 <b>송정헌</b>을 입력합니다.</li><li>도서 탭에서 모든 책을 확인합니다.</li></ol>
      <p class="small" style="margin-top:10px">영어판은 <b>JeongHeon Song</b>, 일본어판은 <b>ソン・ジョンホン</b>, 중국어판은 <b>宋政憲</b>(간체 <b>宋政宪</b>), 아랍어판은 <b>جونغ هون سونغ</b>으로 검색하시면 됩니다. 페르시아어판은 <b>جونگ‌هون سونگ</b>, 러시아어판은 <b>Чонхон Сон</b>으로 검색하시면 됩니다. 스페인어판과 베트남어판은 <b>JeongHeon Song</b>과 그 나라 말 책 제목으로 찾으시면 됩니다.</p>
      <a class="btn navy" style="margin-top:14px" href="${PLAY_ALL}" target="_blank" rel="noopener">구글 플레이 북스에서 전체 보기</a>
      <p style="margin-top:16px">한국어판은 <b>교보문고·알라딘·YES24</b>에서도 전자책으로 구입하실 수 있습니다. 각 서점에서 <b>송정헌</b>으로 검색해 보십시오.</p>
      <p style="margin-top:8px">${STORES.map((st) => `<a class="btn line" style="margin:6px 6px 0 0;color:var(--navy);border-color:var(--navy)" href="${st.url('')}" target="_blank" rel="noopener">${st.name}</a>`).join('')}</p></div>
    <div class="card"><h4>교회 교재 사용 · 문의</h4><p>교회에서 교재로 사용하시거나 후원과 출판에 관해 문의하시려면 이메일로 연락해 주십시오.</p>
      <p style="margin-top:12px;font-size:18px"><a href="mailto:faithbuilder.kr@gmail.com"><b>faithbuilder.kr@gmail.com</b></a></p>
      <p style="margin-top:4px;font-size:16px"><a href="mailto:sjhdavid@naver.com">sjhdavid@naver.com</a></p></div>
  </div>
</div></section>` },
    ] },
  ],

  vol0Body: (x) => `
<section class="blk"><div class="wrap">
  <div class="eyebrow">이 책은 이런 책입니다</div>
  <h3 class="t">지도와 함께, 그 길을 걸어야 하는 이유를</h3>
  <p class="lead">페이스빌더 출판사는 새가족 과정에서 고급 과정까지 이르는 교재를 ${x.TOTAL.books}권 펴냈습니다. 그리고 각 책의 끝에 어느 과정에 어떤 책이 있는지를 보여 주는 ‘페이스빌더 양육 로드맵’을 실었습니다. 그러나 로드맵은 지도일 뿐, 왜 이 길로 가야 하는지까지 설명해 주지는 못합니다. 교회가 성도를 세우려면 지도와 함께 그 길을 걸어야 하는 이유도 알아야 합니다. 『${TITLE0}』는 바로 그 이유를 설명하기 위해 쓴 안내서입니다.</p>
  <div class="areas">
    <div class="area e"><b>그리스도와의 만남</b><small>새가족 과정</small></div>
    <div class="area g"><b>그리스도 안에서의 성장</b><small>기초 과정 · 중급 과정</small></div>
    <div class="area r"><b>제자를 삼는 재생산</b><small>고급 과정</small></div>
  </div>
  <p class="lead" style="margin-top:20px">양육은 사람을 바꾸는 기술이 아닙니다. 성령께서 한 사람을 그리스도의 형상으로 빚어 가시는 길에 교회가 말씀과 삶으로 함께하는 일입니다.</p>
</div></section>
<section class="blk alt"><div class="wrap">
  <div class="eyebrow">이 책의 구성</div>
  <h3 class="t">왜, 무엇을, 어떻게</h3>
  <div class="grid g3" style="margin-top:14px">
    <a class="card" style="text-decoration:none" href="${x.L}why/"><div class="k">제1부 · 1–6장</div><h4>교회는 왜 양육해야 하는가</h4><p>세상에서 부름받은 하나님의 백성이자 세상으로 보냄받은 그리스도의 증인이라는 교회론, 그리고 성도 한 사람을 향한 하나님의 마음에서 그 이유를 찾습니다.</p></a>
    <a class="card" style="text-decoration:none" href="${x.L}what/"><div class="k">제2부 · 7–14장</div><h4>무엇을, 어떤 순서로 양육할 것인가</h4><p>양육이 무엇인지 다시 정의하고, 성장 청사진을 그린 뒤, 만남·성장·재생산의 세 영역을 따라 짠 네 과정을 차례로 설명합니다.</p></a>
    <a class="card" style="text-decoration:none" href="${x.L}how/"><div class="k">제3부 · 15–18장</div><h4>로드맵을 교회에 어떻게 적용할 것인가</h4><p>최소한의 양육 시스템과, 그것을 움직이는 사역리더·양육리더·소그룹리더를 세우는 길을 동료 목회자들에게 제안합니다.</p></a>
  </div>
</div></section>`,
  vol0Who: (x) => `
<section class="blk"><div class="wrap">
  <div class="eyebrow">이 책을 권합니다</div>
  <h3 class="t">누구를 위한 책인가</h3>
  <div class="grid g3" style="margin-top:14px">
    <div class="card"><h4>담임목사와 교역자</h4><p>교회론에서 출발해 양육이 왜 교회의 본질인지 정리하고, 교회 규모와 형편에 맞는 최소한의 양육 시스템을 세우는 데 도움을 받으실 수 있습니다.</p></div>
    <div class="card"><h4>평신도 지도자</h4><p>사역리더(부장), 양육리더(양육자), 소그룹리더(소그룹 인도자)가 각각 어떤 과정을 밟으며 준비되는지, 그리고 양육 모임을 어떻게 이끌지 안내합니다.</p></div>
    <div class="card"><h4>페이스빌더 교재로 공부하는 성도</h4><p>내가 지금 어디에 서 있고, 다음에 무엇을 공부하면 되는지 알게 되어 공부의 목적이 분명해집니다. 부록에 79권 각 책의 목차를 모두 실었습니다.</p></div>
  </div>
  <div style="margin-top:30px;text-align:center">
    <a class="btn red" href="${PLAY0}" target="_blank" rel="noopener">구글 플레이 북스에서 무료로 읽기</a>
    <a class="btn ghost" href="${x.L}what/roadmap/">79권 로드맵 보기</a>
  </div>
</div></section>`,
};
