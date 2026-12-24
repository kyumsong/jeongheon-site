import { readFileSync } from 'node:fs';
// 简体中文页面:由 zh-hant.mjs 用 OpenCC(t2s) 自动转换而成(请修改 zh-hant.mjs 后重新转换)。
// 书名与目录在 site-data/zh-hans.json。
const TITLE0 = 'Faith Builder栽培系统简介';
const SUB0 = '为什么栽培、栽培什么、怎样栽培';
const AUTHOR = '宋政宪';
const play = (t) => 'https://play.google.com/store/search?q=' + encodeURIComponent(t + ' ' + AUTHOR) + '&c=books';
const PLAY_ALL = 'https://play.google.com/store/search?q=' + encodeURIComponent(AUTHOR + ' Faith Builder') + '&c=books';
// 구글 플레이 책·시리즈 주소(id)는 site-data/play.json 에 있습니다.
const PLAYD = JSON.parse(readFileSync(new URL('../site-data/play.json', import.meta.url), 'utf8'))['zh-hans'];
const PLAY0 = 'https://play.google.com/store/books/details?id=' + PLAYD.books['000'];

export default {
  code: 'zh-hans', prefix: 'zh-hans/', htmlLang: 'zh-Hans', locale: 'zh_CN', label: '简体中文', short: '简',
  siteName: '宋政宪牧师 · Faith Builder出版社',
  fonts: 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;600;700&family=Noto+Serif+SC:wght@600;700&display=swap',
  sans: "'Noto Sans SC',system-ui,sans-serif", serif: "'Noto Serif SC',serif",
  css: `body{word-break:normal;line-break:strict;overflow-wrap:anywhere}.qs a{grid-template-columns:128px 1fr 24px}.qs b{font-size:25px}@media (max-width:860px){.qs a{grid-template-columns:96px 1fr 18px}.qs b{font-size:19px}}`,
  og: 'og-zh-hans.jpg', cover: 'covers/zh-hans-vol000.jpg', coverH: 1024,
  title0: TITLE0, title0Html: 'Faith Builder<br>栽培系统简介', sub0: SUB0, play0: PLAY0, play,
  bookRef: (v, t) => `VOL.${v}《${t}》`,
  bookTitle: (t) => `《${t}》`,
  countBooks: (n) => `${n}本`,
  courseMeta: (s, b) => `${s}个系列 · ${b}本 · 点各本书的“目录”，就能看到各章的题目`,
  courseBookNote: (id, x) => `这个课程在整个路线图中的位置，《${TITLE0}》第${({ newcomer: '10', basic: '11–12', intermediate: '13', advanced: '14' })[id]}章有详细说明。<a href="${x.L}vol000/" style="color:var(--gold-l)">看本书介绍 →</a>`,
  ui: {
    consultBtn: '以栽培咨询服事教会', consultSub: '在旁陪伴小教会和宣教工场的教会，使他们能自己建立信徒',
    whoName: '宋政宪牧师', whoPub: 'Faith Builder出版社',
    brand: '宋政宪牧师', brandShort: '宋牧师', navBook: '本书介绍', navAbout: '介绍', navSupport: '支持', home: '首页', firstScreen: '回到首页',
    next: '下一页', prev: '上一页', toList: '回到列表', who: '宋政宪牧师 · Faith Builder出版社', free: '免费',
    kicker: 'VOL.000 · 给牧师和领袖的指南', readFree: '在Google Play图书免费阅读', bookIntro: '本书介绍与目录', aboutLink: '作者介绍',
    courseGo: '看课程与目录', roadmap: 'Faith Builder门徒栽培路线图', roadmapAll: '看整个路线图',
    seriesAll: '看整个系列', tocShow: '目录', buy: 'Google Play图书', vol0Kicker: 'VOL.000 · 本书介绍',
    byline: `${AUTHOR} 着 · Faith Builder出版社<br>附录：全部79本书的目录`, browseFirst: '先浏览这个网站',
    tocTitle: '目录', tocHint: '点各章可看小标题', appendixN: '附录', appendixT: '全部79本书的目录',
    stage: '第',
  },
  booksUi: {
    nav: '书籍', title: 'Faith Builder书籍', all: '全部书籍',
    sub: (T) => `${T.books}本书，按课程排列`,
    lead: (T) => `从新朋友课程到高级课程，Faith Builder的${T.books}本书都按课程排列在这里。选一个课程，就能看到其中的系列、书籍和每本书的目录。`,
    note: (x) => `每个课程为什么排在那个位置，请看<a href="${x.L}what/roadmap/">门徒栽培路线图</a>。`,
    introBtn: '浏览Faith Builder书籍', introSub: (T) => `从新朋友到高级，共${T.books}本`,
    where: (x, id, name) => `看这些书在路线图中的位置 → <a href="${x.L}roadmap/${id}/" style="color:var(--gold-l)">${name}</a>`,
    groups: { newcomer: '新朋友课程', basic: '基础栽培课程', doctrine: '中级课程 · 教义', passages: '中级课程 · 核心经文', inner: '中级课程 · 内在生命', advanced: '高级课程 · 领袖训练' },
  },
  meta: {
    indexTitle: `《${TITLE0}》| 宋政宪牧师 · Faith Builder出版社`,
    indexDesc: (T) => `《${TITLE0}》——${SUB0}。Faith Builder ${T.books}本书背后的门徒栽培路线图与成长蓝图。在Google Play图书免费阅读。`,
    vol0Title: `《${TITLE0}》——${SUB0} | Faith Builder出版社`,
    vol0Desc: `VOL.000《${TITLE0}》——${SUB0}：给牧师和领袖的指南。${AUTHOR} 着。在Google Play图书免费阅读。附录收录全部79本书的目录。`,
  },
  footer: () => `
  <div><b style="color:#fff">Faith Builder出版社</b> · 负责人：${AUTHOR} 牧师</div>
  <div>联络 <a href="mailto:faithbuilder.kr@gmail.com">faithbuilder.kr@gmail.com</a></div>
  <div>所有书籍都以电子书形式在<a href="${PLAY_ALL}" target="_blank" rel="noopener">Google Play图书</a>发行。本系列也有韩文、英文、日文、繁体中文、阿拉伯文和西班牙文版。</div>`,

  course: {
    newcomer: { name: '新朋友课程', area: '与基督相遇', short: '站在福音面前、遇见耶稣、在教会中安顿下来。',
      lead: '这个课程帮助人站在福音面前、遇见耶稣，并在教会的生活中安顿下来。',
      note: '初信的人两本都要学习；从别的教会转来的信徒则学习《立足于福音》。即使修完了这个课程，新朋友系列和基础栽培系列在迎接新朋友或栽培别人时，也是值得再次翻开的好书。' },
    basic: { name: '基础栽培课程', area: '在基督里成长 ①', short: '作为与基督联合的人扎下根基。',
      lead: '这个课程帮助信徒作为与基督联合的人扎下根基。第一部教导与基督联合之人的身分，以及与基督同行、长成基督形像的生活。第二部教导教会世世代代传下来的信仰遗产：使徒信经、圣礼、十诫和主祷文。换句话说，藉着学习我们信什么、藉着什么恩典的管道成长、怎样生活、怎样祷告，使第一部所学的联合、同行和形像更加深入。',
      partNames: ['第一部 · 基础栽培', '第二部 · 信仰的传承'],
      partIntros: ['三本书画出成长的整体图画：与基督联合、与基督同行、长成基督的形像。由一位查经带领者和一到三位组员一起，一课一课地学习。',
        '使徒信经、圣礼、十诫和主祷文，不属于某一个宗派或某一个时代，而是教会世世代代一同持守的信仰基础。改教家路德和加尔文也把这四样放在他们教理问答的中心。可是我们当中许多人虽然在敬拜中背诵、实行它们，却从来没有学过它们的意义。所以在第二部中，我们重新学习我们已经领受的遗产。'] },
    intermediate: { name: '中级课程', area: '在基督里成长 ②', short: '有系统地学习整本圣经的信息和教义。',
      lead: '这个课程有系统地教导整本圣经的信息和教义。在基础栽培课程中遇见的真理，要在整本圣经的脉络和教义的体系中被更深地理解。第一部“教义”建立读圣经的架构，第二部“核心经文”深入阅读圣经的核心段落，第三部“内在生命”把福音应用在我们的心上。',
      partNames: ['第一部 · 教义', '第二部 · 核心经文', '第三部 · 内在生命'],
      partIntros: ['从圣经论到神的国，按次序学习七个系列、二十五本书。原福音系列紧接在认识神系列之后：学了神是谁之后，我们从创世记第三章的第一个福音看见罪是什么，以及耶稣基督为什么必须来。',
        '用第一部建立的架构，深入阅读圣经的核心经文。第一部的最后一个系列——神的国系列，以寻求神的国和神的义的生活作结束。登山宝训正是耶稣亲自论到这种生活的教导，而在它的中心站着“先求他的国和他的义”（马太福音6:33）。换句话说，我们在第一部以教义学过的神的国，现在要从耶稣亲口的讲道中重新学习。',
        '用第一部和第二部所学的真理，察看我们自己的内心。打倒歌利亚系列以拥有一切却不肯回头的扫罗作结束，面对内心的扫罗系列正是从这位扫罗开始。在这样被显露出来的内心底下，有定罪和创伤，所以自由与医治系列用称义和与基督联合的福音直接处理它们。'] },
    advanced: { name: '高级课程', sub: '领袖训练', area: '繁衍——建立别人的人', short: '受训练成为建立别人的领袖。',
      lead: '这个课程训练建立别人的领袖。首先，罗马书第八章系列清楚说明服事的人是谁、靠什么能力服事：他们站在“在基督里的人、随从圣灵的人、神的儿女”这个身分上。接着，教会系列显示他们所服事的群体是什么，归纳式查经系列教导他们自己查考神的话，小组系列教导他们带领人。',
      note: '高级课程的四个系列，从罗马书第八章系列到小组系列，按次序学习。' },
  },

  bp: {
    aria: 'Faith Builder成长蓝图', short: '成长蓝图',
    note: '左边：每个阶段所形成的身分 · 右边：藉着联合所领受的身分 · 点任何一格都可以阅读说明',
    panelK: '第8章 · Faith Builder成长蓝图', panelT: '藉着栽培被建立的人',
    panelD: '如果门徒栽培路线图是教会带领信徒所走之路的地图，那么成长蓝图就是一张设计图，显示在走这条路的人里面发生什么事，以及藉着他们发生什么事。请一格一格地点选图中的方格。',
    refLabel: '经文 · ', booksLabel: '书籍 · ',
    nodes: {
      grace: { k: '根基', t: '恩典', sub: '神先呼召我们，并带领我们到底', d: '一切的根基是恩典。不是我们先寻求神，而是神先呼召我们，并且带领我们直到最后。所以恩典被放在蓝图的最上面。它下面的每一个阶段，都建立在恩典之上。' },
      faith: { k: '管道', t: '信心', sub: '藉着圣灵与基督联合 · 彼此内住', d: '信心是我们领受这恩典的管道。信心不是救恩的原因，而是它的管道。并且信心既是把基督接进我里面，也是我进入基督里面。这称为彼此内住。换句话说，藉着信心所发生之事的本质，就是藉着圣灵与基督联合。', ref: '弗2:8', books: ['003'] },
      union: { k: '第一', t: '与基督联合', sub: '称义 · 成圣的开始 · 归属的主权', d: '就像枝子连在葡萄树上，我们在基督里，基督也在我们里面。因为基督的死和复活成了我的死和复活，我们被称为义（称义）。可是称义不是终点，而是成圣的开始。与基督联合的人也被迁到祂的主权之下。我们可以称之为归属的主权。', ref: '约15:5 · 西1:13', books: ['003'] },
      walk: { k: '第二', t: '与基督同行', sub: '成圣的根 · 在祂统治下生活的主权', d: '因为住在我里面的圣灵就是联合本身，所以与基督同行从联合的那一刻就开始了。与基督同行，是基督每天藉着圣灵统治我、而我承认祂是我生命之主的生活。这可以称为在祂统治下生活的主权，而这个承认就是成圣的根。所以我们藉着灵修、团契和传福音，与神、与弟兄姊妹、与邻舍建立亲密的关系。', books: ['004'] },
      image: { k: '第三', t: '基督的形像', sub: '成圣的果子 · 像基督那样生活', d: '被自己所接待为主的那一位统治的人，会长得像祂：认识神、胜过试探、顺服、服事。这就是成圣的果子。可是我们的身分已经藉着联合被赐下了，果子是一生在这身分之上长出来的。换句话说，联合是身分的问题，基督的形像是成熟度的问题。', ref: '林后3:18', books: ['005'] },
      real: { k: '使命 ①', t: '实现神的国', sub: '在我所属之处，用生活', d: '神的旨意行在我所属的教会、家庭、职场、学校和社会中。这样，世界就看见神的国是怎样的国。实现主要藉着我们的生活发生，而神的国被实现的生活，会为神国的扩展打开门。', ref: '太6:10 · 太5:16' },
      expand: { k: '使命 ②', t: '扩展神的国', sub: '向邻舍，用生活和所传的福音', d: '邀请仍在神国之外的邻舍进入神的国，使他们成为神百姓的新成员。如果实现是朝向我所属的地方，扩展就是朝向仍在神国之外的人。并且扩展是藉着我们的生活和福音的话语发生的。', ref: '太28:19' },
      end: { k: '目的地', t: '迈向神国的完成', sub: '达到基督长成的身量', d: '这整个旅程朝向一个目的地：我们满有基督长成之身量的那一天，也就是神的国完成的那一天。直到那一天，我们都不是已经完成的人，而是仍在被建造的人。并且每当我们在使命的现场重新面对自己的限度和罪性时，就再回到基督的统治之下。', ref: '弗4:13' },
      xn: { k: '身分', t: '基督徒', sub: '属于基督的人', d: '与基督联合的人是基督徒。正如这个名称所说，基督徒是属于基督的人。换句话说，基督徒是从世界被呼召出来归属基督的神的百姓——是教会第一个面貌的成员。', ref: '彼前2:9' },
      dis: { k: '身分', t: '基督的门徒', sub: '跟随、学习、并且长得像祂的人', d: '与基督同行并长得像祂的人，是基督的门徒。门徒是跟随老师、向他学习、最后长得像他的人。基督徒的身分是一次而永远地被赐下的，可是门徒和见证人是一生成长的。', ref: '太28:20' },
      wit: { k: '身分', t: '基督的见证人', sub: '被差遣的人', d: '执行使命的人是基督的见证人：用生活显明神的国，并用生活和话语邀请邻舍进入神国的人。并且要成为见证人，必须先作为门徒成长，因为一个没有长得像基督的人，既不能显明基督，也不能传扬基督。', ref: '徒1:8' },
      nw: { k: '藉着联合所领受的身分', t: '新的身分', sub: '神的儿女 · 圣灵的殿 · 基督身体的肢体', d: '因为与神的儿子联合，我们成为神的儿女；因为圣灵住在我们里面，我们成为圣灵的殿；因为与基督的身体连结，我们成为祂身体的肢体。这三样都是联合的不同面貌。这身分是一次而永远地被赐下的，不因我们的处境而动摇。', ref: '加4:6 · 林前6:19 · 林前12:27' },
    },
  },

  parts: [
    { id: 'why', q: '为什么', qt: '教会为什么必须使人作门徒？', head: () => `<div class="parthead" id="why"><div class="wrap">
  <div class="q">为什么</div>
  <h2>教会为什么必须使人作门徒？</h2>
  <p>栽培不是教会可做可不做的项目，而是教会要成为教会就必须做的事。这本书从两个地方找到原因：神对教会的心意，以及神对每一位信徒的心意。</p>
  <span class="ch">第一部 · 第1–6章</span>
</div></div>`, leaves: [
      { slug: 'church', ch: '第1–4章', t: '教会的三个面貌', one: '被呼召的百姓、被差遣的见证人、栽培门徒的群体', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">第1–4章 · 神对教会的心意</div>
  <h3 class="t">教会的三个面貌</h3>
  <p class="lead">栽培的理由不能在教会的项目中寻找，而必须在教会论中寻找，因为教会是什么，决定教会必须做什么。而教会有三个面貌。</p>
  <div class="grid g3" style="margin-top:24px">
    <div class="card face"><div class="k">教会的特权 · 第1章</div><h4>从世界被呼召出来的<br>神的百姓</h4><p>教会从呼召开始。神把我们从世界中呼召出来，使我们成为祂的百姓。</p></div>
    <div class="card face f2"><div class="k">教会的使命 · 第2–3章</div><h4>被差遣进入世界的<br>基督的见证人</h4><p>可是神又把祂所呼召的百姓差回世界。见证人用话语传扬基督，也用生活显明基督。</p></div>
    <div class="card face f3"><div class="k">教会的工作 · 第4章</div><h4>把神的百姓栽培成<br>基督门徒的群体</h4><p>要成为见证人，人必须受训练成为门徒，并且归在圣灵的统治之下。所以教会把信徒栽培成门徒。</p></div>
  </div>
  <div class="bridge">换句话说，被呼召的百姓要成为被差遣的见证人，中间必须有连接两者的训练。当我们正确地理解教会论时，栽培就不再是教会的选项，而是教会的本质。</div>
</div></section>` },
      { slug: 'believer', ch: '第5章', t: '神对每一位信徒的心意', one: '不停留在婴孩阶段，而要成长', html: () => `<section class="blk alt"><div class="wrap">
  <div class="eyebrow">第5章 · 神对每一位信徒的心意</div>
  <h3 class="t">不停留在婴孩阶段，而要成长</h3>
  <p class="lead">可是栽培的根据不只在教会论中。神不只对整个教会有心意，对组成教会的每一位信徒也有心意。就像新生的婴孩必须吃奶长大，藉着信心重生不是基督徒生活的终点，而是它的开始（彼得前书2:2）。</p>
  <ol class="steps">
    <li>信徒藉着<b>吃神的话、受圣灵带领</b>而成长。</li>
    <li>这样成长的信徒<b>与基督同行，并且长得像基督。</b></li>
    <li>长得像基督的信徒<b>在世上成为祂的门徒和见证人。</b></li>
  </ol>
  <div class="bridge">可是今天有许多基督徒生下来了，却从来没有长大。信徒如果不成长，教会就不能向世界显明基督。换句话说，要每一位信徒成长的神的心意，和把教会差到世界去的神的心意，到最后是同一个心意。</div>
</div></section>` },
      { slug: 'training', ch: '第6章', t: '我们要怎样训练？', one: '超越讲道的限度：小组和阅读式的书', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">第6章 · 我们要怎样训练？</div>
  <h3 class="t">从讲台到小组，从小组到生活</h3>
  <p class="lead">训练不是在项目中，而是在整个生活中发生，而训练我们的那一位是圣灵。所以讲道很重要。可是单靠讲道，很难处理每一个人的生活。要超越这个限度，需要三样东西。</p>
  <div class="grid g3" style="margin-top:22px">
    <div class="card"><div class="k">少数人</div><h4>一起被栽培</h4><p>只有当少数人聚在一起分享神的话，那话语才会在每个人的生活中扎根。</p></div>
    <div class="card"><div class="k">阅读式的书</div><h4>先读，再讨论</h4><p>组员事先阅读并研究书的内容，带领者只要用讨论问题引导谈话。一般的平信徒领袖也能带得好。</p></div>
    <div class="card"><div class="k">教会的行事历</div><h4>栽培的时间</h4><p>只围绕公开敬拜安排的日程，没有栽培的时间。如果栽培是本质，教会的行事历就必须改变，为它腾出空间。</p></div>
  </div>
  <div class="bridge">所以教会必须有<b>一个最基本的栽培系统</b>，使训练在生活中发生。那么，我们应当教导什么，按什么次序教导？</div>
</div></section>` },
    ] },
    { id: 'what', q: '栽培什么', qt: '我们应当教导什么，按什么次序教导？', head: () => `<div class="parthead" id="what"><div class="wrap">
  <div class="q">栽培什么</div>
  <h2>我们应当教导什么，按什么次序教导？</h2>
  <p>耶稣说：“凡我所吩咐你们的，都教训他们遵守”（马太福音28:20）。在这“凡”之中至少有三个领域，而这三个领域成了成长蓝图和门徒栽培路线图。</p>
  <span class="ch">第二部 · 第7–14章</span>
</div></div>`, leaves: [
      { slug: 'nurture', ch: '第7章', t: '栽培是什么？', one: '祂所吩咐之一切中的三个领域：相遇、成长、繁衍', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">第7章 · 栽培是什么？</div>
  <h3 class="t">祂所吩咐之一切中的三个领域</h3>
  <p class="lead">耶稣与祂的门徒一起所做的，就是栽培，而它的内容是耶稣所吩咐的一切。它不停留在成为门徒，而是一直延伸到使人作门徒。</p>
  <div class="areas">
    <div class="area e"><b>与基督相遇</b><span>相遇</span><small>新朋友课程</small></div>
    <div class="area g"><b>在基督里成长</b><span>成长</span><small>基础栽培 · 中级</small></div>
    <div class="area r"><b>使人作门徒</b><span>繁衍</span><small>高级课程</small></div>
  </div>
</div></section>` },
      { slug: 'blueprint', ch: '第8章', t: '成长蓝图', one: '藉着栽培被建立的人——可以点选的图', html: (x) => `<section class="blk alt" id="blueprint"><div class="wrap">
  <div class="eyebrow">第8章 · Faith Builder成长蓝图</div>
  <h3 class="t">藉着栽培被建立的人</h3>
  <p class="lead">栽培的目标可以用三句话总结：与基督联合、与基督同行、基督的形像。可是这样成长的人会成为怎样的人，又为什么而活？成长蓝图把答案画在一张图里，叠在第一部的教会论之上。</p>
  ${x.blueprint()}
  <div class="bridge">换句话说，成长蓝图就是教会的三个面貌在一位信徒里面被实现的图画。基督徒是神所呼召的百姓之一，门徒和见证人则是教会所训练、所差派的人。那么，教会要藉着什么路径建立这样的人？那条路就是门徒栽培路线图。</div>
</div></section>` },
      { slug: 'roadmap', ch: '第9–14章', t: '门徒栽培路线图', one: '四个课程 · 21个系列 · 79本书，附每本书的目录', html: (x) => `<section class="blk" id="roadmap"><div class="wrap">
  <div class="eyebrow">第9–14章 · Faith Builder门徒栽培路线图</div>
  <h3 class="t">三个领域、四个课程 · ${x.TOTAL.series}个系列 · ${x.TOTAL.books}本书</h3>
  <p class="lead">相遇、成长、繁衍这三个领域，成了路线图的四个课程，因为第二个领域“在基督里成长”分成基础栽培课程和中级课程。基础栽培课程先显示成长的整体图画，中级课程则更深、更细地学习那幅图画。</p>
  <div class="grid g2" style="margin-top:24px">${x.courseCards()}</div>
  <p class="small" style="margin-top:16px">在路线图上越往前走，重心就越从知识移向生活，从我移向别人。在每个课程页面，点书的“目录”就能看到各章的题目。韩文、英文、日文、中文、阿拉伯文和西班牙文版都使用相同的VOL编号。</p>

  <h4 id="where" style="font-size:21px;color:var(--navy);margin-top:40px;scroll-margin-top:80px">我现在站在哪里？</h4>
  <div class="where">
    <a href="${x.L}roadmap/newcomer/"><b>我刚来到教会</b><span>新朋友课程 · 从《站在福音面前》开始</span></a>
    <a href="${x.L}roadmap/newcomer/#v002"><b>我从别的教会转来</b><span>新朋友课程 · 《立足于福音》</span></a>
    <a href="${x.L}roadmap/basic/"><b>我修完了新朋友课程</b><span>基础栽培课程 · 从基础栽培系列开始</span></a>
    <a href="${x.L}roadmap/intermediate/"><b>我修完了基础栽培课程</b><span>中级课程 · 从圣经系列开始</span></a>
    <a href="${x.L}roadmap/advanced/"><b>我想作领袖服事</b><span>高级课程 · 从罗马书第八章系列开始</span></a>
  </div>
</div></section>` },
    ] },
    { id: 'how', q: '怎样栽培', qt: '路线图要怎样应用在教会中？', head: () => `<div class="parthead" id="how"><div class="wrap">
  <div class="q">怎样栽培</div>
  <h2>路线图要怎样应用在教会中？</h2>
  <p>第三部是我长久思考怎样把栽培系统与教会的运作系统结合起来之后，所得出的一个暂时的结论。我不坚持这是唯一的答案，只是把它当作一个建议，献给同工牧师和走同一条路的年轻牧师们。</p>
  <span class="ch">第三部 · 第15–18章</span>
</div></div>`, leaves: [
      { slug: 'system', ch: '第15章', t: '最基本的栽培系统', one: '先倒空；在讲道分享小组上建立栽培小组', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">第15章 · 最基本的栽培系统</div>
  <h3 class="t">先倒空，才能填满</h3>
  <p class="lead">许多教会保留所有现有的聚会、会议和活动，却想再加上一个栽培课程。可是只有减少一些东西，才有空间容纳新的东西。在这个基础上，不是每一间教会都需要什么都有，但有一个最低限度是每一间教会都必须有的。</p>
  <div class="grid g2" style="margin-top:22px">
    <div class="card"><div class="k">最基本的小组</div><h4>讲道分享小组</h4><p>把主任牧师的主日讲道做成讨论指引，一起分享。它的第一个目的是关怀，可是当带领者保持焦点时，栽培也在这里发生。栽培小组就建立在它上面。</p></div>
    <div class="card"><div class="k">为每一位信徒</div><h4>新朋友与基础栽培</h4><p>没有新朋友课程，新朋友就一直是客人；没有基础栽培课程，信徒就在从未看见成长整体图画的情况下过信仰生活。</p></div>
    <div class="card"><div class="k">一生不断加深</div><h4>中级课程</h4><p>中级课程与其说是一个阶段，不如说是一种深度。它不是修完一次就抛在后面的课程，而是我们一生不断深入的课程。</p></div>
    <div class="card"><div class="k">为被兴起作领袖的人</div><h4>高级课程</h4><p>教会找出要兴起作领袖的人，按照他们将要承担的角色修读高级课程。这样，栽培就不被绑在一位牧师身上，而是扩展到整个教会。</p></div>
  </div>
  <div class="bridge">可是再好的系统也不会自己运转。换句话说，建立栽培系统，到最后就是兴起承担它的平信徒领袖。</div>
</div></section>` },
      { slug: 'leaders', ch: '第16–17章', t: '平信徒领袖', one: '服事领袖、查经带领者、小组长，以及他们的课程', html: () => `<section class="blk alt" id="leaders"><div class="wrap">
  <div class="eyebrow">第16–17章 · 平信徒领袖</div>
  <h3 class="t">三种平信徒领袖</h3>
  <div class="grid g3" style="margin-top:18px">
    <div class="card"><div class="k">服事领袖</div><h4>服事领袖</h4><p>带领敬拜团、儿童主日学等教会某一个部门或事工，帮助人一起服事。</p></div>
    <div class="card"><div class="k">查经带领者</div><h4>查经带领者</h4><p>以一对一或两三个人的方式，和组员一起学习新朋友课程和基础栽培课程的书，把他们建立起来。</p></div>
    <div class="card"><div class="k">小组长</div><h4>小组长</h4><p>带领小组分享神的话、彼此关怀。讲道分享小组是基本的场合。</p></div>
  </div>
  <div class="flow">
    <div class="row"><div class="who"><b>服事领袖</b><span></span></div><ol><li>新朋友与基础栽培</li><li>罗马书第八章系列 · 教会系列</li><li class="x">服事的现场</li></ol></div>
    <div class="row"><div class="who"><b>查经带领者</b><span></span></div><ol><li>新朋友与基础栽培</li><li>罗马书第八章系列 · 教会系列</li><li>归纳式查经 · 小组系列</li><li class="x">查经带领者训练</li></ol></div>
    <div class="row"><div class="who"><b>小组长</b><span></span></div><ol><li>新朋友与基础栽培</li><li>罗马书第八章系列 · 教会系列</li><li>归纳式查经 · 小组系列</li><li class="x">小组经验 · 见习组长</li></ol></div>
  </div>
  <p class="small" style="margin-top:12px">这些课程的长度和次序，可以按教会的情况调整。修完课程是成为领袖的必要条件，而不是充分条件。领袖不是靠修完课程，而是靠成熟被兴起的。</p>
  <div class="grid g2" style="margin-top:26px">
    <div class="card"><div class="k">第17章 · 角色与职分</div><h4>“服事领袖某某长老”</h4><p>服事领袖和教会职分的标准不同。所以带领事工的人无论职分都称为“服事领袖”；当他们有职分时，就把角色放在前面、职分放在后面一同称呼。</p></div>
    <div class="card"><div class="k">第17章 · 选立长老</div><h4>教导、关怀、带领的人</h4><p>长老的三个任务，正对应查经带领者、小组长和服事领袖的角色。所以我建议要被选立为长老的人，先经历这三个角色——可是这经历绝不能成为通往职分的阶梯。</p></div>
  </div>
</div></section>` },
      { slug: 'principles', ch: '第18章', t: '带领栽培聚会的原则', one: '一周一本书、从整体到部分、保持焦点', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">第18章 · 带领栽培聚会的原则</div>
  <h3 class="t">书是工具</h3>
  <p class="lead">说明已经在书里了，组员也是读过才来的。所以带领栽培聚会的人不再把书讲一遍，而是用讨论问题引导谈话。</p>
  <div class="principles">
    <div><b>一周一本书</b><span>三本书的系列三周一起学完，五本书的系列五周学完。</span></div>
    <div><b>最低限度的预备</b><span>事先读完书，并回答书中所有的问题。</span></div>
    <div><b>从整体到部分</b><span>先显示整本书的脉络，再进入每一课。</span></div>
    <div><b>保持焦点的技巧</b><span>心中掌握这一课的逻辑地图，让分享不偏离方向。</span></div>
    <div><b>我们在教导时学得最好</b><span>让组员用自己的话说明所学的内容。</span></div>
    <div><b>不急躁的栽培</b><span>人是在一生中逐渐累积地被改变的。</span></div>
  </div>
</div></section>` },
      { slug: 'conclusion', ch: '结论', t: '当被栽培的人栽培别人时', one: '路线图绕成一个圆', html: (x) => `<section class="close"><div class="wrap">
  <div class="eyebrow">结论</div>
  <h3>当被栽培的人栽培别人时</h3>
  <p>Faith Builder门徒栽培路线图不是一条往一个方向走到尽头的路，而是一条绕成圆圈的路。</p>
  <div class="loop"><span>神所呼召的百姓</span><i>→</i><span>基督的门徒</span><i>→</i><span>被差遣的见证人</span><i>→</i><span>又一个新的人</span><i>↺</i></div>
  <p>并且这工作总是不从宏大的系统开始，而是从一个人开始。</p>
  <a class="btn red" style="margin-top:18px" href="${PLAY0}" target="_blank" rel="noopener">免费阅读本书</a>
  <a class="btn line" href="${x.L}vol000/">本书介绍</a>
</div></section>` },
    ] },
    { id: 'about', q: '介绍', qt: '宋政宪牧师 · Faith Builder出版社', leaves: [
      { slug: 'author', ch: '作者', t: `${AUTHOR} 牧师`, one: '信念、事奉经历，以及Faith Builder出版社的三个异象', html: (x) => `<section class="blk" id="about"><div class="wrap">
  <div class="eyebrow">作者介绍</div>
  <h3 class="t">${AUTHOR} 牧师</h3>
  <p class="lead">${AUTHOR}牧师是大韩耶稣教长老会（合同）按立的牧师，也是基督教文字事工机构Faith Builder出版社的负责人。他把撰写内容丰富、结构严谨、让信徒能事先深入阅读和默想、再一起讨论的“完整阅读式查经书”，以及帮助韩国教会和宣教地的教会建立自己的栽培系统，看作自己余生的使命。他已经以韩文、英文、日文、中文、阿拉伯文、西班牙文和波斯文电子书出版了${x.TOTAL.books}本查经书，以及它们的指南《${TITLE0}》。</p>
  <div class="grid g2" style="margin-top:26px">
    <div class="card creed">
      <h4 style="margin-top:0">在教义上</h4><p>他相信改革宗神学最能表达圣经的真理，所以尊重《威斯敏斯德信仰告白》以及大、小教理问答为教义标准。</p>
      <h4>在牧会上</h4><p>他相信教会是从世界被呼召出来的神的百姓，也是被差遣进入世界的基督的见证人，所以把栽培放在牧会的中心：把神的百姓训练成基督的门徒，并差派他们作世上的见证人。</p>
      <h4>作为传道人</h4><p>他相信圣经教导、责备、矫正信徒，使他们照着神所喜悦的义的标准生活，所以讲道时忠实地展开圣经中所包含的神的旨意。</p>
    </div>
    <div class="card">
      <h4>事奉经历</h4>
      <ul class="tl">
        <li>Faith Builder出版社负责人 · 清牧院（牧师进修机构）讲师 <span class="y">现在</span></li>
        <li>全州北门教会 主任牧师 <span class="y">2016–2024</span></li>
        <li>加拿大温哥华恩典韩人教会 灵命塑造与门徒栽培牧师 <span class="y">2010–2016</span></li>
        <li>泰安爱的教会 开拓牧师 <span class="y">2005–2010</span></li>
        <li>首尔爱的教会国际门徒训练院 咨询牧师 <span class="y">2002–2005</span></li>
        <li>首尔爱的教会 身心障碍事工部牧师 <span class="y">1999–2001</span></li>
      </ul>
      <h4 style="margin-top:22px">学历</h4>
      <ul class="tl">
        <li>总神大学神学研究院 道学硕士（M.Div.） <span class="y">1996</span></li>
        <li>首尔大学研究所 社会福祉学 修毕 <span class="y">1993</span></li>
        <li>首尔大学 社会福祉学系 毕业 <span class="y">1991</span></li>
      </ul>
    </div>
  </div>
  <div class="card" id="publisher" style="margin-top:18px;scroll-margin-top:80px">
    <div class="k">FAITH BUILDER出版社</div><h4>Faith Builder出版社的三个异象</h4>
    <div class="grid g3" style="margin-top:10px">
      <div><b>信心的建造者（Faith Builder）</b><p>帮助每一位信徒自己默想并查考真理的话语，建造一座不被世上任何潮流动摇的信仰之家。</p></div>
      <div><b>步伐的建造者（Pace Builder）</b><p>以经过验证的“完整查经书”作为牧师和平信徒领袖的伙伴，使他们能有系统地、持续地栽培信徒。</p></div>
      <div><b>国度的建造者（Kingdom Builder）</b><p>把书翻译成世界各国的语言，提供给跨文化宣教士，使宣教工场的当地领袖得到有系统的栽培。</p></div>
    </div>
  </div>
</div></section>` },
      { slug: 'consulting', ch: '栽培咨询', t: '栽培咨询', one: '在旁陪伴小教会和宣教工场的教会，使他们能自己建立信徒', html: (x) => `<section class="blk" id="consulting"><div class="wrap">
  <div class="eyebrow">栽培咨询</div>
  <h3 class="t">使教会能自己建立信徒</h3>
  <p class="lead">即使有好的教材，许多牧师和宣教士还是停在“在我们的教会里实际要怎么做？”这个问题面前。栽培咨询正是回答这个问题的事工：一起察看教会的处境，设计一个教会真正能持续运作的最基本栽培系统，并在旁陪伴，直到承担这系统的第一批同工被兴起。</p>
  <div class="grid g2" style="margin-top:24px">
    <div class="card"><div class="k">对象 ①</div><h4>建立教会的宣教士</h4><p>宣教士不只是传福音的人，最终也是建立教会、牧养教会的人。许多宣教士在传福音之后，卡在“现在要怎样建立这些人？”的问题上。Faith Builder的书也有英文、日文、中文、阿拉伯文和西班牙文版，所以我们帮助您把当地语言的书交给当地领袖，开始栽培。</p></div>
    <div class="card"><div class="k">对象 ②</div><h4>中小型教会的主任牧师</h4><p>在大多数教会里，一位牧师几乎独自承担讲道、探访和行政。这样的教会缺少的不是资料，而是时间和人。所以我们一起整理要放下什么、保留什么，并找出在已有的聚会上建立栽培的道路。</p></div>
  </div>
  <h4 style="font-size:21px;color:var(--navy);margin-top:40px">我们帮助什么</h4>
  <ol class="steps"><li><b>诊断</b> — 一起察看教会或工场的规模、现有的聚会和同工的情况。</li><li><b>设计</b> — 画出适合这间教会的最基本栽培系统：要放下什么，怎样在讲道分享小组上建立栽培，从路线图的哪里开始。</li><li><b>兴起</b> — 一起兴起承担这系统的头两三位栽培带领者。换句话说，帮助教会从牧师一人拉着走的栽培，转向信徒建立信徒的栽培。</li><li><b>检讨</b> — 按固定的间隔一起回顾进展，决定下一步。</li></ol>
  <h4 style="font-size:21px;color:var(--navy);margin-top:40px">我们可以这样帮助您</h4>
  <p style="margin-top:8px">这些方式不是一次全部进行。我们先听您的处境，再一起选择合适的方式开始。</p>
  <div class="grid g2" style="margin-top:14px"><div class="card"><div class="k">1</div><h4>栽培牧者</h4><p>透过一对一门徒训练、门徒训练和Faith Builder的书，直接栽培牧者；因为牧者自己要先被栽培，才能栽培信徒。</p></div><div class="card"><div class="k">2</div><h4>牧者研讨会</h4><p>分享为什么要栽培、要按什么次序教导什么，以及教会可以怎样开始，内容以《${TITLE0}》为基础。</p></div><div class="card"><div class="k">3</div><h4>平信徒栽培激励聚会</h4><p>用神的话分享信徒为什么需要接受栽培，以及藉着栽培会成长为怎样的人，帮助他们向栽培敞开心门，踏出第一步。</p></div><div class="card"><div class="k">4</div><h4>同行咨询</h4><p>与一间教会同行三到六个月，从诊断、设计，到训练第一批带领者和检讨。</p></div><div class="card"><div class="k">5</div><h4>线上咨询</h4><p>以线上方式进行，不受距离限制，宣教工场的教会和远方的教会都能参与。</p></div></div>
  <div class="card" style="margin-top:26px"><div class="k">费用</div><h4>以奉献同行的咨询</h4><p>栽培咨询不另订费用，而是以对Faith Builder事工的奉献来代替。无论是一次奉献或定期奉献，都可按教会和工场的情况决定。就像付上代价开始的学习会坚持到底，以奉献同行的咨询，也会成为双方更负责任的同行。而这些奉献也会再流向写作和翻译，用来建立别的教会。 <a href="${x.L}about/support/">关于奉献 →</a></p></div>
  <div style="margin-top:30px;text-align:center">
    <p class="lead">我们以电子邮件接受咨询和询问。请简单写下教会（或工场）的情况和您的问题。</p>
    <a class="btn red" style="margin-top:12px" href="mailto:faithbuilder.kr@gmail.com?subject=${encodeURIComponent('栽培咨询')}">faithbuilder.kr@gmail.com</a>
    <a class="btn ghost" href="${x.L}what/roadmap/">看路线图</a>
  </div>
</div></section>` },
      { slug: 'sermons', ch: '讲道', t: '讲道', one: '在YouTube上听讲道（韩文）', html: () => `<section class="blk alt" id="sermons"><div class="wrap">
  <div class="eyebrow">讲道</div>
  <h3 class="t">讲道</h3>
  <p class="lead">宋牧师的讲道以韩文发布在YouTube上。YouTube的自动字幕和翻译功能可以帮助您跟上内容。</p>
  <div class="ser">
    <a href="https://www.youtube.com/watch?v=NX4t3tH9iuo" target="_blank" rel="noopener"><small>马太福音16:16–19</small><b>解读马太福音中的八福</b></a>
    <a href="https://www.youtube.com/watch?v=fviRtssOEtY" target="_blank" rel="noopener"><small>利未记11:45</small><b>从利未记学习圣洁</b></a>
    <a href="https://www.youtube.com/watch?v=9CMIhR2zsW8" target="_blank" rel="noopener"><small>创世记22:2 · 以弗所书6:4 · 马太福音7:11</small><b>仍在学作父母</b></a>
  </div>
  <a class="btn navy" style="margin-top:22px" href="https://youtube.com/@pastor.song-f3h" target="_blank" rel="noopener">在YouTube上看更多讲道</a>
</div></section>` },
      { slug: 'support', ch: '支持', t: '与我们同工', one: '祷告、阅读、分享，以及支持翻译', html: (x) => `<section class="blk" id="support"><div class="wrap">
  <div class="eyebrow">支持</div>
  <h3 class="t">与我们同工</h3>
  <p class="lead">Faith Builder出版社是一个基督教文字事工机构。我们正把书翻译成宣教工场的语言，使当地领袖能用神的话被栽培。您的奉献将用于写作与研究、电子书制作、宣教工场的翻译，以及将来的纸本出版。</p>
  <div class="card" style="margin-top:24px;border:2px solid var(--gold)">
    <div class="k">PAYPAL</div>
    <h4 style="font-size:23px;margin-top:6px">透过PayPal线上奉献</h4>
    <p>您可以用PayPal帐户或信用卡、签帐卡奉献，金额可自行填写。</p>
    <a class="btn red" style="margin-top:14px" href="https://www.paypal.com/ncp/payment/T4XE4A389NQGY" target="_blank" rel="noopener">透过PayPal奉献</a>
    <p class="small" style="margin-top:12px">Faith Builder出版社是在韩国登记的出版社，因此奉献不能用于抵税。若想奉献较大金额或以银行汇款，请写信给我们。</p>
  </div>
  <div class="card" id="members" style="margin-top:18px;scroll-margin-top:80px"><div class="k">年度支持会员</div><h4>成为年度支持会员</h4><p>我们招募每年与这事工同行的支持会员，个人和教会都可以加入。每年一次透过PayPal奉献您所定的金额，再用电子邮件告诉我们您的姓名（或教会名称）。我们会寄给您新书出版的消息和代祷事项，并每年一次报告事工。</p></div>
  <div class="grid g3" style="margin-top:18px"><div class="card"><div class="k">祷告</div><h4>为这事工祷告</h4><p>请祷告，使这些书帮助教会和宣教士把信徒建立成基督的门徒和见证人。</p></div><div class="card"><div class="k">阅读与分享</div><h4>阅读并传给别人</h4><p>请阅读这些书、在您的小组中使用，并告诉可能需要它们的牧师和宣教士。</p></div><div class="card"><div class="k">咨询</div><h4>栽培咨询</h4><p>接受咨询的教会和宣教士，按各自的情况以一次或定期的奉献支持这事工。 <a href="${x.L}about/consulting/">看栽培咨询 →</a></p></div></div>
  <p class="lead" style="margin-top:22px">联络： <a href="mailto:faithbuilder.kr@gmail.com"><b>faithbuilder.kr@gmail.com</b></a></p>
</div></section>` },
      { slug: 'contact', ch: '联络', t: '找书与联络', one: '怎样找到这些书；在您的教会中使用', html: () => `<section class="blk alt" id="contact"><div class="wrap">
  <div class="eyebrow">联络</div>
  <h3 class="t">找书与联络</h3>
  <div class="grid g2">
    <div class="card"><h4>怎样找到这些书</h4><p>Faith Builder的书以电子书形式发行。</p>
      <ol style="margin:10px 0 0;padding-left:22px;font-size:16px"><li>打开Play商店或Google Play图书。</li><li>搜寻<b>${AUTHOR}</b>。</li><li>在“图书”分页中查看所有的书。</li></ol>
      <a class="btn navy" style="margin-top:14px" href="${PLAY_ALL}" target="_blank" rel="noopener">在Google Play图书查看全部</a></div>
    <div class="card"><h4>在教会或宣教工场使用这些书</h4><p>如果您想在教会或宣教工场使用这些书，或想询问翻译与合作的事，请写信给我们。</p>
      <p style="margin-top:12px;font-size:18px"><a href="mailto:faithbuilder.kr@gmail.com"><b>faithbuilder.kr@gmail.com</b></a></p></div>
  </div>
</div></section>` },
    ] },
  ],

  vol0Body: (x) => `
<section class="blk"><div class="wrap">
  <div class="eyebrow">关于这本书</div>
  <h3 class="t">地图，以及走这条路的理由</h3>
  <p class="lead">Faith Builder出版社从新朋友课程到高级课程，已经出版了${x.TOTAL.books}本书，并在每本书的最后收录了“Faith Builder门徒栽培路线图”，显示哪些书属于哪个课程。可是路线图只是一张地图，不能说明我们为什么要走这条路。教会要建立信徒，不只需要知道地图，也需要知道走这条路的理由。《${TITLE0}》正是为了说明这些理由而写的。</p>
  <div class="areas">
    <div class="area e"><b>与基督相遇</b><small>新朋友课程</small></div>
    <div class="area g"><b>在基督里成长</b><small>基础栽培 · 中级</small></div>
    <div class="area r"><b>使人作门徒</b><small>高级课程</small></div>
  </div>
  <p class="lead" style="margin-top:20px">栽培不是改变人的技术。它是当圣灵把一个人塑造成基督的形像时，教会用神的话和生活与他同行。</p>
</div></section>
<section class="blk alt"><div class="wrap">
  <div class="eyebrow">本书的结构</div>
  <h3 class="t">为什么、栽培什么、怎样栽培</h3>
  <div class="grid g3" style="margin-top:14px">
    <a class="card" style="text-decoration:none" href="${x.L}why/"><div class="k">第一部 · 第1–6章</div><h4>教会为什么必须使人作门徒？</h4><p>在教会论——从世界被呼召出来的神的百姓、被差遣进入世界的基督的见证人——以及神对每一位信徒的心意中，找到原因。</p></a>
    <a class="card" style="text-decoration:none" href="${x.L}what/"><div class="k">第二部 · 第7–14章</div><h4>我们应当教导什么，按什么次序教导？</h4><p>重新定义栽培，画出成长蓝图，并说明建立在相遇、成长、繁衍三个领域上的四个课程。</p></a>
    <a class="card" style="text-decoration:none" href="${x.L}how/"><div class="k">第三部 · 第15–18章</div><h4>路线图要怎样应用？</h4><p>提出最基本的栽培系统，以及兴起运作它的服事领袖、查经带领者和小组长的方法。</p></a>
  </div>
</div></section>`,
  vol0Who: (x) => `
<section class="blk"><div class="wrap">
  <div class="eyebrow">这本书是为谁写的</div>
  <h3 class="t">谁应该读这本书</h3>
  <div class="grid g3" style="margin-top:14px">
    <div class="card"><h4>牧师和宣教士</h4><p>从教会论出发，说明栽培为什么是教会的本质，并帮助您建立适合教会或工场规模与处境的最基本栽培系统。</p></div>
    <div class="card"><h4>平信徒领袖</h4><p>说明服事领袖、查经带领者和小组长各自怎样被预备，以及怎样带领栽培聚会。</p></div>
    <div class="card"><h4>正在学习这些书的信徒</h4><p>知道自己站在哪里、接下来要学什么，学习的目的就会变得清楚。附录收录了全部79本书的目录。</p></div>
  </div>
  <div style="margin-top:30px;text-align:center">
    <a class="btn red" href="${PLAY0}" target="_blank" rel="noopener">在Google Play图书免费阅读</a>
    <a class="btn ghost" href="${x.L}what/roadmap/">看79本书的路线图</a>
  </div>
</div></section>`,
};
