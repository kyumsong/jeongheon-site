import { readFileSync } from 'node:fs';
// 日本語ページ。書名と目次は site-data/ja.json(日本語版 VOL.000 の付録から)にあります。
const TITLE0 = 'フェイスビルダー育成の道';
const SUB0 = 'なぜ、何を、どのように育成するのか';
const AUTHOR = 'ソン・ジョンホン';
const play = (t) => 'https://play.google.com/store/search?q=' + encodeURIComponent(AUTHOR + ' ' + t) + '&c=books';
const PLAY_ALL = 'https://play.google.com/store/search?q=' + encodeURIComponent(AUTHOR) + '&c=books';
// 구글 플레이 책·시리즈 주소(id)는 site-data/play.json 에 있습니다.
const PLAYD = JSON.parse(readFileSync(new URL('../site-data/play.json', import.meta.url), 'utf8')).ja;
const PLAY0 = 'https://play.google.com/store/books/details?id=' + PLAYD.books['000'];

export default {
  code: 'ja', prefix: 'ja/', htmlLang: 'ja', locale: 'ja_JP', label: '日本語',
  siteName: 'ソン・ジョンホン牧師 · フェイスビルダー出版社',
  fonts: 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;600;700&family=Noto+Serif+JP:wght@600;700&display=swap',
  sans: "'Noto Sans JP',system-ui,sans-serif", serif: "'Noto Serif JP',serif",
  css: `body{word-break:normal;line-break:strict;overflow-wrap:anywhere}.qs a{grid-template-columns:128px 1fr 24px}.qs b{font-size:25px}@media (max-width:860px){.qs a{grid-template-columns:96px 1fr 18px}.qs b{font-size:19px}}`,
  og: 'og-ja.jpg', cover: 'covers/ja-vol000.jpg', coverH: 1024,
  title0: TITLE0, title0Html: 'フェイスビルダー<br>育成の道', sub0: SUB0, play0: PLAY0, play,
  bookRef: (v, t) => `VOL.${v}『${t}』`,
  bookTitle: (t) => `『${t}』`,
  countBooks: (n) => `${n}冊`,
  courseMeta: (s, b) => `${s}シリーズ · ${b}冊 · 各巻の〔目次を見る〕を押すと、章の題が開きます`,
  courseBookNote: (id, x) => `このコースがロードマップ全体の中でどこに位置しているかは、『${TITLE0}』${({ newcomer: '10章', basic: '11–12章', intermediate: '13章', advanced: '14章' })[id]}で詳しく説明しています。<a href="${x.L}vol000/" style="color:var(--gold-l)">本の紹介を見る →</a>`,
  ui: {
    consultBtn: '育成コンサルティングで教会に仕えます', consultSub: '小さな教会と宣教地の教会が自ら信徒を育てられるよう、そばで支えます',
    whoName: 'ソン・ジョンホン牧師', whoPub: 'フェイスビルダー出版社',
    brand: 'ソン・ジョンホン牧師', brandShort: 'ソン牧師', navBook: '本の紹介', navAbout: '紹介', navSupport: '支援', home: 'ホーム', firstScreen: '最初の画面へ',
    next: '次へ', prev: '前へ', toList: '一覧へ', who: 'ソン・ジョンホン牧師 · フェイスビルダー出版社', free: '無料',
    kicker: 'VOL.000 · 牧師とリーダーのための手引き', readFree: 'Google Play ブックスで無料で読む', bookIntro: '本の紹介と目次', aboutLink: '著者紹介',
    courseGo: 'コースと目次を見る', roadmap: 'フェイスビルダー育成ロードマップ', roadmapAll: 'ロードマップ全体を見る',
    seriesAll: 'シリーズを見る', tocShow: '目次を見る', buy: 'Google Play ブックス', vol0Kicker: 'VOL.000 · 本の紹介',
    byline: `${AUTHOR} 著 · フェイスビルダー出版社<br>付録 · 79冊すべての目次を収録`, browseFirst: 'まずこのサイトで見てみる',
    tocTitle: '目次', tocHint: '章の題を押すと、節の題が開きます', appendixN: '付録', appendixT: '79冊の本ごとの目次',
  },
  booksUi: {
    nav: '本の一覧', title: 'フェイスビルダーの本', all: '本の一覧へ',
    sub: (T) => `コース別に見る${T.books}冊`,
    lead: (T) => `新来会者コースから上級コースまで、フェイスビルダーの本${T.books}冊をコース別にまとめました。コースを押すと、シリーズと本、本ごとの目次をご覧になれます。`,
    note: (x) => `それぞれのコースがなぜその位置にあるのかは、<a href="${x.L}what/roadmap/">育成ロードマップ</a>で説明しています。`,
    introBtn: 'フェイスビルダーの本を見る', introSub: (T) => `新来会者コースから上級コースまで${T.books}冊`,
    where: (x, id, name) => `これらの本がロードマップのどこに位置しているかを見る → <a href="${x.L}roadmap/${id}/" style="color:var(--gold-l)">${name}</a>`,
    groups: { newcomer: '新来会者コース', basic: '基礎コース', doctrine: '中級コース・教理', passages: '中級コース・主要な箇所', inner: '中級コース・内面', advanced: '上級コース・リーダー訓練' },
  },
  meta: {
    indexTitle: `${TITLE0} | ソン・ジョンホン牧師 · フェイスビルダー出版社`,
    indexDesc: (T) => `『${TITLE0}』――${SUB0}。フェイスビルダーの学びの本${T.books}冊の育成ロードマップと成長の青写真。Google Play ブックスで無料で読めます。`,
    vol0Title: `『${TITLE0}』――${SUB0} | フェイスビルダー出版社`,
    vol0Desc: `VOL.000『${TITLE0}』――${SUB0}。牧師とリーダーのための手引き。${AUTHOR} 著。Google Play ブックスで無料で読めます。付録に79冊すべての目次を収録。`,
  },
  footer: () => `
  <div><b style="color:#fff">フェイスビルダー出版社</b>(Faith Builder Press) · 代表 ${AUTHOR}牧師</div>
  <div>お問い合わせ <a href="mailto:faithbuilder.kr@gmail.com">faithbuilder.kr@gmail.com</a></div>
  <div>すべての本は <a href="${PLAY_ALL}" target="_blank" rel="noopener">Google Play ブックス</a>で電子書籍としてお読みいただけます。韓国語版・英語版・中国語版・アラビア語版・スペイン語版も出ています。</div>`,

  course: {
    newcomer: { name: '新来会者コース', area: 'キリストとの出会い', short: '福音の前に立ってイエス様に出会い、教会に根づくためのコースです。',
      lead: '福音の前に立ってイエス様に出会い、教会に根づくためのコースです。',
      note: '初めて信じる方は二冊とも学び、ほかの教会から来られた方は『福音の上に立つ』を学びます。新来会者シリーズと基礎シリーズは、コースを終えた後も、新しく来られた方に仕えるときや、ほかの人を育成するときに、もう一度開いてみるとよいでしょう。' },
    basic: { name: '基礎コース', area: 'キリストのうちでの成長 ①', short: 'キリストと結び合わされた人として根を下ろすコースです。',
      lead: 'キリストと結び合わされた人として根を下ろすコースです。第1部では、キリストと結び合わされた人のアイデンティティと、キリストと共に歩み、キリストに似ていく生き方を学びます。第2部では、教会が世代を超えて受け継いできた信仰の遺産である使徒信条、聖礼典、十戒、主の祈りを学びます。言い換えれば、キリストと結び合わされた人が何を信じ、どのような恵みの手段によって成長し、どのように生き、どのように祈るのかを学びながら、第1部の結合と歩みと似ていくことを、さらに深く固めます。',
      partNames: ['第1部 · 基礎', '第2部 · 信仰の遺産'],
      partIntros: ['キリストとの結合、キリストと共に歩むこと、キリストに似ていくこと――成長の全体像を描く三冊です。育成リーダーと一人から三人ほどのメンバーが、一課ずつ共に学びます。',
        '使徒信条・聖礼典・十戒・主の祈りは、ある一つの教派や時代のものではなく、教会が世代を超えて共に守ってきた信仰の基本です。宗教改革者ルターとカルヴァンも、信徒を教えるとき、教理問答の中心にこの四つを置きました。ところが私たちは、礼拝のたびにこれを唱え、行いながらも、その意味を十分に学んできませんでした。言い換えれば、すでに受け取った遺産を、きちんと開いてみなかったのです。そこで第2部では、教会が受け継いできたこの遺産を、もう一度学びます。'] },
    intermediate: { name: '中級コース', area: 'キリストのうちでの成長 ②', short: '聖書全体のメッセージと教理を体系的に学ぶコースです。',
      lead: '聖書全体のメッセージと教理を体系的に学ぶコースです。基礎コースで出会った真理を、聖書全体の流れと教理の体系の中で、さらに深く理解するようになります。第1部「教理」で聖書を読む枠組みを立て、第2部「主要な箇所」で聖書の中心的な箇所を深く読み、第3部「内面」で自分の心を福音によって取り扱います。',
      partNames: ['第1部 · 教理', '第2部 · 主要な箇所', '第3部 · 内面'],
      partIntros: ['聖書論から神の国まで、七つのシリーズ二十五冊を順に学びます。原福音シリーズを神を知るシリーズの次に置くのは、神がどのような方かを学んだ後で、罪とは何か、なぜイエス・キリストが来られなければならなかったのかを、創世記3章の原福音から確かめるためです。',
        '第1部「教理」で立てた枠組みによって、聖書の主要な箇所を深く読みます。第1部の最後のシリーズである神の国シリーズは、神の国と神の義を求める生き方で終わります。山上の説教は、まさにその生き方をイエス様ご自身が教えられたみことばであり、その中心に「まず神の国と神の義とを求めなさい」(マタイ6:33)があります。言い換えれば、第1部で教理として学んだ神の国を、第2部ではイエス様の説教によってもう一度学ぶのです。',
        '第1部の教理と第2部の箇所で学んだ真理によって、自分の心をのぞき込みます。ゴリアテを倒せシリーズの最後の巻はサウル――すべてを持っていながら立ち返らなかった心――で終わり、内なるサウルと向き合うシリーズは、まさにそのサウルから始まります。こうして明らかになる心の奥底には断罪感と傷があるため、自由と癒やしシリーズは、それを義認とキリストとの結合の福音によって直接取り扱います。'] },
    advanced: { name: '上級コース', sub: 'リーダー訓練', area: '再生産――ほかの人を建て上げる人', short: 'ほかの人を建て上げるリーダーとして訓練されるコースです。',
      lead: 'ほかの人を建て上げるリーダーとして訓練されるコースです。まず、ローマ人への手紙8章シリーズで、仕える人がだれであり、どのような力によって仕えるのかを確かめます。言い換えれば、キリストにある者、御霊に従う者、神の子どもというアイデンティティの上に立ちます。続いて、教会シリーズで仕える共同体が何であるかを知り、帰納的聖書研究シリーズでみことばを自分で研究する方法を身につけ、小グループシリーズで人を導く方法を学びます。',
      note: '上級コースの四つのシリーズは、ローマ人への手紙8章シリーズから小グループシリーズまで、順に学びます。' },
  },

  bp: {
    aria: 'フェイスビルダー成長の青写真', short: '成長の青写真',
    note: '左:その段階で形づくられるアイデンティティ · 右:結合によって受ける身分 · 枠を押すと説明が出ます',
    panelK: '8章 · フェイスビルダー成長の青写真', panelT: '育成によって建て上げられる人',
    panelD: '育成ロードマップが、教会が信徒をどの道に導くのかを示す地図だとすれば、成長の青写真は、その道を歩む信徒の内で何が起こり、信徒を通して何が起こるのかを示す設計図です。図の枠を一つずつ押してみてください。',
    refLabel: '聖書 · ', booksLabel: '本 · ',
    nodes: {
      grace: { k: '土台', t: '恵み', sub: '神がまず召し、最後まで導かれる', d: 'すべての土台は恵みです。私たちが先に神を求めたのではありません。神がまず私たちを召し、最後まで導いてくださいます。だから、青写真のいちばん上に恵みを置きました。その下のすべての段階は、恵みの上に建てられます。' },
      faith: { k: '通り道', t: '信仰', sub: '聖霊によってキリストと結び合わされる · 相互内住', d: 'その恵みを受け取る通り道が信仰です。信仰は救いの原因ではなく、通り道です。そして信仰は、キリストを私の内に迎え入れることであると同時に、私がキリストの内に入ることです。これを相互内住と言います。言い換えれば、信仰によって起こることの本質は、聖霊によってキリストと結び合わされることです。', ref: 'エペソ2:8', books: ['003'] },
      union: { k: '第一', t: 'キリストとの結合', sub: '義認 · 聖化の始まり · 所属としての主権', d: 'ぶどうの木に枝がつながっているように、私たちはキリストの内におり、キリストは私たちの内におられます。キリストの死と復活が私の死と復活となるので、私たちは義と認められます(義認)。しかし義認は終わりではなく、聖化の始まりです。また、結び合わされた人は、キリストの主権の下に移されます。これを所属としての主権と呼ぶことができます。', ref: 'ヨハネ15:5 · コロサイ1:13', books: ['003'] },
      walk: { k: '第二', t: 'キリストと共に歩むこと', sub: '聖化の根 · 支配を受ける生き方としての主権', d: '聖霊が私の内におられることがそのまま結合なので、結び合わされたその瞬間から、共に歩むことが始まります。キリストと共に歩むとは、キリストが聖霊によって日々私を治め、私がその方を人生の主として認める生き方です。これを、支配を受ける生き方としての主権と呼ぶことができ、この主権を認めることが聖化の根です。こうして、デボーションと交わりと伝道によって、神と兄弟姉妹と隣人と親しい関係を結ぶようになります。', books: ['004'] },
      image: { k: '第三', t: 'キリストの似姿', sub: '聖化の実 · キリストのように生きる', d: '主として迎えた方の支配を受ける人は、その方に似ていきます。神を知り、誘惑に打ち勝ち、従い、仕える生き方です。これが聖化の実です。しかし身分は結合によってすでに与えられており、実はその身分の上で生涯をかけて育っていきます。言い換えれば、結合は身分の問題であり、似姿は成熟の問題です。', ref: '第二コリント3:18', books: ['005'] },
      real: { k: '使命 ①', t: '神の国の実現', sub: '生き方によって、自分が属する場所で', d: '自分が属している教会、家庭、職場、学校、社会に神の御心が行われることです。こうして、神の国がどのような国であるかを世に示します。実現は主に生き方によってなされます。そして、実現された生き方が拡張の扉を開きます。', ref: 'マタイ6:10 · マタイ5:16' },
      expand: { k: '使命 ②', t: '神の国の拡張', sub: '生き方と福音のことばによって、隣人へ', d: 'まだ神の国の外にいる隣人を神の国へ招き、その人が新しい神の民となることです。実現が自分の属する場所に向かうものだとすれば、拡張はまだ神の国の外にいる人に向かいます。そして拡張は、生き方と福音のことばによってなされます。', ref: 'マタイ28:19' },
      end: { k: '目的地', t: '神の国の完成に向かって', sub: 'キリストの満ちみちた徳の高さにまで', d: 'この旅路のすべては、一つの目的地に向かっています。私たちがキリストの満ちみちた徳の高さにまで至る日、すなわち神の国が完成する日です。その日まで、私たちは完成した人ではなく、建て上げられていく人です。そして使命の現場で自分の限界と罪深さに再び向き合うたびに、私たちはキリストの支配の前にもう一度立ち返ります。', ref: 'エペソ4:13' },
      xn: { k: 'アイデンティティ', t: 'クリスチャン', sub: 'キリストに属する人', d: 'キリストと結び合わされた人がクリスチャンです。その名のとおり、キリストに属する人です。言い換えれば、クリスチャンとは、世から召し出されてキリストに属する神の民です。教会の第一の顔、すなわち召された神の民の一人です。', ref: '第一ペテロ2:9' },
      dis: { k: 'アイデンティティ', t: 'キリストの弟子', sub: '従い、学び、似ていく人', d: 'キリストと共に歩み、その方に似ていく人がキリストの弟子です。弟子とは、師に従って学び、ついには師に似ていく人です。クリスチャンという身分は一度で与えられますが、弟子と証人は生涯をかけて成長していきます。', ref: 'マタイ28:20' },
      wit: { k: 'アイデンティティ', t: 'キリストの証人', sub: '遣わされた人', d: '使命を担う人がキリストの証人です。証人とは、生き方によって神の国を示し、生き方とことばによって隣人を神の国へ招く人です。そして証人となるためには、まず弟子として成長しなければなりません。キリストに似ていかない人は、キリストを示すことも伝えることもできないからです。', ref: '使徒1:8' },
      nw: { k: '結合によって受ける身分', t: '新しい身分', sub: '神の子ども · 聖霊の宮 · キリストのからだの肢体', d: '神の御子と結び合わされたので神の子どもとなり、聖霊が私の内におられるので聖霊の宮となり、キリストのからだにつながったのでキリストの肢体となります。この三つの身分は、どれも結合の異なる顔です。そして身分は一度で与えられ、私たちの状況によって揺らぐことはありません。', ref: 'ガラテヤ4:6 · 第一コリント6:19 · 第一コリント12:27' },
    },
  },

  parts: [
    { id: 'why', q: 'なぜ', qt: '教会は、なぜ弟子を作らなければならないのか', head: () => `<div class="parthead" id="why"><div class="wrap">
  <div class="q">なぜ</div>
  <h2>教会は、なぜ弟子を作らなければならないのか</h2>
  <p>育成は、教会がしてもしなくてもよいプログラムではなく、教会が教会であるために必ずしなければならない働きです。この本は、その根拠を二つの場所に見いだします。教会に対する神の御心と、信徒一人ひとりに対する神の御心です。</p>
  <span class="ch">第1部 · 1–6章</span>
</div></div>`, leaves: [
      { slug: 'church', ch: '1–4章', t: '教会の三つの顔', one: '召された民、遣わされた証人、弟子を訓練する共同体', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">1–4章 · 教会に対する神の御心</div>
  <h3 class="t">教会の三つの顔</h3>
  <p class="lead">育成がなぜ必要なのかは、教会のプログラムではなく、教会論に見いださなければなりません。教会が何であるかによって、教会が何をしなければならないかが決まるからです。そして、教会には三つの顔があります。</p>
  <div class="grid g3" style="margin-top:24px">
    <div class="card face"><div class="k">教会の特権 · 1章</div><h4>世から召し出された<br>神の民</h4><p>教会は召しから始まります。神は私たちを世から召し出し、ご自分の民とされました。</p></div>
    <div class="card face f2"><div class="k">教会の使命 · 2–3章</div><h4>世へと遣わされた<br>キリストの証人</h4><p>ところが神は、召した民を再び世へと遣わされました。証人とは、口で伝え、生き方によってキリストを示す人です。</p></div>
    <div class="card face f3"><div class="k">教会の働き · 4章</div><h4>神の民をキリストの弟子として<br>訓練する共同体</h4><p>証人となるためには、弟子として訓練され、聖霊の支配の下に置かれなければなりません。だから教会は、信徒を弟子として訓練します。</p></div>
  </div>
  <div class="bridge">言い換えれば、召された民が遣わされた証人となるためには、その間をつなぐ訓練が必ずなければなりません。教会論を正しく理解すると、育成は教会にとって選択ではなく、教会の本質となります。</div>
</div></section>` },
      { slug: 'believer', ch: '5章', t: '信徒一人ひとりに対する神の御心', one: '生まれたままにとどまらず、成長する', html: () => `<section class="blk alt"><div class="wrap">
  <div class="eyebrow">5章 · 信徒一人ひとりに対する神の御心</div>
  <h3 class="t">生まれたままにとどまらず、成長する</h3>
  <p class="lead">しかし、育成の根拠は教会論だけにあるのではありません。神は教会全体に対してだけでなく、その教会を形づくる信徒一人ひとりに対しても御心を抱いておられます。生まれたばかりの乳飲み子が乳を飲んで育たなければならないように、信仰によって新しく生まれたことは、信仰生活の終わりではなく始まりです(第一ペテロ2:2)。</p>
  <ol class="steps">
    <li>信徒は、<b>みことばを糧とし、聖霊に導かれて</b>成長します。</li>
    <li>こうして成長する信徒は、<b>キリストと共に歩み、キリストに似ていきます。</b></li>
    <li>キリストに似ていく信徒が、<b>世の中でキリストの弟子となり、証人</b>となります。</li>
  </ol>
  <div class="bridge">しかし今日、生まれたけれども成長しなかったクリスチャンが多くいます。信徒が成長しなければ、教会は世にキリストを示すことができません。言い換えれば、信徒一人ひとりの成長を願われる神の御心と、教会を世へ遣わそうとされる神の御心は、結局一つの御心なのです。</div>
</div></section>` },
      { slug: 'training', ch: '6章', t: 'どのように訓練するのか', one: '説教の限界を越えて、少人数の集まりと読む本で', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">6章 · どのように訓練するのか</div>
  <h3 class="t">説教から小グループへ、小グループから生活へ</h3>
  <p class="lead">訓練はプログラムではなく生活全体の中で起こり、私たちを訓練されるのは聖霊です。だから説教が大切です。しかし説教だけでは、一人ひとりの生活を取り扱うことは難しいのです。この限界を越えるためには、次のことが必要です。</p>
  <div class="grid g3" style="margin-top:22px">
    <div class="card"><div class="k">少人数の集まり</div><h4>共に集まって育成される</h4><p>少人数が共に集まってみことばを分かち合ってこそ、そのみことばが一人ひとりの生活に根を下ろします。</p></div>
    <div class="card"><div class="k">読む本</div><h4>読んで話し合う本</h4><p>メンバーが前もって本を読んで学んでくれば、育成リーダーは話し合いの問いで会話を導くだけでよいのです。普通の信徒リーダーでも導くことができます。</p></div>
    <div class="card"><div class="k">教会の予定</div><h4>育成のための時間</h4><p>公の礼拝を中心にした予定では、育成する時間がありません。育成が本質であるなら、教会の予定がそれに合わせて変わらなければなりません。</p></div>
  </div>
  <div class="bridge">だから教会は、生活の中で訓練が起こるように、<b>最小限の育成の仕組み</b>を持たなければなりません。では、何を、どのような順序で教えるべきでしょうか。</div>
</div></section>` },
    ] },
    { id: 'what', q: '何を', qt: '何を、どのような順序で教えるべきか', head: () => `<div class="parthead" id="what"><div class="wrap">
  <div class="q">何を</div>
  <h2>何を、どのような順序で教えるべきか</h2>
  <p>イエス様は「あなたがたに命じておいたいっさいのことを守るように教えよ」(マタイ28:20)と言われました。その「いっさいのこと」の中には、少なくとも三つの領域があります。そして、その三つの領域が、成長の青写真と育成ロードマップになります。</p>
  <span class="ch">第2部 · 7–14章</span>
</div></div>`, leaves: [
      { slug: 'nurture', ch: '7章', t: '育成とは何か', one: '命じられたいっさいのことの三つの領域――出会い・成長・再生産', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">7章 · 育成とは何か</div>
  <h3 class="t">命じられたいっさいのことの三つの領域</h3>
  <p class="lead">イエス様が弟子たちと共になさったことが育成です。そして、その内容はイエス様が命じられたいっさいのことです。弟子となることにとどまらず、弟子を作ることまでが、その中に含まれています。</p>
  <div class="areas">
    <div class="area e"><b>キリストとの出会い</b><span>Encounter</span><small>新来会者コース</small></div>
    <div class="area g"><b>キリストのうちでの成長</b><span>Growth</span><small>基礎コース · 中級コース</small></div>
    <div class="area r"><b>弟子を作る再生産</b><span>Reproduction</span><small>上級コース</small></div>
  </div>
</div></section>` },
      { slug: 'blueprint', ch: '8章', t: '成長の青写真', one: '育成によって建て上げられる人――押すと説明が開く図', html: (x) => `<section class="blk alt" id="blueprint"><div class="wrap">
  <div class="eyebrow">8章 · フェイスビルダー成長の青写真</div>
  <h3 class="t">育成によって建て上げられる人</h3>
  <p class="lead">育成の目標は、キリストとの結合、キリストと共に歩むこと、キリストの似姿という三つのことばにまとめられます。では、そのように成長していく人はどのような人になり、何のために生きるのでしょうか。その答えを、第1部の教会論と重ねて一枚の絵に描いたのが、成長の青写真です。</p>
  ${x.blueprint()}
  <div class="bridge">言い換えれば、成長の青写真は、教会の三つの顔が信徒一人の内で実現していく姿です。クリスチャンは召された神の民の一人であり、弟子と証人は、教会が訓練し、遣わすその人の姿です。では、教会はこの人を、どのような道で建て上げていくのでしょうか。その道が育成ロードマップです。</div>
</div></section>` },
      { slug: 'roadmap', ch: '9–14章', t: '育成ロードマップ', one: '四つのコース · 21シリーズ · 79冊、コースごとに本の目次', html: (x) => `<section class="blk" id="roadmap"><div class="wrap">
  <div class="eyebrow">9–14章 · フェイスビルダー育成ロードマップ</div>
  <h3 class="t">三つの領域、四つのコース · ${x.TOTAL.series}シリーズ · ${x.TOTAL.books}冊</h3>
  <p class="lead">出会い・成長・再生産の三つの領域が、ロードマップの四つのコースになります。第二の領域であるキリストのうちでの成長を、基礎コースと中級コースに分けたからです。基礎コースは成長の全体像をまず示し、中級コースはその全体像をさらに深く、具体的に学ばせます。</p>
  <div class="grid g2" style="margin-top:24px">${x.courseCards()}</div>
  <p class="small" style="margin-top:16px">ロードマップを進むほど、重心は知識から生活へ、私からほかの人へと移っていきます。各コースのページで本の〔目次を見る〕を押すと、各巻の章の題をご覧になれます。日本語版・韓国語版・英語版・中国語版・アラビア語版・スペイン語版は、すべて同じVOL番号を使っています。</p>

  <h4 id="where" style="font-size:21px;color:var(--navy);margin-top:40px;scroll-margin-top:80px">私は今、どこに立っているのでしょう?</h4>
  <div class="where">
    <a href="${x.L}roadmap/newcomer/"><b>初めて教会に来ました</b><span>新来会者コース · 『福音の前に立つ』から</span></a>
    <a href="${x.L}roadmap/newcomer/#v002"><b>ほかの教会から来ました</b><span>新来会者コース · 『福音の上に立つ』</span></a>
    <a href="${x.L}roadmap/basic/"><b>新来会者コースを終えました</b><span>基礎コース · 基礎シリーズから</span></a>
    <a href="${x.L}roadmap/intermediate/"><b>基礎コースを終えました</b><span>中級コース · 聖書シリーズから</span></a>
    <a href="${x.L}roadmap/advanced/"><b>リーダーとして仕えたい</b><span>上級コース · ローマ人への手紙8章シリーズから</span></a>
  </div>
</div></section>` },
    ] },
    { id: 'how', q: 'どのように', qt: 'ロードマップを教会の中でどのように当てはめるべきか', head: () => `<div class="parthead" id="how"><div class="wrap">
  <div class="q">どのように</div>
  <h2>ロードマップを教会の中でどのように当てはめるべきか</h2>
  <p>第3部は、育成の仕組みを教会の運営の仕組みとどのように結び合わせるかについて、長く考え抜いた末にたどり着いた仮の結論です。唯一の正解だと言い張るものではなく、同じ道を歩む同労の牧師たちと後輩の牧師たちに差し出す、一つの提案です。</p>
  <span class="ch">第3部 · 15–18章</span>
</div></div>`, leaves: [
      { slug: 'system', ch: '15章', t: '最小限の育成の仕組み', one: 'まず空けて、説教分かち合いの小グループの上に育成の小グループを', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">15章 · 最小限の育成の仕組み</div>
  <h3 class="t">満たす前に、空けなければならない</h3>
  <p class="lead">多くの教会は、これまでの礼拝や集まりや行事をそのままにして、育成のコースをもう一つ上乗せしようとします。しかし、何かを減らしてこそ、新しいことをする余地が生まれます。その上で、すべての教会がすべてを持つ必要はありませんが、必ず持たなければならない最小限があります。</p>
  <div class="grid g2" style="margin-top:22px">
    <div class="card"><div class="k">最も基本的な小グループ</div><h4>説教分かち合いの小グループ</h4><p>主任牧師の主日の説教を分かち合いのシートにして、共に分かち合います。第一の目的はケアですが、リーダーが焦点を保てば、ここでも育成が起こります。その上に育成の小グループを立てます。</p></div>
    <div class="card"><div class="k">すべての信徒が通る課程</div><h4>新来会者コースと基礎コース</h4><p>新来会者コースがなければ、新しく来た人はお客様のままとどまり、基礎コースがなければ、信徒は成長の全体像を一度も見ないまま信仰生活を送ることになります。</p></div>
    <div class="card"><div class="k">生涯をかけて深めていく課程</div><h4>中級コース</h4><p>中級コースは、段階というよりも深さです。一度終えて終わりにする課程ではなく、生涯をかけて歩み続ける課程です。</p></div>
    <div class="card"><div class="k">リーダーとして育てられる人の課程</div><h4>上級コース</h4><p>教会はリーダーとして立てる人を見いだし、担う役割に合わせて上級コースを歩ませます。そうしてこそ、育成が一人の牧師に縛られず、教会全体へと広がっていきます。</p></div>
  </div>
  <div class="bridge">しかし、どれほどよい仕組みも、ひとりでに動くことはありません。言い換えれば、育成の仕組みを立てるとは、結局その仕組みを担う信徒リーダーを立てることなのです。</div>
</div></section>` },
      { slug: 'leaders', ch: '16–17章', t: '信徒リーダー', one: '奉仕リーダー・育成リーダー・小グループリーダーと、その課程', html: () => `<section class="blk alt" id="leaders"><div class="wrap">
  <div class="eyebrow">16–17章 · 信徒リーダー</div>
  <h3 class="t">三種類の信徒リーダー</h3>
  <div class="grid g3" style="margin-top:18px">
    <div class="card"><div class="k">MINISTRY LEADER</div><h4>奉仕リーダー <span class="small">(各部門の責任者)</span></h4><p>賛美チームや教育部門のように、教会の一つの部門や働きを担い、人々を導いて共に仕えさせます。</p></div>
    <div class="card"><div class="k">NURTURE LEADER</div><h4>育成リーダー <span class="small">(一対一の学びのリーダー)</span></h4><p>新来会者コースと基礎コースの本でメンバーと共に学び、その人を建て上げます。一対一、または二、三人と共に行います。</p></div>
    <div class="card"><div class="k">SMALL GROUP LEADER</div><h4>小グループリーダー <span class="small">(セルリーダー)</span></h4><p>小グループを担い、みことばを共に分かち合い、互いにケアし合うようにします。説教分かち合いの小グループが基本の場です。</p></div>
  </div>
  <div class="flow">
    <div class="row"><div class="who"><b>奉仕リーダー</b><span></span></div><ol><li>新来会者・基礎コース</li><li>ローマ8章シリーズ · 教会シリーズ</li><li class="x">奉仕の現場</li></ol></div>
    <div class="row"><div class="who"><b>育成リーダー</b><span></span></div><ol><li>新来会者・基礎コース</li><li>ローマ8章シリーズ · 教会シリーズ</li><li>帰納的聖書研究 · 小グループシリーズ</li><li class="x">育成リーダー訓練</li></ol></div>
    <div class="row"><div class="who"><b>小グループリーダー</b><span></span></div><ol><li>新来会者・基礎コース</li><li>ローマ8章シリーズ · 教会シリーズ</li><li>帰納的聖書研究 · 小グループシリーズ</li><li class="x">小グループの経験 · 見習いリーダー</li></ol></div>
  </div>
  <p class="small" style="margin-top:12px">課程の長さと順序は、教会の状況に応じて変えることができます。課程の修了は、リーダーになるための必要条件であって、十分条件ではありません。リーダーは課程の修了ではなく、成熟度によって立てます。</p>
  <div class="grid g2" style="margin-top:26px">
    <div class="card"><div class="k">17章 · 奉仕リーダーと職分</div><h4>「奉仕リーダー・長老」</h4><p>奉仕リーダーと職分は、基準が違います。そこで、働きを導く人は職分に関係なく「奉仕リーダー」と呼び、職分を持っている場合には、役割を先に、職分を後に置いて呼びます。</p></div>
    <div class="card"><div class="k">17章 · 長老を立てるとき</div><h4>教え、ケアし、治める人</h4><p>長老の三つの務めは、育成リーダー・小グループリーダー・奉仕リーダーの役割と重なっています。そこで、長老として立てる人には、三つの役割をすべて経験させることを提案します。ただし、その経験が職分へと上るはしごになってはなりません。</p></div>
  </div>
</div></section>` },
      { slug: 'principles', ch: '18章', t: '育成の集まりを導く原則', one: '一週間に一冊、全体から部分へ、焦点を保つ技術', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">18章 · 育成の集まりを導く原則</div>
  <h3 class="t">本は道具である</h3>
  <p class="lead">本の説明はすでに本の中にあり、メンバーはその説明を読んできます。ですから、育成の集まりを導く人は本の内容をもう一度講義せず、話し合いの問いで会話を導きます。</p>
  <div class="principles">
    <div><b>一週間に一冊</b><span>三冊のシリーズは三週間で、五冊のシリーズは五週間で、共に読み終えます。</span></div>
    <div><b>最小限の準備</b><span>本を前もって読み、本が問いかける問いにすべて答えてきます。</span></div>
    <div><b>全体から部分へ</b><span>本全体の流れをまず示してから、各課に入ります。</span></div>
    <div><b>焦点を保つ技術</b><span>その課の論理の地図を頭の中に描いておき、分かち合いの焦点を保ちます。</span></div>
    <div><b>教えるとき、最もよく学ぶ</b><span>メンバーに、学んだことを自分のことばで説明してもらいます。</span></div>
    <div><b>急がない育成</b><span>人は生涯をかけて、少しずつ積み重なるように変えられます。</span></div>
  </div>
</div></section>` },
      { slug: 'conclusion', ch: '結論', t: '育成された人が、また人を育成するとき', one: 'ロードマップは円を描く', html: (x) => `<section class="close"><div class="wrap">
  <div class="eyebrow">結論</div>
  <h3>育成された人が、また人を育成するとき</h3>
  <p>フェイスビルダー育成ロードマップは、一方向で終わる道ではなく、円を描いて巡る道です。</p>
  <div class="loop"><span>召された民</span><i>→</i><span>キリストの弟子</span><i>→</i><span>遣わされた証人</span><i>→</i><span>新しい一人</span><i>↺</i></div>
  <p>そしてこの働きは、大がかりな仕組みからではなく、いつも一人から始まります。</p>
  <a class="btn red" style="margin-top:18px" href="${PLAY0}" target="_blank" rel="noopener">『${TITLE0}』を無料で読む</a>
  <a class="btn line" href="${x.L}vol000/">本の紹介と目次</a>
</div></section>` },
    ] },
    { id: 'about', q: '紹介', qt: 'ソン・ジョンホン牧師 · フェイスビルダー出版社', leaves: [
      { slug: 'author', ch: '著者', t: `${AUTHOR}牧師`, one: '信仰の告白、経歴と学歴、出版社の三つのビジョン', html: (x) => `<section class="blk" id="about"><div class="wrap">
  <div class="eyebrow">ABOUT</div>
  <h3 class="t">${AUTHOR}(宋政憲)牧師</h3>
  <p class="lead">大韓イエス教長老会(合同)の牧師であり、キリスト教文書伝道の働きであるフェイスビルダー出版社の代表です。信徒が前もって深く読み、思い巡らし、そのうえで共に話し合うことのできる、内容が豊かで綿密に組み立てられた「完結型の読む学びの本」を書くこと、そして韓国の教会と宣教地の教会が自ら育成システムを築けるよう助けることを、残りの人生の使命としています。これまでに${x.TOTAL.books}冊の学びの本と、その全体を案内する『${TITLE0}』を、韓国語・英語・日本語・中国語(繁体字・簡体字)・アラビア語・スペイン語・ペルシア語の電子書籍として出しています。</p>
  <div class="grid g2" style="margin-top:26px">
    <div class="card creed">
      <h4 style="margin-top:0">教理において</h4><p>改革派神学こそ聖書の真理を最もよく表す教理であると信じています。そのため、ウェストミンスター信仰告白と大・小教理問答を教理の標準として重んじています。</p>
      <h4>牧会において</h4><p>教会は世から召し出された神の民であり、世へと遣わされたキリストの証人であると信じています。そのため、神の民をキリストの弟子として訓練し、世の中の証人として立てる育成を、牧会の中心に置いています。</p>
      <h4>説教者として</h4><p>聖書は信徒を教え、戒め、正しく矯正し、神が望まれる義の基準に従って生きるようにすると信じています。そのため、聖書に込められた神の御心を、混じりけなく解き明かして伝える説教をしています。</p>
    </div>
    <div class="card">
      <h4>経歴</h4>
      <ul class="tl">
        <li>フェイスビルダー出版社代表 · 青牧院(牧師の再教育機関)講師 <span class="y">現在</span></li>
        <li>全州(チョンジュ)北門教会 主任牧師 <span class="y">2016–2024</span></li>
        <li>カナダ・バンクーバー グレイス韓人教会 霊性形成・弟子訓練担当牧師 <span class="y">2010–2016</span></li>
        <li>泰安(テアン)サラン教会 開拓 <span class="y">2005–2010</span></li>
        <li>サラン教会 国際弟子訓練院 牧会コンサルティング担当牧師 <span class="y">2002–2005</span></li>
        <li>ソウル・サラン教会 障がい者部門担当牧師 <span class="y">1999–2001</span></li>
      </ul>
      <h4 style="margin-top:22px">学歴</h4>
      <ul class="tl">
        <li>総神大学校 神学大学院(M.Div.) <span class="y">1996</span></li>
        <li>ソウル大学校 大学院 社会福祉学科 課程修了 <span class="y">1993</span></li>
        <li>ソウル大学校 社会福祉学科 卒業 <span class="y">1991</span></li>
      </ul>
    </div>
  </div>
  <div class="card" id="publisher" style="margin-top:18px;scroll-margin-top:80px">
    <div class="k">FAITH BUILDER PRESS</div><h4>フェイスビルダー出版社の三つのビジョン</h4>
    <div class="grid g3" style="margin-top:10px">
      <div><b>Faith Builder</b><p>一人ひとりの信徒が真理のみことばを自分で深く思い巡らし学ぶことを助け、世のどんな流れにも揺るがない堅固な信仰の家を建てられるようにします。</p></div>
      <div><b>Pace Builder</b><p>実証された「完結型の学びの本」によって、牧師と信徒リーダーが、体系的かつ持続的に信徒を育成できるよう協力します。</p></div>
      <div><b>Kingdom Builder</b><p>学びの本を世界の言語に翻訳・出版して異文化宣教師に提供し、宣教地の現地リーダーが体系的に育成されるよう助けます。</p></div>
    </div>
  </div>
</div></section>` },
      { slug: 'consulting', ch: '育成コンサルティング', t: '育成コンサルティング', one: '小さな教会と宣教地の教会が自ら信徒を育てられるよう、そばで支えます', html: (x) => `<section class="blk" id="consulting"><div class="wrap">
  <div class="eyebrow">育成コンサルティング</div>
  <h3 class="t">教会が自ら信徒を育てられるように</h3>
  <p class="lead">良い教材があっても、「私たちの教会では実際にどうすればよいのか」という問いの前で止まってしまうことがよくあります。育成コンサルティングは、まさにその問いに答える働きです。教会の状況を一緒に見つめ、その教会が実際に続けられる最小限の育成システムを設計し、それを担う最初の働き人が立てられるまで、そばで共に歩みます。</p>
  <div class="grid g2" style="margin-top:24px">
    <div class="card"><div class="k">対象 ①</div><h4>教会を建てる宣教師</h4><p>宣教師は福音を伝えるだけの人ではなく、最終的には教会を建て、牧会する人です。福音を伝えた後、「この人たちをどのように育てるか」で行き詰まることが多くあります。フェイスビルダーの教材は英語・日本語・中国語・アラビア語・スペイン語でも出ているので、現地のリーダーに現地の言葉の教材を手渡して育成を始められるよう支えます。</p></div>
    <div class="card"><div class="k">対象 ②</div><h4>小規模・中規模教会の牧師</h4><p>多くの教会では、一人の牧師が説教も訪問も事務もほとんど一人で担っています。そうした教会に足りないのは資料よりも時間と人です。そこで、何を手放し何を残すかを一緒に整理し、すでにある集まりの上に育成を築く道を探します。</p></div>
  </div>
  <h4 style="font-size:21px;color:var(--navy);margin-top:40px">何を支えるのか</h4>
  <ol class="steps"><li><b>診断</b> — 教会や宣教地の規模、今ある集まり、働き人の状況を一緒に見ます。</li><li><b>設計</b> — その教会に合った最小限の育成システムを描きます。何を手放すか、説教分かち合いの小グループの上にどう育成を築くか、ロードマップのどこから始めるかを決めます。</li><li><b>立てる</b> — システムを担う最初の育成リーダー二、三人を一緒に立てます。言い換えれば、牧師一人が引っ張る育成から、信徒が信徒を育てる育成へと移れるよう支えます。</li><li><b>点検</b> — 決まった間隔で歩みを一緒に振り返り、次の段階を決めます。</li></ol>
  <h4 style="font-size:21px;color:var(--navy);margin-top:40px">このような方法でお手伝いできます</h4>
  <p style="margin-top:8px">これらを一度にすべて行うのではありません。状況をうかがい、合った方法を一緒に選んで始めます。</p>
  <div class="grid g2" style="margin-top:14px"><div class="card"><div class="k">1</div><h4>牧師の育成</h4><p>一対一の弟子訓練、弟子訓練、フェイスビルダーの本によって、牧師を直接育てます。牧師自身がまず育てられてこそ、信徒を育てることができるからです。</p></div><div class="card"><div class="k">2</div><h4>牧師向けセミナー</h4><p>なぜ育てるのか、何をどの順序で教えるのか、教会でどう始めるのかを分かち合います。『${TITLE0}』の内容に基づきます。</p></div><div class="card"><div class="k">3</div><h4>信徒向けの育成への動機づけ集会</h4><p>信徒がなぜ育成を受けるべきか、育成を通してどのような人へと成長していくのかをみことばから分かち合い、育成に心を開いて第一歩を踏み出せるよう助けます。</p></div><div class="card"><div class="k">4</div><h4>同行コンサルティング</h4><p>一つの教会と3〜6か月共に歩み、診断と設計、最初のリーダーの訓練、振り返りまで続けます。</p></div><div class="card"><div class="k">5</div><h4>オンライン・コンサルティング</h4><p>距離の制約がないようオンラインで行います。宣教地の教会や遠くにある教会も参加できます。</p></div></div>
  <div class="card" style="margin-top:26px"><div class="k">費用</div><h4>献金で共にするコンサルティング</h4><p>育成コンサルティングの費用は特に定めず、フェイスビルダーの働きへの献金としてお受けしています。一回の献金でも定期的な献金でも、教会や宣教地の状況に合わせてお決めください。代価を払って始めた学びが最後まで続くように、献金で共にするコンサルティングは互いにとってより責任ある同行になります。そしてその献金は、ほかの教会を建てるための執筆と翻訳に用いられます。 <a href="${x.L}about/support/">献金について →</a></p></div>
  <div style="margin-top:30px;text-align:center">
    <p class="lead">ご相談・お問い合わせはメールで受け付けています。教会（または宣教地）の状況とご質問を簡単にお書きください。</p>
    <a class="btn red" style="margin-top:12px" href="mailto:faithbuilder.kr@gmail.com?subject=${encodeURIComponent('育成コンサルティングのお問い合わせ')}">faithbuilder.kr@gmail.com</a>
    <a class="btn ghost" href="${x.L}what/roadmap/">ロードマップを見る</a>
  </div>
</div></section>` },
      { slug: 'sermons', ch: '説教', t: '説教', one: 'YouTubeで聞く説教(韓国語)', html: () => `<section class="blk alt" id="sermons"><div class="wrap">
  <div class="eyebrow">SERMONS</div>
  <h3 class="t">説教</h3>
  <p class="lead">ソン牧師の説教は、YouTubeに韓国語で公開されています。YouTubeの自動字幕と翻訳の機能を使うと、内容をたどることができます。</p>
  <div class="ser">
    <a href="https://www.youtube.com/watch?v=NX4t3tH9iuo" target="_blank" rel="noopener"><small>マタイ16:16–19</small><b>マタイの福音書から八福を読み解く</b></a>
    <a href="https://www.youtube.com/watch?v=fviRtssOEtY" target="_blank" rel="noopener"><small>レビ記11:45</small><b>レビ記から聖さを学ぶ</b></a>
    <a href="https://www.youtube.com/watch?v=9CMIhR2zsW8" target="_blank" rel="noopener"><small>創世記22:2 · エペソ6:4 · マタイ7:11</small><b>親になっていく途中です</b></a>
  </div>
  <a class="btn navy" style="margin-top:22px" href="https://youtube.com/@pastor.song-f3h" target="_blank" rel="noopener">YouTubeでさらに説教を見る</a>
</div></section>` },
      { slug: 'support', ch: '支援', t: '文書伝道に加わってください', one: '祈り、読むこと、伝えること、翻訳の支援', html: (x) => `<section class="blk" id="support"><div class="wrap">
  <div class="eyebrow">サポート</div>
  <h3 class="t">この働きに加わってください</h3>
  <p class="lead">フェイスビルダー出版社はキリスト教文書伝道の働きです。現地のリーダーがみことばによって育てられるよう、教材を宣教地の言語に翻訳しています。皆さまの献金は、執筆と研究、電子書籍の制作、宣教地のための翻訳、今後の紙の本の発行に用いられます。</p>
  <div class="card" style="margin-top:24px;border:2px solid var(--gold)">
    <div class="k">PAYPAL</div>
    <h4 style="font-size:23px;margin-top:6px">PayPalでオンライン献金</h4>
    <p>PayPalアカウント、またはクレジットカード・デビットカードで献金できます。金額はご自由にお入れください。</p>
    <a class="btn red" style="margin-top:14px" href="https://www.paypal.com/ncp/payment/T4XE4A389NQGY" target="_blank" rel="noopener">PayPalで献金する</a>
    <p class="small" style="margin-top:12px">フェイスビルダー出版社は韓国で登録された出版社のため、献金は税控除の対象になりません。まとまった額や銀行送金をご希望の場合はメールでご連絡ください。</p>
  </div>
  <div class="card" id="members" style="margin-top:18px;scroll-margin-top:80px"><div class="k">年間サポーター</div><h4>年間サポーターになってください</h4><p>一年ごとにこの働きと共に歩んでくださるサポーターを募集しています。個人でも教会でも加わることができます。年に一度、ご自分で決めた金額をPayPalで献金し、お名前（または教会名）をメールでお知らせください。新しい教材の出版のお知らせと祈りの課題、年に一度の働きの報告をお送りします。</p></div>
  <div class="grid g3" style="margin-top:18px"><div class="card"><div class="k">祈り</div><h4>この働きのために祈ってください</h4><p>これらの本が、教会と宣教師が信徒をキリストの弟子と証人として育てる助けとなるよう祈ってください。</p></div><div class="card"><div class="k">読んで、伝える</div><h4>読んで、ほかの人に伝えてください</h4><p>本を読み、小グループで用い、必要としている牧師や宣教師に紹介してください。</p></div><div class="card"><div class="k">コンサルティング</div><h4>育成コンサルティング</h4><p>コンサルティングを受ける教会と宣教師は、それぞれの状況に合わせて一回または定期の献金で働きを支えてくださっています。 <a href="${x.L}about/consulting/">コンサルティングを見る →</a></p></div></div>
  <p class="lead" style="margin-top:22px">お問い合わせ： <a href="mailto:faithbuilder.kr@gmail.com"><b>faithbuilder.kr@gmail.com</b></a></p>
</div></section>` },
      { slug: 'contact', ch: '連絡', t: '本の探し方とお問い合わせ', one: '本の探し方、教会での使用のご相談', html: () => `<section class="blk alt" id="contact"><div class="wrap">
  <div class="eyebrow">CONTACT</div>
  <h3 class="t">本の探し方とお問い合わせ</h3>
  <div class="grid g2">
    <div class="card"><h4>本の探し方</h4><p>フェイスビルダーの学びの本は、電子書籍として出版されています。</p>
      <ol style="margin:10px 0 0;padding-left:22px;font-size:16px"><li>Play ストア、または Google Play ブックスを開きます。</li><li>検索欄に <b>${AUTHOR}</b> と入力します。</li><li>「書籍」のタブで、すべての本をご覧ください。</li></ol>
      <a class="btn navy" style="margin-top:14px" href="${PLAY_ALL}" target="_blank" rel="noopener">Google Play ブックスですべて見る</a></div>
    <div class="card"><h4>教会・宣教地での使用とお問い合わせ</h4><p>教会や宣教地で学びの本を用いたい方、翻訳や協力についてお尋ねになりたい方は、メールでご連絡ください。</p>
      <p style="margin-top:12px;font-size:18px"><a href="mailto:faithbuilder.kr@gmail.com"><b>faithbuilder.kr@gmail.com</b></a></p></div>
  </div>
</div></section>` },
    ] },
  ],

  vol0Body: (x) => `
<section class="blk"><div class="wrap">
  <div class="eyebrow">この本について</div>
  <h3 class="t">地図とともに、その道を歩む理由を</h3>
  <p class="lead">フェイスビルダー出版社は、新来会者コースから上級コースまで${x.TOTAL.books}冊の本を出し、それぞれの本の巻末に、どの本がどのコースに属しているかを示す「フェイスビルダー育成ロードマップ」を収めてきました。しかし、ロードマップは地図にすぎず、なぜこの道を歩まなければならないのかまでは説明できません。教会が信徒を建て上げるためには、地図だけでなく、その道を歩む理由も知っていなければなりません。『${TITLE0}』は、まさにその理由を説明するために書かれた手引きです。</p>
  <div class="areas">
    <div class="area e"><b>キリストとの出会い</b><small>新来会者コース</small></div>
    <div class="area g"><b>キリストのうちでの成長</b><small>基礎コース · 中級コース</small></div>
    <div class="area r"><b>弟子を作る再生産</b><small>上級コース</small></div>
  </div>
  <p class="lead" style="margin-top:20px">育成は、人を変える技術ではありません。聖霊がひとりの人をキリストの姿へと形づくっていかれる道のりに、教会がみことばと生き方をもって寄り添うことです。</p>
</div></section>
<section class="blk alt"><div class="wrap">
  <div class="eyebrow">この本の構成</div>
  <h3 class="t">なぜ、何を、どのように</h3>
  <div class="grid g3" style="margin-top:14px">
    <a class="card" style="text-decoration:none" href="${x.L}why/"><div class="k">第1部 · 1–6章</div><h4>教会は、なぜ弟子を作らなければならないのか</h4><p>世から召し出された神の民であり、世へと遣わされたキリストの証人であるという教会論と、信徒一人ひとりに対する神の御心から、その理由を見いだします。</p></a>
    <a class="card" style="text-decoration:none" href="${x.L}what/"><div class="k">第2部 · 7–14章</div><h4>何を、どのような順序で教えるべきか</h4><p>育成をもう一度定義し、成長の青写真を描いたうえで、出会い・成長・再生産の三つの領域に沿って組んだ四つのコースを順に説明します。</p></a>
    <a class="card" style="text-decoration:none" href="${x.L}how/"><div class="k">第3部 · 15–18章</div><h4>ロードマップを教会の中でどのように当てはめるべきか</h4><p>最小限の育成の仕組みと、それを動かす奉仕リーダー・育成リーダー・小グループリーダーを立てる道を、同労の牧師たちに提案します。</p></a>
  </div>
</div></section>`,
  vol0Who: (x) => `
<section class="blk"><div class="wrap">
  <div class="eyebrow">この本をおすすめします</div>
  <h3 class="t">だれのための本か</h3>
  <div class="grid g3" style="margin-top:14px">
    <div class="card"><h4>牧師と宣教師</h4><p>教会論から出発して、育成がなぜ教会の本質なのかを整理し、教会や宣教地の規模と状況に合った最小限の育成の仕組みを立てる助けとなります。</p></div>
    <div class="card"><h4>信徒リーダー</h4><p>奉仕リーダー、育成リーダー、小グループリーダーが、それぞれどのような課程を歩んで備えられるのか、そして育成の集まりをどのように導くのかを案内します。</p></div>
    <div class="card"><h4>フェイスビルダーの本で学ぶ信徒</h4><p>自分が今どこに立っていて、次に何を学べばよいかがわかるので、学ぶ目的がはっきりします。付録に79冊すべての目次を収めました。</p></div>
  </div>
  <div style="margin-top:30px;text-align:center">
    <a class="btn red" href="${PLAY0}" target="_blank" rel="noopener">Google Play ブックスで無料で読む</a>
    <a class="btn ghost" href="${x.L}what/roadmap/">79冊のロードマップを見る</a>
  </div>
</div></section>`,
};
