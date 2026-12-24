import { readFileSync } from 'node:fs';
// 繁體中文頁面。書名與目錄在 site-data/zh-hant.json(取自繁體中文版 VOL.000 附錄)。
// 簡體中文頁面(zh-hans.mjs)由本檔自動轉換而成。
const TITLE0 = 'Faith Builder栽培系統簡介';
const SUB0 = '為什麼栽培、栽培什麼、怎樣栽培';
const AUTHOR = '宋政憲';
const play = (t) => 'https://play.google.com/store/search?q=' + encodeURIComponent(t + ' ' + AUTHOR) + '&c=books';
const PLAY_ALL = 'https://play.google.com/store/search?q=' + encodeURIComponent(AUTHOR + ' Faith Builder') + '&c=books';
// 구글 플레이 책·시리즈 주소(id)는 site-data/play.json 에 있습니다.
const PLAYD = JSON.parse(readFileSync(new URL('../site-data/play.json', import.meta.url), 'utf8'))['zh-hant'];
const PLAY0 = 'https://play.google.com/store/books/details?id=' + PLAYD.books['000'];

export default {
  code: 'zh-hant', prefix: 'zh-hant/', htmlLang: 'zh-Hant', locale: 'zh_TW', label: '繁體中文', short: '繁',
  siteName: '宋政憲牧師 · Faith Builder出版社',
  fonts: 'https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Serif+TC:wght@600;700&display=swap',
  sans: "'Noto Sans TC',system-ui,sans-serif", serif: "'Noto Serif TC',serif",
  css: `body{word-break:normal;line-break:strict;overflow-wrap:anywhere}.qs a{grid-template-columns:128px 1fr 24px}.qs b{font-size:25px}@media (max-width:860px){.qs a{grid-template-columns:96px 1fr 18px}.qs b{font-size:19px}}`,
  og: 'og-zh-hant.jpg', cover: 'covers/zh-hant-vol000.jpg', coverH: 1024,
  title0: TITLE0, title0Html: 'Faith Builder<br>栽培系統簡介', sub0: SUB0, play0: PLAY0, play,
  bookRef: (v, t) => `VOL.${v}《${t}》`,
  bookTitle: (t) => `《${t}》`,
  countBooks: (n) => `${n}本`,
  courseMeta: (s, b) => `${s}個系列 · ${b}本 · 點各本書的「目錄」，就能看到各章的題目`,
  courseBookNote: (id, x) => `這個課程在整個路線圖中的位置，《${TITLE0}》第${({ newcomer: '10', basic: '11–12', intermediate: '13', advanced: '14' })[id]}章有詳細說明。<a href="${x.L}vol000/" style="color:var(--gold-l)">看本書介紹 →</a>`,
  ui: {
    consultBtn: '以栽培諮詢服事教會', consultSub: '在旁陪伴小教會和宣教工場的教會，使他們能自己建立信徒',
    whoName: '宋政憲牧師', whoPub: 'Faith Builder出版社',
    brand: '宋政憲牧師', brandShort: '宋牧師', navBook: '本書介紹', navAbout: '介紹', navSupport: '支持', home: '首頁', firstScreen: '回到首頁',
    next: '下一頁', prev: '上一頁', toList: '回到列表', who: '宋政憲牧師 · Faith Builder出版社', free: '免費',
    kicker: 'VOL.000 · 給牧師和領袖的指南', readFree: '在Google Play圖書免費閱讀', bookIntro: '本書介紹與目錄', aboutLink: '作者介紹',
    courseGo: '看課程與目錄', roadmap: 'Faith Builder門徒栽培路線圖', roadmapAll: '看整個路線圖',
    seriesAll: '看整個系列', tocShow: '目錄', buy: 'Google Play圖書', vol0Kicker: 'VOL.000 · 本書介紹',
    byline: `${AUTHOR} 著 · Faith Builder出版社<br>附錄：全部79本書的目錄`, browseFirst: '先瀏覽這個網站',
    tocTitle: '目錄', tocHint: '點各章可看小標題', appendixN: '附錄', appendixT: '全部79本書的目錄',
    stage: '第',
  },
  booksUi: {
    nav: '書籍', title: 'Faith Builder書籍', all: '全部書籍',
    sub: (T) => `${T.books}本書，按課程排列`,
    lead: (T) => `從新朋友課程到高級課程，Faith Builder的${T.books}本書都按課程排列在這裡。選一個課程，就能看到其中的系列、書籍和每本書的目錄。`,
    note: (x) => `每個課程為什麼排在那個位置，請看<a href="${x.L}what/roadmap/">門徒栽培路線圖</a>。`,
    introBtn: '瀏覽Faith Builder書籍', introSub: (T) => `從新朋友到高級，共${T.books}本`,
    where: (x, id, name) => `看這些書在路線圖中的位置 → <a href="${x.L}roadmap/${id}/" style="color:var(--gold-l)">${name}</a>`,
    groups: { newcomer: '新朋友課程', basic: '基礎栽培課程', doctrine: '中級課程 · 教義', passages: '中級課程 · 核心經文', inner: '中級課程 · 內在生命', advanced: '高級課程 · 領袖訓練' },
  },
  meta: {
    indexTitle: `《${TITLE0}》| 宋政憲牧師 · Faith Builder出版社`,
    indexDesc: (T) => `《${TITLE0}》——${SUB0}。Faith Builder ${T.books}本書背後的門徒栽培路線圖與成長藍圖。在Google Play圖書免費閱讀。`,
    vol0Title: `《${TITLE0}》——${SUB0} | Faith Builder出版社`,
    vol0Desc: `VOL.000《${TITLE0}》——${SUB0}：給牧師和領袖的指南。${AUTHOR} 著。在Google Play圖書免費閱讀。附錄收錄全部79本書的目錄。`,
  },
  footer: () => `
  <div><b style="color:#fff">Faith Builder出版社</b> · 負責人：${AUTHOR} 牧師</div>
  <div>聯絡 <a href="mailto:faithbuilder.kr@gmail.com">faithbuilder.kr@gmail.com</a></div>
  <div>所有書籍都以電子書形式在<a href="${PLAY_ALL}" target="_blank" rel="noopener">Google Play圖書</a>發行。本系列也有韓文、英文、日文、簡體中文、阿拉伯文和西班牙文版。</div>`,

  course: {
    newcomer: { name: '新朋友課程', area: '與基督相遇', short: '站在福音面前、遇見耶穌、在教會中安頓下來。',
      lead: '這個課程幫助人站在福音面前、遇見耶穌，並在教會的生活中安頓下來。',
      note: '初信的人兩本都要學習；從別的教會轉來的信徒則學習《立足於福音》。即使修完了這個課程，新朋友系列和基礎栽培系列在迎接新朋友或栽培別人時，也是值得再次翻開的好書。' },
    basic: { name: '基礎栽培課程', area: '在基督裡成長 ①', short: '作為與基督聯合的人扎下根基。',
      lead: '這個課程幫助信徒作為與基督聯合的人扎下根基。第一部教導與基督聯合之人的身分，以及與基督同行、長成基督形像的生活。第二部教導教會世世代代傳下來的信仰遺產：使徒信經、聖禮、十誡和主禱文。換句話說，藉著學習我們信什麼、藉著什麼恩典的管道成長、怎樣生活、怎樣禱告，使第一部所學的聯合、同行和形像更加深入。',
      partNames: ['第一部 · 基礎栽培', '第二部 · 信仰的傳承'],
      partIntros: ['三本書畫出成長的整體圖畫：與基督聯合、與基督同行、長成基督的形像。由一位查經帶領者和一到三位組員一起，一課一課地學習。',
        '使徒信經、聖禮、十誡和主禱文，不屬於某一個宗派或某一個時代，而是教會世世代代一同持守的信仰基礎。改教家路德和加爾文也把這四樣放在他們教理問答的中心。可是我們當中許多人雖然在敬拜中背誦、實行它們，卻從來沒有學過它們的意義。所以在第二部中，我們重新學習我們已經領受的遺產。'] },
    intermediate: { name: '中級課程', area: '在基督裡成長 ②', short: '有系統地學習整本聖經的信息和教義。',
      lead: '這個課程有系統地教導整本聖經的信息和教義。在基礎栽培課程中遇見的真理，要在整本聖經的脈絡和教義的體系中被更深地理解。第一部「教義」建立讀聖經的架構，第二部「核心經文」深入閱讀聖經的核心段落，第三部「內在生命」把福音應用在我們的心上。',
      partNames: ['第一部 · 教義', '第二部 · 核心經文', '第三部 · 內在生命'],
      partIntros: ['從聖經論到神的國，按次序學習七個系列、二十五本書。原福音系列緊接在認識神系列之後：學了神是誰之後，我們從創世記第三章的第一個福音看見罪是什麼，以及耶穌基督為什麼必須來。',
        '用第一部建立的架構，深入閱讀聖經的核心經文。第一部的最後一個系列——神的國系列，以尋求神的國和神的義的生活作結束。登山寶訓正是耶穌親自論到這種生活的教導，而在它的中心站著「先求他的國和他的義」（馬太福音6:33）。換句話說，我們在第一部以教義學過的神的國，現在要從耶穌親口的講道中重新學習。',
        '用第一部和第二部所學的真理，察看我們自己的內心。打倒歌利亞系列以擁有一切卻不肯回頭的掃羅作結束，面對內心的掃羅系列正是從這位掃羅開始。在這樣被顯露出來的內心底下，有定罪和創傷，所以自由與醫治系列用稱義和與基督聯合的福音直接處理它們。'] },
    advanced: { name: '高級課程', sub: '領袖訓練', area: '繁衍——建立別人的人', short: '受訓練成為建立別人的領袖。',
      lead: '這個課程訓練建立別人的領袖。首先，羅馬書第八章系列清楚說明服事的人是誰、靠什麼能力服事：他們站在「在基督裡的人、隨從聖靈的人、神的兒女」這個身分上。接著，教會系列顯示他們所服事的群體是什麼，歸納式查經系列教導他們自己查考神的話，小組系列教導他們帶領人。',
      note: '高級課程的四個系列，從羅馬書第八章系列到小組系列，按次序學習。' },
  },

  bp: {
    aria: 'Faith Builder成長藍圖', short: '成長藍圖',
    note: '左邊：每個階段所形成的身分 · 右邊：藉著聯合所領受的身分 · 點任何一格都可以閱讀說明',
    panelK: '第8章 · Faith Builder成長藍圖', panelT: '藉著栽培被建立的人',
    panelD: '如果門徒栽培路線圖是教會帶領信徒所走之路的地圖，那麼成長藍圖就是一張設計圖，顯示在走這條路的人裡面發生什麼事，以及藉著他們發生什麼事。請一格一格地點選圖中的方格。',
    refLabel: '經文 · ', booksLabel: '書籍 · ',
    nodes: {
      grace: { k: '根基', t: '恩典', sub: '神先呼召我們，並帶領我們到底', d: '一切的根基是恩典。不是我們先尋求神，而是神先呼召我們，並且帶領我們直到最後。所以恩典被放在藍圖的最上面。它下面的每一個階段，都建立在恩典之上。' },
      faith: { k: '管道', t: '信心', sub: '藉著聖靈與基督聯合 · 彼此內住', d: '信心是我們領受這恩典的管道。信心不是救恩的原因，而是它的管道。並且信心既是把基督接進我裡面，也是我進入基督裡面。這稱為彼此內住。換句話說，藉著信心所發生之事的本質，就是藉著聖靈與基督聯合。', ref: '弗2:8', books: ['003'] },
      union: { k: '第一', t: '與基督聯合', sub: '稱義 · 成聖的開始 · 歸屬的主權', d: '就像枝子連在葡萄樹上，我們在基督裡，基督也在我們裡面。因為基督的死和復活成了我的死和復活，我們被稱為義（稱義）。可是稱義不是終點，而是成聖的開始。與基督聯合的人也被遷到祂的主權之下。我們可以稱之為歸屬的主權。', ref: '約15:5 · 西1:13', books: ['003'] },
      walk: { k: '第二', t: '與基督同行', sub: '成聖的根 · 在祂統治下生活的主權', d: '因為住在我裡面的聖靈就是聯合本身，所以與基督同行從聯合的那一刻就開始了。與基督同行，是基督每天藉著聖靈統治我、而我承認祂是我生命之主的生活。這可以稱為在祂統治下生活的主權，而這個承認就是成聖的根。所以我們藉著靈修、團契和傳福音，與神、與弟兄姊妹、與鄰舍建立親密的關係。', books: ['004'] },
      image: { k: '第三', t: '基督的形像', sub: '成聖的果子 · 像基督那樣生活', d: '被自己所接待為主的那一位統治的人，會長得像祂：認識神、勝過試探、順服、服事。這就是成聖的果子。可是我們的身分已經藉著聯合被賜下了，果子是一生在這身分之上長出來的。換句話說，聯合是身分的問題，基督的形像是成熟度的問題。', ref: '林後3:18', books: ['005'] },
      real: { k: '使命 ①', t: '實現神的國', sub: '在我所屬之處，用生活', d: '神的旨意行在我所屬的教會、家庭、職場、學校和社會中。這樣，世界就看見神的國是怎樣的國。實現主要藉著我們的生活發生，而神的國被實現的生活，會為神國的擴展打開門。', ref: '太6:10 · 太5:16' },
      expand: { k: '使命 ②', t: '擴展神的國', sub: '向鄰舍，用生活和所傳的福音', d: '邀請仍在神國之外的鄰舍進入神的國，使他們成為神百姓的新成員。如果實現是朝向我所屬的地方，擴展就是朝向仍在神國之外的人。並且擴展是藉著我們的生活和福音的話語發生的。', ref: '太28:19' },
      end: { k: '目的地', t: '邁向神國的完成', sub: '達到基督長成的身量', d: '這整個旅程朝向一個目的地：我們滿有基督長成之身量的那一天，也就是神的國完成的那一天。直到那一天，我們都不是已經完成的人，而是仍在被建造的人。並且每當我們在使命的現場重新面對自己的限度和罪性時，就再回到基督的統治之下。', ref: '弗4:13' },
      xn: { k: '身分', t: '基督徒', sub: '屬於基督的人', d: '與基督聯合的人是基督徒。正如這個名稱所說，基督徒是屬於基督的人。換句話說，基督徒是從世界被呼召出來歸屬基督的神的百姓——是教會第一個面貌的成員。', ref: '彼前2:9' },
      dis: { k: '身分', t: '基督的門徒', sub: '跟隨、學習、並且長得像祂的人', d: '與基督同行並長得像祂的人，是基督的門徒。門徒是跟隨老師、向他學習、最後長得像他的人。基督徒的身分是一次而永遠地被賜下的，可是門徒和見證人是一生成長的。', ref: '太28:20' },
      wit: { k: '身分', t: '基督的見證人', sub: '被差遣的人', d: '執行使命的人是基督的見證人：用生活顯明神的國，並用生活和話語邀請鄰舍進入神國的人。並且要成為見證人，必須先作為門徒成長，因為一個沒有長得像基督的人，既不能顯明基督，也不能傳揚基督。', ref: '徒1:8' },
      nw: { k: '藉著聯合所領受的身分', t: '新的身分', sub: '神的兒女 · 聖靈的殿 · 基督身體的肢體', d: '因為與神的兒子聯合，我們成為神的兒女；因為聖靈住在我們裡面，我們成為聖靈的殿；因為與基督的身體連結，我們成為祂身體的肢體。這三樣都是聯合的不同面貌。這身分是一次而永遠地被賜下的，不因我們的處境而動搖。', ref: '加4:6 · 林前6:19 · 林前12:27' },
    },
  },

  parts: [
    { id: 'why', q: '為什麼', qt: '教會為什麼必須使人作門徒？', head: () => `<div class="parthead" id="why"><div class="wrap">
  <div class="q">為什麼</div>
  <h2>教會為什麼必須使人作門徒？</h2>
  <p>栽培不是教會可做可不做的項目，而是教會要成為教會就必須做的事。這本書從兩個地方找到原因：神對教會的心意，以及神對每一位信徒的心意。</p>
  <span class="ch">第一部 · 第1–6章</span>
</div></div>`, leaves: [
      { slug: 'church', ch: '第1–4章', t: '教會的三個面貌', one: '被呼召的百姓、被差遣的見證人、栽培門徒的群體', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">第1–4章 · 神對教會的心意</div>
  <h3 class="t">教會的三個面貌</h3>
  <p class="lead">栽培的理由不能在教會的項目中尋找，而必須在教會論中尋找，因為教會是什麼，決定教會必須做什麼。而教會有三個面貌。</p>
  <div class="grid g3" style="margin-top:24px">
    <div class="card face"><div class="k">教會的特權 · 第1章</div><h4>從世界被呼召出來的<br>神的百姓</h4><p>教會從呼召開始。神把我們從世界中呼召出來，使我們成為祂的百姓。</p></div>
    <div class="card face f2"><div class="k">教會的使命 · 第2–3章</div><h4>被差遣進入世界的<br>基督的見證人</h4><p>可是神又把祂所呼召的百姓差回世界。見證人用話語傳揚基督，也用生活顯明基督。</p></div>
    <div class="card face f3"><div class="k">教會的工作 · 第4章</div><h4>把神的百姓栽培成<br>基督門徒的群體</h4><p>要成為見證人，人必須受訓練成為門徒，並且歸在聖靈的統治之下。所以教會把信徒栽培成門徒。</p></div>
  </div>
  <div class="bridge">換句話說，被呼召的百姓要成為被差遣的見證人，中間必須有連接兩者的訓練。當我們正確地理解教會論時，栽培就不再是教會的選項，而是教會的本質。</div>
</div></section>` },
      { slug: 'believer', ch: '第5章', t: '神對每一位信徒的心意', one: '不停留在嬰孩階段，而要成長', html: () => `<section class="blk alt"><div class="wrap">
  <div class="eyebrow">第5章 · 神對每一位信徒的心意</div>
  <h3 class="t">不停留在嬰孩階段，而要成長</h3>
  <p class="lead">可是栽培的根據不只在教會論中。神不只對整個教會有心意，對組成教會的每一位信徒也有心意。就像新生的嬰孩必須吃奶長大，藉著信心重生不是基督徒生活的終點，而是它的開始（彼得前書2:2）。</p>
  <ol class="steps">
    <li>信徒藉著<b>吃神的話、受聖靈帶領</b>而成長。</li>
    <li>這樣成長的信徒<b>與基督同行，並且長得像基督。</b></li>
    <li>長得像基督的信徒<b>在世上成為祂的門徒和見證人。</b></li>
  </ol>
  <div class="bridge">可是今天有許多基督徒生下來了，卻從來沒有長大。信徒如果不成長，教會就不能向世界顯明基督。換句話說，要每一位信徒成長的神的心意，和把教會差到世界去的神的心意，到最後是同一個心意。</div>
</div></section>` },
      { slug: 'training', ch: '第6章', t: '我們要怎樣訓練？', one: '超越講道的限度：小組和閱讀式的書', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">第6章 · 我們要怎樣訓練？</div>
  <h3 class="t">從講台到小組，從小組到生活</h3>
  <p class="lead">訓練不是在項目中，而是在整個生活中發生，而訓練我們的那一位是聖靈。所以講道很重要。可是單靠講道，很難處理每一個人的生活。要超越這個限度，需要三樣東西。</p>
  <div class="grid g3" style="margin-top:22px">
    <div class="card"><div class="k">少數人</div><h4>一起被栽培</h4><p>只有當少數人聚在一起分享神的話，那話語才會在每個人的生活中扎根。</p></div>
    <div class="card"><div class="k">閱讀式的書</div><h4>先讀，再討論</h4><p>組員事先閱讀並研究書的內容，帶領者只要用討論問題引導談話。一般的平信徒領袖也能帶得好。</p></div>
    <div class="card"><div class="k">教會的行事曆</div><h4>栽培的時間</h4><p>只圍繞公開敬拜安排的日程，沒有栽培的時間。如果栽培是本質，教會的行事曆就必須改變，為它騰出空間。</p></div>
  </div>
  <div class="bridge">所以教會必須有<b>一個最基本的栽培系統</b>，使訓練在生活中發生。那麼，我們應當教導什麼，按什麼次序教導？</div>
</div></section>` },
    ] },
    { id: 'what', q: '栽培什麼', qt: '我們應當教導什麼，按什麼次序教導？', head: () => `<div class="parthead" id="what"><div class="wrap">
  <div class="q">栽培什麼</div>
  <h2>我們應當教導什麼，按什麼次序教導？</h2>
  <p>耶穌說：「凡我所吩咐你們的，都教訓他們遵守」（馬太福音28:20）。在這「凡」之中至少有三個領域，而這三個領域成了成長藍圖和門徒栽培路線圖。</p>
  <span class="ch">第二部 · 第7–14章</span>
</div></div>`, leaves: [
      { slug: 'nurture', ch: '第7章', t: '栽培是什麼？', one: '祂所吩咐之一切中的三個領域：相遇、成長、繁衍', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">第7章 · 栽培是什麼？</div>
  <h3 class="t">祂所吩咐之一切中的三個領域</h3>
  <p class="lead">耶穌與祂的門徒一起所做的，就是栽培，而它的內容是耶穌所吩咐的一切。它不停留在成為門徒，而是一直延伸到使人作門徒。</p>
  <div class="areas">
    <div class="area e"><b>與基督相遇</b><span>相遇</span><small>新朋友課程</small></div>
    <div class="area g"><b>在基督裡成長</b><span>成長</span><small>基礎栽培 · 中級</small></div>
    <div class="area r"><b>使人作門徒</b><span>繁衍</span><small>高級課程</small></div>
  </div>
</div></section>` },
      { slug: 'blueprint', ch: '第8章', t: '成長藍圖', one: '藉著栽培被建立的人——可以點選的圖', html: (x) => `<section class="blk alt" id="blueprint"><div class="wrap">
  <div class="eyebrow">第8章 · Faith Builder成長藍圖</div>
  <h3 class="t">藉著栽培被建立的人</h3>
  <p class="lead">栽培的目標可以用三句話總結：與基督聯合、與基督同行、基督的形像。可是這樣成長的人會成為怎樣的人，又為什麼而活？成長藍圖把答案畫在一張圖裡，疊在第一部的教會論之上。</p>
  ${x.blueprint()}
  <div class="bridge">換句話說，成長藍圖就是教會的三個面貌在一位信徒裡面被實現的圖畫。基督徒是神所呼召的百姓之一，門徒和見證人則是教會所訓練、所差派的人。那麼，教會要藉著什麼路徑建立這樣的人？那條路就是門徒栽培路線圖。</div>
</div></section>` },
      { slug: 'roadmap', ch: '第9–14章', t: '門徒栽培路線圖', one: '四個課程 · 21個系列 · 79本書，附每本書的目錄', html: (x) => `<section class="blk" id="roadmap"><div class="wrap">
  <div class="eyebrow">第9–14章 · Faith Builder門徒栽培路線圖</div>
  <h3 class="t">三個領域、四個課程 · ${x.TOTAL.series}個系列 · ${x.TOTAL.books}本書</h3>
  <p class="lead">相遇、成長、繁衍這三個領域，成了路線圖的四個課程，因為第二個領域「在基督裡成長」分成基礎栽培課程和中級課程。基礎栽培課程先顯示成長的整體圖畫，中級課程則更深、更細地學習那幅圖畫。</p>
  <div class="grid g2" style="margin-top:24px">${x.courseCards()}</div>
  <p class="small" style="margin-top:16px">在路線圖上越往前走，重心就越從知識移向生活，從我移向別人。在每個課程頁面，點書的「目錄」就能看到各章的題目。韓文、英文、日文、中文、阿拉伯文和西班牙文版都使用相同的VOL編號。</p>

  <h4 id="where" style="font-size:21px;color:var(--navy);margin-top:40px;scroll-margin-top:80px">我現在站在哪裡？</h4>
  <div class="where">
    <a href="${x.L}roadmap/newcomer/"><b>我剛來到教會</b><span>新朋友課程 · 從《站在福音面前》開始</span></a>
    <a href="${x.L}roadmap/newcomer/#v002"><b>我從別的教會轉來</b><span>新朋友課程 · 《立足於福音》</span></a>
    <a href="${x.L}roadmap/basic/"><b>我修完了新朋友課程</b><span>基礎栽培課程 · 從基礎栽培系列開始</span></a>
    <a href="${x.L}roadmap/intermediate/"><b>我修完了基礎栽培課程</b><span>中級課程 · 從聖經系列開始</span></a>
    <a href="${x.L}roadmap/advanced/"><b>我想作領袖服事</b><span>高級課程 · 從羅馬書第八章系列開始</span></a>
  </div>
</div></section>` },
    ] },
    { id: 'how', q: '怎樣栽培', qt: '路線圖要怎樣應用在教會中？', head: () => `<div class="parthead" id="how"><div class="wrap">
  <div class="q">怎樣栽培</div>
  <h2>路線圖要怎樣應用在教會中？</h2>
  <p>第三部是我長久思考怎樣把栽培系統與教會的運作系統結合起來之後，所得出的一個暫時的結論。我不堅持這是唯一的答案，只是把它當作一個建議，獻給同工牧師和走同一條路的年輕牧師們。</p>
  <span class="ch">第三部 · 第15–18章</span>
</div></div>`, leaves: [
      { slug: 'system', ch: '第15章', t: '最基本的栽培系統', one: '先倒空；在講道分享小組上建立栽培小組', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">第15章 · 最基本的栽培系統</div>
  <h3 class="t">先倒空，才能填滿</h3>
  <p class="lead">許多教會保留所有現有的聚會、會議和活動，卻想再加上一個栽培課程。可是只有減少一些東西，才有空間容納新的東西。在這個基礎上，不是每一間教會都需要什麼都有，但有一個最低限度是每一間教會都必須有的。</p>
  <div class="grid g2" style="margin-top:22px">
    <div class="card"><div class="k">最基本的小組</div><h4>講道分享小組</h4><p>把主任牧師的主日講道做成討論指引，一起分享。它的第一個目的是關懷，可是當帶領者保持焦點時，栽培也在這裡發生。栽培小組就建立在它上面。</p></div>
    <div class="card"><div class="k">為每一位信徒</div><h4>新朋友與基礎栽培</h4><p>沒有新朋友課程，新朋友就一直是客人；沒有基礎栽培課程，信徒就在從未看見成長整體圖畫的情況下過信仰生活。</p></div>
    <div class="card"><div class="k">一生不斷加深</div><h4>中級課程</h4><p>中級課程與其說是一個階段，不如說是一種深度。它不是修完一次就拋在後面的課程，而是我們一生不斷深入的課程。</p></div>
    <div class="card"><div class="k">為被興起作領袖的人</div><h4>高級課程</h4><p>教會找出要興起作領袖的人，按照他們將要承擔的角色修讀高級課程。這樣，栽培就不被綁在一位牧師身上，而是擴展到整個教會。</p></div>
  </div>
  <div class="bridge">可是再好的系統也不會自己運轉。換句話說，建立栽培系統，到最後就是興起承擔它的平信徒領袖。</div>
</div></section>` },
      { slug: 'leaders', ch: '第16–17章', t: '平信徒領袖', one: '服事領袖、查經帶領者、小組長，以及他們的課程', html: () => `<section class="blk alt" id="leaders"><div class="wrap">
  <div class="eyebrow">第16–17章 · 平信徒領袖</div>
  <h3 class="t">三種平信徒領袖</h3>
  <div class="grid g3" style="margin-top:18px">
    <div class="card"><div class="k">服事領袖</div><h4>服事領袖</h4><p>帶領敬拜團、兒童主日學等教會某一個部門或事工，幫助人一起服事。</p></div>
    <div class="card"><div class="k">查經帶領者</div><h4>查經帶領者</h4><p>以一對一或兩三個人的方式，和組員一起學習新朋友課程和基礎栽培課程的書，把他們建立起來。</p></div>
    <div class="card"><div class="k">小組長</div><h4>小組長</h4><p>帶領小組分享神的話、彼此關懷。講道分享小組是基本的場合。</p></div>
  </div>
  <div class="flow">
    <div class="row"><div class="who"><b>服事領袖</b><span></span></div><ol><li>新朋友與基礎栽培</li><li>羅馬書第八章系列 · 教會系列</li><li class="x">服事的現場</li></ol></div>
    <div class="row"><div class="who"><b>查經帶領者</b><span></span></div><ol><li>新朋友與基礎栽培</li><li>羅馬書第八章系列 · 教會系列</li><li>歸納式查經 · 小組系列</li><li class="x">查經帶領者訓練</li></ol></div>
    <div class="row"><div class="who"><b>小組長</b><span></span></div><ol><li>新朋友與基礎栽培</li><li>羅馬書第八章系列 · 教會系列</li><li>歸納式查經 · 小組系列</li><li class="x">小組經驗 · 見習組長</li></ol></div>
  </div>
  <p class="small" style="margin-top:12px">這些課程的長度和次序，可以按教會的情況調整。修完課程是成為領袖的必要條件，而不是充分條件。領袖不是靠修完課程，而是靠成熟被興起的。</p>
  <div class="grid g2" style="margin-top:26px">
    <div class="card"><div class="k">第17章 · 角色與職分</div><h4>「服事領袖某某長老」</h4><p>服事領袖和教會職分的標準不同。所以帶領事工的人無論職分都稱為「服事領袖」；當他們有職分時，就把角色放在前面、職分放在後面一同稱呼。</p></div>
    <div class="card"><div class="k">第17章 · 選立長老</div><h4>教導、關懷、帶領的人</h4><p>長老的三個任務，正對應查經帶領者、小組長和服事領袖的角色。所以我建議要被選立為長老的人，先經歷這三個角色——可是這經歷絕不能成為通往職分的階梯。</p></div>
  </div>
</div></section>` },
      { slug: 'principles', ch: '第18章', t: '帶領栽培聚會的原則', one: '一週一本書、從整體到部分、保持焦點', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">第18章 · 帶領栽培聚會的原則</div>
  <h3 class="t">書是工具</h3>
  <p class="lead">說明已經在書裡了，組員也是讀過才來的。所以帶領栽培聚會的人不再把書講一遍，而是用討論問題引導談話。</p>
  <div class="principles">
    <div><b>一週一本書</b><span>三本書的系列三週一起學完，五本書的系列五週學完。</span></div>
    <div><b>最低限度的預備</b><span>事先讀完書，並回答書中所有的問題。</span></div>
    <div><b>從整體到部分</b><span>先顯示整本書的脈絡，再進入每一課。</span></div>
    <div><b>保持焦點的技巧</b><span>心中掌握這一課的邏輯地圖，讓分享不偏離方向。</span></div>
    <div><b>我們在教導時學得最好</b><span>讓組員用自己的話說明所學的內容。</span></div>
    <div><b>不急躁的栽培</b><span>人是在一生中逐漸累積地被改變的。</span></div>
  </div>
</div></section>` },
      { slug: 'conclusion', ch: '結論', t: '當被栽培的人栽培別人時', one: '路線圖繞成一個圓', html: (x) => `<section class="close"><div class="wrap">
  <div class="eyebrow">結論</div>
  <h3>當被栽培的人栽培別人時</h3>
  <p>Faith Builder門徒栽培路線圖不是一條往一個方向走到盡頭的路，而是一條繞成圓圈的路。</p>
  <div class="loop"><span>神所呼召的百姓</span><i>→</i><span>基督的門徒</span><i>→</i><span>被差遣的見證人</span><i>→</i><span>又一個新的人</span><i>↺</i></div>
  <p>並且這工作總是不從宏大的系統開始，而是從一個人開始。</p>
  <a class="btn red" style="margin-top:18px" href="${PLAY0}" target="_blank" rel="noopener">免費閱讀本書</a>
  <a class="btn line" href="${x.L}vol000/">本書介紹</a>
</div></section>` },
    ] },
    { id: 'about', q: '介紹', qt: '宋政憲牧師 · Faith Builder出版社', leaves: [
      { slug: 'author', ch: '作者', t: `${AUTHOR} 牧師`, one: '信念、事奉經歷，以及Faith Builder出版社的三個異象', html: (x) => `<section class="blk" id="about"><div class="wrap">
  <div class="eyebrow">作者介紹</div>
  <h3 class="t">${AUTHOR} 牧師</h3>
  <p class="lead">${AUTHOR}牧師是大韓耶穌教長老會（合同）按立的牧師，也是基督教文字事工機構Faith Builder出版社的負責人。他把撰寫內容豐富、結構嚴謹、讓信徒能事先深入閱讀和默想、再一起討論的「完整閱讀式查經書」，以及幫助韓國教會和宣教地的教會建立自己的栽培系統，看作自己餘生的使命。他已經以韓文、英文、日文、中文、阿拉伯文、西班牙文和波斯文電子書出版了${x.TOTAL.books}本查經書，以及它們的指南《${TITLE0}》。</p>
  <div class="grid g2" style="margin-top:26px">
    <div class="card creed">
      <h4 style="margin-top:0">在教義上</h4><p>他相信改革宗神學最能表達聖經的真理，所以尊重《威斯敏斯德信仰告白》以及大、小教理問答為教義標準。</p>
      <h4>在牧會上</h4><p>他相信教會是從世界被呼召出來的神的百姓，也是被差遣進入世界的基督的見證人，所以把栽培放在牧會的中心：把神的百姓訓練成基督的門徒，並差派他們作世上的見證人。</p>
      <h4>作為傳道人</h4><p>他相信聖經教導、責備、矯正信徒，使他們照著神所喜悅的義的標準生活，所以講道時忠實地展開聖經中所包含的神的旨意。</p>
    </div>
    <div class="card">
      <h4>事奉經歷</h4>
      <ul class="tl">
        <li>Faith Builder出版社負責人 · 清牧院（牧師進修機構）講師 <span class="y">現在</span></li>
        <li>全州北門教會 主任牧師 <span class="y">2016–2024</span></li>
        <li>加拿大溫哥華恩典韓人教會 靈命塑造與門徒栽培牧師 <span class="y">2010–2016</span></li>
        <li>泰安愛的教會 開拓牧師 <span class="y">2005–2010</span></li>
        <li>首爾愛的教會國際門徒訓練院 諮詢牧師 <span class="y">2002–2005</span></li>
        <li>首爾愛的教會 身心障礙事工部牧師 <span class="y">1999–2001</span></li>
      </ul>
      <h4 style="margin-top:22px">學歷</h4>
      <ul class="tl">
        <li>總神大學神學研究院 道學碩士（M.Div.） <span class="y">1996</span></li>
        <li>首爾大學研究所 社會福祉學 修畢 <span class="y">1993</span></li>
        <li>首爾大學 社會福祉學系 畢業 <span class="y">1991</span></li>
      </ul>
    </div>
  </div>
  <div class="card" id="publisher" style="margin-top:18px;scroll-margin-top:80px">
    <div class="k">FAITH BUILDER出版社</div><h4>Faith Builder出版社的三個異象</h4>
    <div class="grid g3" style="margin-top:10px">
      <div><b>信心的建造者（Faith Builder）</b><p>幫助每一位信徒自己默想並查考真理的話語，建造一座不被世上任何潮流動搖的信仰之家。</p></div>
      <div><b>步伐的建造者（Pace Builder）</b><p>以經過驗證的「完整查經書」作為牧師和平信徒領袖的夥伴，使他們能有系統地、持續地栽培信徒。</p></div>
      <div><b>國度的建造者（Kingdom Builder）</b><p>把書翻譯成世界各國的語言，提供給跨文化宣教士，使宣教工場的當地領袖得到有系統的栽培。</p></div>
    </div>
  </div>
</div></section>` },
      { slug: 'consulting', ch: '栽培諮詢', t: '栽培諮詢', one: '在旁陪伴小教會和宣教工場的教會，使他們能自己建立信徒', html: (x) => `<section class="blk" id="consulting"><div class="wrap">
  <div class="eyebrow">栽培諮詢</div>
  <h3 class="t">使教會能自己建立信徒</h3>
  <p class="lead">即使有好的教材，許多牧師和宣教士還是停在「在我們的教會裡實際要怎麼做？」這個問題面前。栽培諮詢正是回答這個問題的事工：一起察看教會的處境，設計一個教會真正能持續運作的最基本栽培系統，並在旁陪伴，直到承擔這系統的第一批同工被興起。</p>
  <div class="grid g2" style="margin-top:24px">
    <div class="card"><div class="k">對象 ①</div><h4>建立教會的宣教士</h4><p>宣教士不只是傳福音的人，最終也是建立教會、牧養教會的人。許多宣教士在傳福音之後，卡在「現在要怎樣建立這些人？」的問題上。Faith Builder的書也有英文、日文、中文、阿拉伯文和西班牙文版，所以我們幫助您把當地語言的書交給當地領袖，開始栽培。</p></div>
    <div class="card"><div class="k">對象 ②</div><h4>中小型教會的主任牧師</h4><p>在大多數教會裡，一位牧師幾乎獨自承擔講道、探訪和行政。這樣的教會缺少的不是資料，而是時間和人。所以我們一起整理要放下什麼、保留什麼，並找出在已有的聚會上建立栽培的道路。</p></div>
  </div>
  <h4 style="font-size:21px;color:var(--navy);margin-top:40px">我們幫助什麼</h4>
  <ol class="steps"><li><b>診斷</b> — 一起察看教會或工場的規模、現有的聚會和同工的情況。</li><li><b>設計</b> — 畫出適合這間教會的最基本栽培系統：要放下什麼，怎樣在講道分享小組上建立栽培，從路線圖的哪裡開始。</li><li><b>興起</b> — 一起興起承擔這系統的頭兩三位栽培帶領者。換句話說，幫助教會從牧師一人拉著走的栽培，轉向信徒建立信徒的栽培。</li><li><b>檢討</b> — 按固定的間隔一起回顧進展，決定下一步。</li></ol>
  <h4 style="font-size:21px;color:var(--navy);margin-top:40px">我們可以這樣幫助您</h4>
  <p style="margin-top:8px">這些方式不是一次全部進行。我們先聽您的處境，再一起選擇合適的方式開始。</p>
  <div class="grid g2" style="margin-top:14px"><div class="card"><div class="k">1</div><h4>栽培牧者</h4><p>透過一對一門徒訓練、門徒訓練和Faith Builder的書，直接栽培牧者；因為牧者自己要先被栽培，才能栽培信徒。</p></div><div class="card"><div class="k">2</div><h4>牧者研討會</h4><p>分享為什麼要栽培、要按什麼次序教導什麼，以及教會可以怎樣開始，內容以《${TITLE0}》為基礎。</p></div><div class="card"><div class="k">3</div><h4>平信徒栽培激勵聚會</h4><p>用神的話分享信徒為什麼需要接受栽培，以及藉著栽培會成長為怎樣的人，幫助他們向栽培敞開心門，踏出第一步。</p></div><div class="card"><div class="k">4</div><h4>同行諮詢</h4><p>與一間教會同行三到六個月，從診斷、設計，到訓練第一批帶領者和檢討。</p></div><div class="card"><div class="k">5</div><h4>線上諮詢</h4><p>以線上方式進行，不受距離限制，宣教工場的教會和遠方的教會都能參與。</p></div></div>
  <div class="card" style="margin-top:26px"><div class="k">費用</div><h4>以奉獻同行的諮詢</h4><p>栽培諮詢不另訂費用，而是以對Faith Builder事工的奉獻來代替。無論是一次奉獻或定期奉獻，都可按教會和工場的情況決定。就像付上代價開始的學習會堅持到底，以奉獻同行的諮詢，也會成為雙方更負責任的同行。而這些奉獻也會再流向寫作和翻譯，用來建立別的教會。 <a href="${x.L}about/support/">關於奉獻 →</a></p></div>
  <div style="margin-top:30px;text-align:center">
    <p class="lead">我們以電子郵件接受諮詢和詢問。請簡單寫下教會（或工場）的情況和您的問題。</p>
    <a class="btn red" style="margin-top:12px" href="mailto:faithbuilder.kr@gmail.com?subject=${encodeURIComponent('栽培諮詢')}">faithbuilder.kr@gmail.com</a>
    <a class="btn ghost" href="${x.L}what/roadmap/">看路線圖</a>
  </div>
</div></section>` },
      { slug: 'sermons', ch: '講道', t: '講道', one: '在YouTube上聽講道（韓文）', html: () => `<section class="blk alt" id="sermons"><div class="wrap">
  <div class="eyebrow">講道</div>
  <h3 class="t">講道</h3>
  <p class="lead">宋牧師的講道以韓文發布在YouTube上。YouTube的自動字幕和翻譯功能可以幫助您跟上內容。</p>
  <div class="ser">
    <a href="https://www.youtube.com/watch?v=NX4t3tH9iuo" target="_blank" rel="noopener"><small>馬太福音16:16–19</small><b>解讀馬太福音中的八福</b></a>
    <a href="https://www.youtube.com/watch?v=fviRtssOEtY" target="_blank" rel="noopener"><small>利未記11:45</small><b>從利未記學習聖潔</b></a>
    <a href="https://www.youtube.com/watch?v=9CMIhR2zsW8" target="_blank" rel="noopener"><small>創世記22:2 · 以弗所書6:4 · 馬太福音7:11</small><b>仍在學作父母</b></a>
  </div>
  <a class="btn navy" style="margin-top:22px" href="https://youtube.com/@pastor.song-f3h" target="_blank" rel="noopener">在YouTube上看更多講道</a>
</div></section>` },
      { slug: 'support', ch: '支持', t: '與我們同工', one: '禱告、閱讀、分享，以及支持翻譯', html: (x) => `<section class="blk" id="support"><div class="wrap">
  <div class="eyebrow">支持</div>
  <h3 class="t">與我們同工</h3>
  <p class="lead">Faith Builder出版社是一個基督教文字事工機構。我們正把書翻譯成宣教工場的語言，使當地領袖能用神的話被栽培。您的奉獻將用於寫作與研究、電子書製作、宣教工場的翻譯，以及將來的紙本出版。</p>
  <div class="card" style="margin-top:24px;border:2px solid var(--gold)">
    <div class="k">PAYPAL</div>
    <h4 style="font-size:23px;margin-top:6px">透過PayPal線上奉獻</h4>
    <p>您可以用PayPal帳戶或信用卡、簽帳卡奉獻，金額可自行填寫。</p>
    <a class="btn red" style="margin-top:14px" href="https://www.paypal.com/ncp/payment/T4XE4A389NQGY" target="_blank" rel="noopener">透過PayPal奉獻</a>
    <p class="small" style="margin-top:12px">Faith Builder出版社是在韓國登記的出版社，因此奉獻不能用於抵稅。若想奉獻較大金額或以銀行匯款，請寫信給我們。</p>
  </div>
  <div class="card" id="members" style="margin-top:18px;scroll-margin-top:80px"><div class="k">年度支持會員</div><h4>成為年度支持會員</h4><p>我們招募每年與這事工同行的支持會員，個人和教會都可以加入。每年一次透過PayPal奉獻您所定的金額，再用電子郵件告訴我們您的姓名（或教會名稱）。我們會寄給您新書出版的消息和代禱事項，並每年一次報告事工。</p></div>
  <div class="grid g3" style="margin-top:18px"><div class="card"><div class="k">禱告</div><h4>為這事工禱告</h4><p>請禱告，使這些書幫助教會和宣教士把信徒建立成基督的門徒和見證人。</p></div><div class="card"><div class="k">閱讀與分享</div><h4>閱讀並傳給別人</h4><p>請閱讀這些書、在您的小組中使用，並告訴可能需要它們的牧師和宣教士。</p></div><div class="card"><div class="k">諮詢</div><h4>栽培諮詢</h4><p>接受諮詢的教會和宣教士，按各自的情況以一次或定期的奉獻支持這事工。 <a href="${x.L}about/consulting/">看栽培諮詢 →</a></p></div></div>
  <p class="lead" style="margin-top:22px">聯絡： <a href="mailto:faithbuilder.kr@gmail.com"><b>faithbuilder.kr@gmail.com</b></a></p>
</div></section>` },
      { slug: 'contact', ch: '聯絡', t: '找書與聯絡', one: '怎樣找到這些書；在您的教會中使用', html: () => `<section class="blk alt" id="contact"><div class="wrap">
  <div class="eyebrow">聯絡</div>
  <h3 class="t">找書與聯絡</h3>
  <div class="grid g2">
    <div class="card"><h4>怎樣找到這些書</h4><p>Faith Builder的書以電子書形式發行。</p>
      <ol style="margin:10px 0 0;padding-left:22px;font-size:16px"><li>打開Play商店或Google Play圖書。</li><li>搜尋<b>${AUTHOR}</b>。</li><li>在「圖書」分頁中查看所有的書。</li></ol>
      <a class="btn navy" style="margin-top:14px" href="${PLAY_ALL}" target="_blank" rel="noopener">在Google Play圖書查看全部</a></div>
    <div class="card"><h4>在教會或宣教工場使用這些書</h4><p>如果您想在教會或宣教工場使用這些書，或想詢問翻譯與合作的事，請寫信給我們。</p>
      <p style="margin-top:12px;font-size:18px"><a href="mailto:faithbuilder.kr@gmail.com"><b>faithbuilder.kr@gmail.com</b></a></p></div>
  </div>
</div></section>` },
    ] },
  ],

  vol0Body: (x) => `
<section class="blk"><div class="wrap">
  <div class="eyebrow">關於這本書</div>
  <h3 class="t">地圖，以及走這條路的理由</h3>
  <p class="lead">Faith Builder出版社從新朋友課程到高級課程，已經出版了${x.TOTAL.books}本書，並在每本書的最後收錄了「Faith Builder門徒栽培路線圖」，顯示哪些書屬於哪個課程。可是路線圖只是一張地圖，不能說明我們為什麼要走這條路。教會要建立信徒，不只需要知道地圖，也需要知道走這條路的理由。《${TITLE0}》正是為了說明這些理由而寫的。</p>
  <div class="areas">
    <div class="area e"><b>與基督相遇</b><small>新朋友課程</small></div>
    <div class="area g"><b>在基督裡成長</b><small>基礎栽培 · 中級</small></div>
    <div class="area r"><b>使人作門徒</b><small>高級課程</small></div>
  </div>
  <p class="lead" style="margin-top:20px">栽培不是改變人的技術。它是當聖靈把一個人塑造成基督的形像時，教會用神的話和生活與他同行。</p>
</div></section>
<section class="blk alt"><div class="wrap">
  <div class="eyebrow">本書的結構</div>
  <h3 class="t">為什麼、栽培什麼、怎樣栽培</h3>
  <div class="grid g3" style="margin-top:14px">
    <a class="card" style="text-decoration:none" href="${x.L}why/"><div class="k">第一部 · 第1–6章</div><h4>教會為什麼必須使人作門徒？</h4><p>在教會論——從世界被呼召出來的神的百姓、被差遣進入世界的基督的見證人——以及神對每一位信徒的心意中，找到原因。</p></a>
    <a class="card" style="text-decoration:none" href="${x.L}what/"><div class="k">第二部 · 第7–14章</div><h4>我們應當教導什麼，按什麼次序教導？</h4><p>重新定義栽培，畫出成長藍圖，並說明建立在相遇、成長、繁衍三個領域上的四個課程。</p></a>
    <a class="card" style="text-decoration:none" href="${x.L}how/"><div class="k">第三部 · 第15–18章</div><h4>路線圖要怎樣應用？</h4><p>提出最基本的栽培系統，以及興起運作它的服事領袖、查經帶領者和小組長的方法。</p></a>
  </div>
</div></section>`,
  vol0Who: (x) => `
<section class="blk"><div class="wrap">
  <div class="eyebrow">這本書是為誰寫的</div>
  <h3 class="t">誰應該讀這本書</h3>
  <div class="grid g3" style="margin-top:14px">
    <div class="card"><h4>牧師和宣教士</h4><p>從教會論出發，說明栽培為什麼是教會的本質，並幫助您建立適合教會或工場規模與處境的最基本栽培系統。</p></div>
    <div class="card"><h4>平信徒領袖</h4><p>說明服事領袖、查經帶領者和小組長各自怎樣被預備，以及怎樣帶領栽培聚會。</p></div>
    <div class="card"><h4>正在學習這些書的信徒</h4><p>知道自己站在哪裡、接下來要學什麼，學習的目的就會變得清楚。附錄收錄了全部79本書的目錄。</p></div>
  </div>
  <div style="margin-top:30px;text-align:center">
    <a class="btn red" href="${PLAY0}" target="_blank" rel="noopener">在Google Play圖書免費閱讀</a>
    <a class="btn ghost" href="${x.L}what/roadmap/">看79本書的路線圖</a>
  </div>
</div></section>`,
};
