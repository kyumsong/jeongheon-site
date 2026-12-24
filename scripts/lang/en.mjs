import { readFileSync } from 'node:fs';
// English pages. Book titles and contents are in site-data/en.json (from the English VOL.000 appendix).
const TITLE0 = 'The Faith Builder Discipleship Pathway';
const SUB0 = 'Why, What, and How We Disciple';
const AUTHOR = 'JeongHeon Song';
const play = (t) => 'https://play.google.com/store/search?q=' + encodeURIComponent(t + ' ' + AUTHOR) + '&c=books';
const PLAY_ALL = 'https://play.google.com/store/search?q=' + encodeURIComponent(AUTHOR + ' Faith Builder') + '&c=books';
// 구글 플레이 책·시리즈 주소(id)는 site-data/play.json 에 있습니다.
const PLAYD = JSON.parse(readFileSync(new URL('../site-data/play.json', import.meta.url), 'utf8')).en;
const PLAY0 = 'https://play.google.com/store/books/details?id=' + PLAYD.books['000'];

export default {
  code: 'en', prefix: 'en/', htmlLang: 'en', locale: 'en_US', label: 'English',
  siteName: 'Pastor JeongHeon Song · Faith Builder Press',
  fonts: 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700&family=Noto+Serif:wght@600;700&display=swap',
  sans: "'Noto Sans',system-ui,sans-serif", serif: "'Noto Serif',Georgia,serif",
  css: `body{word-break:normal;overflow-wrap:break-word;line-height:1.7}.intro h1,.hero h1{letter-spacing:-.01em}.badge small{display:none}header.top nav{font-size:14.5px}header.top nav a{margin-left:14px}`,
  og: 'og-en.jpg', cover: 'covers/en-vol000.jpg', coverH: 1024,
  title0: TITLE0, title0Html: 'The Faith Builder <br>Discipleship Pathway', sub0: SUB0, play0: PLAY0, play,
  bookRef: (v, t) => `VOL.${v} <i>${t}</i>`,
  bookTitle: (t) => t,
  countBooks: (n) => `${n} ${n === 1 ? 'book' : 'books'}`,
  courseMeta: (s, b) => `${s} series · ${b} books · Tap “Contents” on any book to see its chapters`,
  courseBookNote: (id, x) => `Chapter ${({ newcomer: '10', basic: '11–12', intermediate: '13', advanced: '14' })[id]} of <i>${TITLE0}</i> explains where this course fits in the whole roadmap. <a href="${x.L}vol000/" style="color:var(--gold-l)">About the book →</a>`,
  ui: {
    consultBtn: 'We serve churches through discipleship consulting', consultSub: 'Walking alongside small churches and mission churches as they build up their own people',
    whoName: 'Pastor JeongHeon Song', whoPub: 'Faith Builder Press',
    brand: 'Pastor JeongHeon Song', brandShort: 'Pastor Song', navBook: 'The Book', navAbout: 'About', navSupport: 'Support', home: 'Home', firstScreen: 'Back to the start',
    next: 'NEXT', prev: 'PREVIOUS', toList: 'Back to the list', who: 'Pastor JeongHeon Song · Faith Builder Press', free: 'FREE',
    kicker: 'VOL.000 · A Guide for Pastors and Leaders', readFree: 'Read free on Google Play Books', bookIntro: 'About the book', aboutLink: 'About the author',
    courseGo: 'See the course and contents', roadmap: 'Faith Builder Discipleship Roadmap', roadmapAll: 'The whole roadmap',
    seriesAll: 'See the series', tocShow: 'Contents', buy: 'Google Play Books', vol0Kicker: 'VOL.000 · About the Book',
    byline: `${AUTHOR} · Faith Builder Press<br>Appendix: the contents of all 79 books`, browseFirst: 'Look around this site first',
    tocTitle: 'Contents', tocHint: 'tap a chapter to see its sections', appendixN: 'App.', appendixT: 'Contents of All 79 Books',
  },
  booksUi: {
    nav: 'Books', title: 'Faith Builder Books', all: 'All books',
    sub: (T) => `${T.books} books, course by course`,
    lead: (T) => `All ${T.books} Faith Builder books, from the Newcomers Course to the Advanced Course, arranged by course. Choose a course to see its series, its books, and each book’s contents.`,
    note: (x) => `Why each course stands where it does is explained in <a href="${x.L}what/roadmap/">the discipleship roadmap</a>.`,
    introBtn: 'Browse the Faith Builder books', introSub: (T) => `${T.books} books, from Newcomers to Advanced`,
    where: (x, id, name) => `See where these books stand in the roadmap → <a href="${x.L}roadmap/${id}/" style="color:var(--gold-l)">${name}</a>`,
    groups: { newcomer: 'Newcomers Course', basic: 'Foundations Course', doctrine: 'Intermediate · Doctrine', passages: 'Intermediate · Key Passages', inner: 'Intermediate · The Inner Life', advanced: 'Advanced · Leadership Training' },
  },
  meta: {
    indexTitle: `${TITLE0} | Pastor JeongHeon Song · Faith Builder Press`,
    indexDesc: (T) => `${TITLE0} — ${SUB0}. The discipleship roadmap and growth blueprint behind ${T.books} Faith Builder books. Free on Google Play Books.`,
    vol0Title: `${TITLE0} — ${SUB0} | Faith Builder Press`,
    vol0Desc: `VOL.000 ${TITLE0} — ${SUB0}: A Guide for Pastors and Leaders. By ${AUTHOR}. Free on Google Play Books. The appendix includes the contents of all 79 books.`,
  },
  footer: () => `
  <div><b style="color:#fff">Faith Builder Press</b> · President: Pastor ${AUTHOR}</div>
  <div>Contact <a href="mailto:faithbuilder.kr@gmail.com">faithbuilder.kr@gmail.com</a></div>
  <div>All books are available as ebooks on <a href="${PLAY_ALL}" target="_blank" rel="noopener">Google Play Books</a>. The series is also published in Korean, Japanese, Chinese, Arabic, and Spanish.</div>`,

  course: {
    newcomer: { name: 'Newcomers Course', area: 'Meeting Christ', short: 'Standing before the gospel, meeting Jesus, and settling into the church.',
      lead: 'This course is for standing before the gospel, meeting Jesus, and settling into the life of the church.',
      note: 'Those who are new to faith study both books; believers who have come from another church study Standing on the Gospel. Even after finishing the course, the Newcomers Series and the Foundations Series are good books to open again when you welcome newcomers or disciple others.' },
    basic: { name: 'Foundations Course', area: 'Growing in Christ ①', short: 'Putting down roots as people united with Christ.',
      lead: 'This course helps believers put down roots as people united with Christ. Part 1 teaches the identity of those united with Christ and the life of walking with Him and becoming like Him. Part 2 teaches the heritage of faith that the church has handed down through the generations: the Apostles’ Creed, the sacraments, the Ten Commandments, and the Lord’s Prayer. In other words, by learning what we believe, through what means of grace we grow, how we live, and how we pray, we deepen the union, the walk, and the likeness of Part 1.',
      partNames: ['Part 1 · Foundations', 'Part 2 · The Heritage of Faith'],
      partIntros: ['Three books that draw the whole picture of growth: union with Christ, walking with Christ, and becoming like Christ. A discipleship leader and one to three members study them together one lesson at a time.',
        'The Apostles’ Creed, the sacraments, the Ten Commandments, and the Lord’s Prayer do not belong to one denomination or one era; they are the basics of the faith that the church has kept together from generation to generation. The Reformers Luther and Calvin also placed these four at the center of their catechisms. Yet many of us recite and practice them in worship without ever having learned their meaning. So in Part 2 we learn again the heritage we have already received.'] },
    intermediate: { name: 'Intermediate Course', area: 'Growing in Christ ②', short: 'Learning the message of the whole Bible and its doctrine systematically.',
      lead: 'This course teaches the message of the whole Bible and its doctrine systematically. The truths met in the Foundations Course are understood more deeply within the flow of the whole Bible and the system of doctrine. Part 1, Doctrine, builds a framework for reading the Bible; Part 2, Key Passages, reads a central passage of Scripture in depth; and Part 3, The Inner Life, brings the gospel to bear on our hearts.',
      partNames: ['Part 1 · Doctrine', 'Part 2 · Key Passages', 'Part 3 · The Inner Life'],
      partIntros: ['Seven series and twenty-five books, from the doctrine of Scripture to the kingdom of God, studied in order. The First Gospel Series comes right after the Knowing God Series: having learned who God is, we see from the first gospel in Genesis 3 what sin is and why Jesus Christ had to come.',
        'With the framework built in Part 1, we read a key passage of Scripture in depth. The last series of Part 1, the Kingdom of God Series, ends with the life that seeks God’s kingdom and righteousness. The Sermon on the Mount is Jesus’ own teaching on exactly that life, and at its center stands “Seek the Kingdom of God above all else” (Matthew 6:33). In other words, the kingdom we learned as doctrine in Part 1 we now learn again from Jesus’ own sermon.',
        'With the truths learned in Parts 1 and 2, we look into our own hearts. The Defeat Goliath Series ends with Saul, a man who had everything yet would not turn back, and the Face the Saul Within Series begins with that very Saul. Beneath the heart this exposes lie condemnation and wounds, so the Freedom and Healing Series addresses them directly with the gospel of justification and union with Christ.'] },
    advanced: { name: 'Advanced Course', sub: 'Leadership Training', area: 'Reproduction — Those Who Build Up Others', short: 'Being trained as leaders who build up others.',
      lead: 'This course trains leaders who build up others. First, the Romans 8 Series makes clear who those who serve are and by what power they serve: they stand on their identity as those who are in Christ, who follow the Spirit, and who are God’s children. Then the Church Series shows what the community they serve is, the Inductive Bible Study Series teaches them to study the Word for themselves, and the Small Group Series teaches them to lead people.',
      note: 'The four series of the Advanced Course are studied in order, from the Romans 8 Series to the Small Group Series.' },
  },

  bp: {
    aria: 'The Faith Builder Growth Blueprint', short: 'Growth Blueprint',
    note: 'Left: the identity formed at each stage · Right: the status received through union · Tap any box to read about it',
    panelK: 'Chapter 8 · The Faith Builder Growth Blueprint', panelT: 'People Built Up Through Discipleship',
    panelD: 'If the discipleship roadmap is a map of the path along which the church leads believers, the growth blueprint is a design showing what happens within those who walk that path, and what happens through them. Tap the boxes of the picture one by one.',
    refLabel: 'Scripture · ', booksLabel: 'Books · ',
    nodes: {
      grace: { k: 'Foundation', t: 'Grace', sub: 'God calls us first and leads us to the end', d: 'The foundation of everything is grace. We did not seek God first; God called us first, and He leads us to the very end. That is why grace is placed at the very top of the blueprint. Every stage below it is built on grace.' },
      faith: { k: 'Channel', t: 'Faith', sub: 'United with Christ by the Spirit · mutual indwelling', d: 'Faith is the channel through which we receive that grace. Faith is not the cause of salvation but its channel. And faith is both receiving Christ into me and my entering into Christ. This is called mutual indwelling. In other words, the essence of what happens through faith is being united with Christ by the Holy Spirit.', ref: 'Eph 2:8', books: ['003'] },
      union: { k: 'First', t: 'Union with Christ', sub: 'Justification · the beginning of sanctification · lordship as belonging', d: 'Just as branches are joined to a vine, we are in Christ and Christ is in us. Because Christ’s death and resurrection become my death and resurrection, we are declared righteous (justification). But justification is not the end; it is the beginning of sanctification. Those united with Christ are also transferred under His lordship. We can call this lordship as belonging.', ref: 'John 15:5 · Col 1:13', books: ['003'] },
      walk: { k: 'Second', t: 'Walking with Christ', sub: 'The root of sanctification · lordship as a life under His rule', d: 'Since the Holy Spirit living in me is union itself, the walk with Christ begins the very moment of union. Walking with Christ is a life in which Christ rules me every day by the Spirit and I acknowledge Him as the Master of my life. This can be called lordship as a life under His rule, and this acknowledgment is the root of sanctification. So through devotional time, fellowship, and evangelism we build close relationships with God, with fellow believers, and with our neighbors.', books: ['004'] },
      image: { k: 'Third', t: 'The Image of Christ', sub: 'The fruit of sanctification · living as Christ lived', d: 'Those who are ruled by the One they have welcomed as Master grow to be like Him: getting to know God, overcoming temptation, obeying, and serving. This is the fruit of sanctification. Yet our status has already been given through union, and the fruit grows on top of that status throughout life. In other words, union is a matter of status, and the image of Christ is a matter of maturity.', ref: '2 Cor 3:18', books: ['005'] },
      real: { k: 'Mission ①', t: 'Realizing the Kingdom of God', sub: 'By our lives, where we belong', d: 'God’s will being done in the church, home, workplace, school, and society to which I belong. In this way the world is shown what kind of kingdom the kingdom of God is. Realization happens mainly through our lives, and a life in which the kingdom is realized opens the door to its expansion.', ref: 'Matt 6:10 · Matt 5:16' },
      expand: { k: 'Mission ②', t: 'Expanding the Kingdom of God', sub: 'By our lives and the spoken gospel, to our neighbors', d: 'Inviting neighbors who are still outside the kingdom of God into it, so that they become new members of God’s people. If realization is directed toward the places where I belong, expansion is directed toward people still outside the kingdom. And expansion happens through our lives and through the spoken words of the gospel.', ref: 'Matt 28:19' },
      end: { k: 'Destination', t: 'Toward the Completion of the Kingdom', sub: 'To the full and complete standard of Christ', d: 'This whole journey is headed toward one destination: the day we measure up to the full and complete standard of Christ, the day the kingdom of God is completed. Until that day we are not finished people but people still being built. And each time we face our limits and sinfulness again in the places of mission, we return to Christ’s rule.', ref: 'Eph 4:13' },
      xn: { k: 'Identity', t: 'Christian', sub: 'One who belongs to Christ', d: 'A person united with Christ is a Christian. As the name says, a Christian is someone who belongs to Christ. In other words, a Christian is one of God’s people, called out of the world to belong to Christ — one of the people of the church’s first face.', ref: '1 Pet 2:9' },
      dis: { k: 'Identity', t: 'Disciple of Christ', sub: 'One who follows, learns, and becomes like Him', d: 'A person who walks with Christ and grows to be like Him is a disciple of Christ. A disciple is someone who follows a teacher, learns from him, and in the end becomes like him. The status of a Christian is given once for all, but disciples and witnesses grow throughout life.', ref: 'Matt 28:20' },
      wit: { k: 'Identity', t: 'Witness of Christ', sub: 'One who is sent', d: 'A person who carries out the mission is a witness of Christ: one who shows the kingdom of God with his or her life, and invites neighbors into it by life and by word. And to become a witness, one must first grow as a disciple, for someone who is not becoming like Christ can neither show Christ nor proclaim Him.', ref: 'Acts 1:8' },
      nw: { k: 'Status received through union', t: 'A New Status', sub: 'Child of God · temple of the Holy Spirit · member of Christ’s body', d: 'Because we are united with God’s Son, we become children of God; because the Holy Spirit lives in us, we become temples of the Holy Spirit; because we are joined to the body of Christ, we become members of His body. These three are all different faces of union. This status is given once for all, and it is not shaken by our circumstances.', ref: 'Gal 4:6 · 1 Cor 6:19 · 1 Cor 12:27' },
    },
  },

  parts: [
    { id: 'why', q: 'Why', qt: 'Why must the church make disciples?', head: () => `<div class="parthead" id="why"><div class="wrap">
  <div class="q">Why</div>
  <h2>Why must the church make disciples?</h2>
  <p>Discipleship is not a program the church may take or leave; it is something the church must do in order to be the church. This book finds the reason in two places: God’s heart toward the church, and God’s heart toward each believer.</p>
  <span class="ch">Part 1 · Chapters 1–6</span>
</div></div>`, leaves: [
      { slug: 'church', ch: 'Ch. 1–4', t: 'The Three Faces of the Church', one: 'A people called, witnesses sent, a community that trains disciples', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">CHAPTERS 1–4 · GOD’S HEART TOWARD THE CHURCH</div>
  <h3 class="t">The Three Faces of the Church</h3>
  <p class="lead">The reason for discipleship must be found not in church programs but in ecclesiology, because what the church is determines what the church must do. And the church has three faces.</p>
  <div class="grid g3" style="margin-top:24px">
    <div class="card face"><div class="k">THE CHURCH’S PRIVILEGE · CH. 1</div><h4>God’s people<br>called out of the world</h4><p>The church begins with a calling. God called us out of the world and made us His people.</p></div>
    <div class="card face f2"><div class="k">THE CHURCH’S MISSION · CH. 2–3</div><h4>Christ’s witnesses<br>sent into the world</h4><p>But God sent the people He called back into the world. A witness proclaims Christ with words and shows Christ with his or her life.</p></div>
    <div class="card face f3"><div class="k">THE CHURCH’S WORK · CH. 4</div><h4>A community that trains God’s people<br>as disciples of Christ</h4><p>To become witnesses, people must be trained as disciples and come under the rule of the Holy Spirit. So the church trains believers as disciples.</p></div>
  </div>
  <div class="bridge">In other words, for a called people to become sent witnesses, there must be training that bridges the two. When we understand ecclesiology rightly, discipleship is no longer an option for the church; it is the essence of the church.</div>
</div></section>` },
      { slug: 'believer', ch: 'Ch. 5', t: 'God’s Heart Toward Each Believer', one: 'Not staying newborn but growing', html: () => `<section class="blk alt"><div class="wrap">
  <div class="eyebrow">CHAPTER 5 · GOD’S HEART TOWARD EACH BELIEVER</div>
  <h3 class="t">Not Staying Newborn but Growing</h3>
  <p class="lead">But the basis for discipleship is not found in ecclesiology alone. God has a heart not only for the church as a whole but also for each believer who makes up the church. Just as a newborn baby must drink milk and grow, being born again through faith is not the end of the Christian life but its beginning (1 Peter 2:2).</p>
  <ol class="steps">
    <li>Believers grow by <b>feeding on the Word and being led by the Spirit.</b></li>
    <li>Believers who grow in this way <b>walk with Christ and become like Christ.</b></li>
    <li>Believers who are becoming like Christ <b>become His disciples and witnesses in the world.</b></li>
  </ol>
  <div class="bridge">Yet today there are many Christians who were born but never grew. If believers do not grow, the church cannot show Christ to the world. In other words, God’s heart that wants each believer to grow and God’s heart that sends the church into the world are, in the end, one heart.</div>
</div></section>` },
      { slug: 'training', ch: 'Ch. 6', t: 'How Shall We Train?', one: 'Beyond the limits of preaching: small groups and books that are read', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">CHAPTER 6 · HOW SHALL WE TRAIN?</div>
  <h3 class="t">From the Pulpit to the Small Group, from the Small Group to Life</h3>
  <p class="lead">Training happens not in a program but in the whole of life, and the One who trains us is the Holy Spirit. That is why preaching matters. But preaching alone can hardly deal with each person’s life. To go beyond this limit, three things are needed.</p>
  <div class="grid g3" style="margin-top:22px">
    <div class="card"><div class="k">SMALL NUMBERS</div><h4>Discipled together</h4><p>Only when a few people gather and share the Word together does that Word take root in each person’s life.</p></div>
    <div class="card"><div class="k">BOOKS THAT ARE READ</div><h4>Read, then discuss</h4><p>When members read and study the book ahead of time, the leader simply guides the conversation with discussion questions. Ordinary lay leaders can lead well.</p></div>
    <div class="card"><div class="k">THE CHURCH’S CALENDAR</div><h4>Time for discipleship</h4><p>A schedule built only around public worship leaves no time for discipleship. If discipleship is essential, the church’s calendar must change to make room for it.</p></div>
  </div>
  <div class="bridge">So the church must have <b>a minimal discipleship system</b> so that training happens in life. Then what should we teach, and in what order?</div>
</div></section>` },
    ] },
    { id: 'what', q: 'What', qt: 'What should we teach, and in what order?', head: () => `<div class="parthead" id="what"><div class="wrap">
  <div class="q">What</div>
  <h2>What should we teach, and in what order?</h2>
  <p>Jesus said, “Teach these new disciples to obey all the commands I have given you” (Matthew 28:20). Within that “all” there are at least three areas, and those three areas become the growth blueprint and the discipleship roadmap.</p>
  <span class="ch">Part 2 · Chapters 7–14</span>
</div></div>`, leaves: [
      { slug: 'nurture', ch: 'Ch. 7', t: 'What Is Discipleship?', one: 'Three areas of all He commanded: meeting, growing, reproducing', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">CHAPTER 7 · WHAT IS DISCIPLESHIP?</div>
  <h3 class="t">Three Areas of All That He Commanded</h3>
  <p class="lead">What Jesus did with His disciples is discipleship, and its content is everything Jesus commanded. It does not stop at becoming a disciple; it goes on to making disciples.</p>
  <div class="areas">
    <div class="area e"><b>Meeting Christ</b><span>Encounter</span><small>Newcomers Course</small></div>
    <div class="area g"><b>Growing in Christ</b><span>Growth</span><small>Foundations · Intermediate</small></div>
    <div class="area r"><b>Making Disciples</b><span>Reproduction</span><small>Advanced Course</small></div>
  </div>
</div></section>` },
      { slug: 'blueprint', ch: 'Ch. 8', t: 'The Growth Blueprint', one: 'People built up through discipleship — a picture you can tap', html: (x) => `<section class="blk alt" id="blueprint"><div class="wrap">
  <div class="eyebrow">CHAPTER 8 · THE FAITH BUILDER GROWTH BLUEPRINT</div>
  <h3 class="t">People Built Up Through Discipleship</h3>
  <p class="lead">The goal of discipleship can be summed up in three phrases: union with Christ, walking with Christ, and the image of Christ. But what kind of person does someone who grows in this way become, and what does he or she live for? The growth blueprint draws the answer in a single picture, laid over the ecclesiology of Part 1.</p>
  ${x.blueprint()}
  <div class="bridge">In other words, the growth blueprint is the picture of the church’s three faces being realized within one believer. A Christian is one of God’s called people, and the disciple and the witness are the person the church trains and sends out. Then by what path does the church build up such a person? That path is the discipleship roadmap.</div>
</div></section>` },
      { slug: 'roadmap', ch: 'Ch. 9–14', t: 'The Discipleship Roadmap', one: 'Four courses · 21 series · 79 books, with each book’s contents', html: (x) => `<section class="blk" id="roadmap"><div class="wrap">
  <div class="eyebrow">CHAPTERS 9–14 · THE FAITH BUILDER DISCIPLESHIP ROADMAP</div>
  <h3 class="t">Three Areas, Four Courses · ${x.TOTAL.series} Series · ${x.TOTAL.books} Books</h3>
  <p class="lead">The three areas of meeting, growing, and reproducing become the four courses of the roadmap, because the second area, growing in Christ, is divided into the Foundations Course and the Intermediate Course. The Foundations Course first shows the whole picture of growth; the Intermediate Course studies that picture in greater depth and detail.</p>
  <div class="grid g2" style="margin-top:24px">${x.courseCards()}</div>
  <p class="small" style="margin-top:16px">The further along the roadmap you go, the more the center of gravity moves from knowledge to life, and from me to others. On each course page, tap “Contents” on a book to see its chapter titles. The English, Korean, Japanese, Chinese, Arabic, and Spanish editions all use the same VOL numbers.</p>

  <h4 id="where" style="font-size:21px;color:var(--navy);margin-top:40px;scroll-margin-top:80px">Where am I standing now?</h4>
  <div class="where">
    <a href="${x.L}roadmap/newcomer/"><b>I’m new to church</b><span>Newcomers Course · start with Standing Before the Gospel</span></a>
    <a href="${x.L}roadmap/newcomer/#v002"><b>I came from another church</b><span>Newcomers Course · Standing on the Gospel</span></a>
    <a href="${x.L}roadmap/basic/"><b>I finished the Newcomers Course</b><span>Foundations Course · start with the Foundations Series</span></a>
    <a href="${x.L}roadmap/intermediate/"><b>I finished the Foundations Course</b><span>Intermediate Course · start with The Bible Series</span></a>
    <a href="${x.L}roadmap/advanced/"><b>I want to serve as a leader</b><span>Advanced Course · start with the Romans 8 Series</span></a>
  </div>
</div></section>` },
    ] },
    { id: 'how', q: 'How', qt: 'How should the roadmap be applied in the church?', head: () => `<div class="parthead" id="how"><div class="wrap">
  <div class="q">How</div>
  <h2>How should the roadmap be applied in the church?</h2>
  <p>Part 3 is a provisional conclusion I reached after long reflection on how to join the discipleship system to the way a church is run. I do not insist that it is the only answer; I offer it as one proposal to fellow pastors and to younger pastors walking the same road.</p>
  <span class="ch">Part 3 · Chapters 15–18</span>
</div></div>`, leaves: [
      { slug: 'system', ch: 'Ch. 15', t: 'A Minimal Discipleship System', one: 'Empty first; build discipleship groups on sermon discussion groups', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">CHAPTER 15 · A MINIMAL DISCIPLESHIP SYSTEM</div>
  <h3 class="t">We Must Empty Before We Can Fill</h3>
  <p class="lead">Many churches try to add one more discipleship course while leaving all their existing services, meetings, and events in place. But only when something is reduced is there room for something new. On that ground, not every church needs to have everything, but there is a minimum every church must have.</p>
  <div class="grid g2" style="margin-top:22px">
    <div class="card"><div class="k">THE MOST BASIC SMALL GROUP</div><h4>The Sermon Discussion Group</h4><p>The senior pastor’s Sunday sermon is turned into a discussion guide and shared together. Its first aim is care, but when the leader keeps the focus, discipleship happens here too. Discipleship groups are built on top of it.</p></div>
    <div class="card"><div class="k">FOR EVERY BELIEVER</div><h4>Newcomers and Foundations</h4><p>Without a Newcomers Course, newcomers remain guests; without a Foundations Course, believers live the Christian life without ever seeing the whole picture of growth.</p></div>
    <div class="card"><div class="k">DEEPENING THROUGHOUT LIFE</div><h4>The Intermediate Course</h4><p>The Intermediate Course is less a stage than a depth. It is not finished once and left behind, but a course in which we keep going deeper throughout life.</p></div>
    <div class="card"><div class="k">FOR THOSE RAISED UP AS LEADERS</div><h4>The Advanced Course</h4><p>The church finds people to raise up as leaders and has them take the Advanced Course according to the role they will carry. Then discipleship is not tied to one pastor but spreads through the whole church.</p></div>
  </div>
  <div class="bridge">But no system, however good, runs by itself. In other words, establishing a discipleship system ultimately means raising up the lay leaders who will carry it.</div>
</div></section>` },
      { slug: 'leaders', ch: 'Ch. 16–17', t: 'Lay Leaders', one: 'Ministry, Bible study, and small group leaders, and their courses', html: () => `<section class="blk alt" id="leaders"><div class="wrap">
  <div class="eyebrow">CHAPTERS 16–17 · LAY LEADERS</div>
  <h3 class="t">Three Kinds of Lay Leaders</h3>
  <div class="grid g3" style="margin-top:18px">
    <div class="card"><div class="k">MINISTRY LEADER</div><h4>Ministry Leader</h4><p>Leads a department or ministry of the church, such as the worship team or a children’s department, and helps people serve together.</p></div>
    <div class="card"><div class="k">BIBLE STUDY LEADER</div><h4>Bible Study Leader</h4><p>Studies the books of the Newcomers and Foundations Courses with members and builds them up, one-on-one or with two or three people.</p></div>
    <div class="card"><div class="k">SMALL GROUP LEADER</div><h4>Small Group Leader</h4><p>Leads a small group in sharing the Word and caring for one another. The sermon discussion group is the basic setting.</p></div>
  </div>
  <div class="flow">
    <div class="row"><div class="who"><b>Ministry leaders</b><span></span></div><ol><li>Newcomers & Foundations</li><li>Romans 8 Series · Church Series</li><li class="x">The field of ministry</li></ol></div>
    <div class="row"><div class="who"><b>Bible study leaders</b><span></span></div><ol><li>Newcomers & Foundations</li><li>Romans 8 Series · Church Series</li><li>Inductive Bible Study · Small Group Series</li><li class="x">Bible study leader training</li></ol></div>
    <div class="row"><div class="who"><b>Small group leaders</b><span></span></div><ol><li>Newcomers & Foundations</li><li>Romans 8 Series · Church Series</li><li>Inductive Bible Study · Small Group Series</li><li class="x">Group experience · apprentice leader</li></ol></div>
  </div>
  <p class="small" style="margin-top:12px">The length and order of these courses can vary with the circumstances of the church. Completing the courses is a necessary condition for becoming a leader, not a sufficient one. Leaders are raised up not by course completion but by maturity.</p>
  <div class="grid g2" style="margin-top:26px">
    <div class="card"><div class="k">CH. 17 · ROLES AND OFFICES</div><h4>“Ministry leader and elder”</h4><p>Ministry leaders and church offices have different standards. So those who lead a ministry are called “ministry leaders” regardless of office, and when they hold an office, the role is named first and the office after.</p></div>
    <div class="card"><div class="k">CH. 17 · APPOINTING ELDERS</div><h4>Those who teach, care, and lead</h4><p>The three tasks of an elder match the roles of Bible study leader, small group leader, and ministry leader. So I propose that those to be appointed as elders first experience all three roles — but that experience must never become a ladder up to an office.</p></div>
  </div>
</div></section>` },
      { slug: 'principles', ch: 'Ch. 18', t: 'Principles for Leading Discipleship Meetings', one: 'One book a week, from the whole to the parts, keeping the focus', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">CHAPTER 18 · PRINCIPLES FOR LEADING DISCIPLESHIP MEETINGS</div>
  <h3 class="t">The Book Is a Tool</h3>
  <p class="lead">The explanations are already in the book, and members come having read them. So those who lead discipleship meetings do not lecture on the book again; they guide the conversation with discussion questions.</p>
  <div class="principles">
    <div><b>One book a week</b><span>A three-book series is finished together in three weeks, a five-book series in five.</span></div>
    <div><b>The minimum preparation</b><span>Read the book ahead of time and answer every question it asks.</span></div>
    <div><b>From the whole to the parts</b><span>Show the flow of the whole book first, then go into each lesson.</span></div>
    <div><b>Keeping the focus</b><span>Hold the logical map of the lesson in mind and keep the sharing on track.</span></div>
    <div><b>We learn best when we teach</b><span>Have members explain in their own words what they have learned.</span></div>
    <div><b>Discipleship without hurry</b><span>People are changed cumulatively over a lifetime.</span></div>
  </div>
</div></section>` },
      { slug: 'conclusion', ch: 'Concl.', t: 'When Those Who Have Been Discipled Disciple Others', one: 'The roadmap comes full circle', html: (x) => `<section class="close"><div class="wrap">
  <div class="eyebrow">CONCLUSION</div>
  <h3>When Those Who Have Been Discipled Disciple Others</h3>
  <p>The Faith Builder Discipleship Roadmap is not a road that ends in one direction but a road that comes full circle.</p>
  <div class="loop"><span>God’s called people</span><i>→</i><span>Disciples of Christ</span><i>→</i><span>Witnesses sent out</span><i>→</i><span>One new person</span><i>↺</i></div>
  <p>And this work always begins not with a grand system but with one person.</p>
  <a class="btn red" style="margin-top:18px" href="${PLAY0}" target="_blank" rel="noopener">Read the book free</a>
  <a class="btn line" href="${x.L}vol000/">About the book</a>
</div></section>` },
    ] },
    { id: 'about', q: 'About', qt: 'Pastor JeongHeon Song · Faith Builder Press', leaves: [
      { slug: 'author', ch: 'Author', t: `Pastor ${AUTHOR}`, one: 'Convictions, ministry, and the three visions of Faith Builder Press', html: (x) => `<section class="blk" id="about"><div class="wrap">
  <div class="eyebrow">ABOUT</div>
  <h3 class="t">Pastor ${AUTHOR}</h3>
  <p class="lead">Pastor ${AUTHOR} is an ordained minister of the Presbyterian Church in Korea (HapDong) and the president of Faith Builder Press, a Christian literature ministry. He regards it as the mission of the rest of his life to write rich, carefully constructed “complete reading-based study books” that believers can read and meditate on deeply in advance, and then discuss together, and to help churches in Korea and on the mission field build their own discipleship systems. He has published ${x.TOTAL.books} study books and their guide, <i>${TITLE0}</i>, as ebooks in Korean, English, Japanese, Chinese (Traditional and Simplified), Arabic, Spanish, and Persian.</p>
  <div class="grid g2" style="margin-top:26px">
    <div class="card creed">
      <h4 style="margin-top:0">In doctrine</h4><p>He believes that Reformed theology best expresses the truth of Scripture, and so honors the Westminster Confession of Faith and the Larger and Shorter Catechisms as doctrinal standards.</p>
      <h4>In ministry</h4><p>He believes that the church is God’s people called out of the world and Christ’s witnesses sent into the world, and so places at the center of ministry the discipleship that trains God’s people as disciples of Christ and sends them out as witnesses in the world.</p>
      <h4>As a preacher</h4><p>He believes that Scripture teaches, rebukes, and corrects believers so that they live by the standard of righteousness God desires, and so preaches to unfold faithfully the will of God contained in Scripture.</p>
    </div>
    <div class="card">
      <h4>Ministry</h4>
      <ul class="tl">
        <li>President, Faith Builder Press · Lecturer at Cheongmokwon (pastors’ continuing education) <span class="y">Now</span></li>
        <li>Senior Pastor, Jeonju Bukmun Church <span class="y">2016–2024</span></li>
        <li>Pastor of Spiritual Formation and Discipleship, Grace Korean Church, Vancouver, Canada <span class="y">2010–2016</span></li>
        <li>Church planter, Taean Sarang Church <span class="y">2005–2010</span></li>
        <li>Consulting Pastor, International Discipleship Training Center, SaRang Community Church <span class="y">2002–2005</span></li>
        <li>Pastor of the Disability Ministry, SaRang Community Church, Seoul <span class="y">1999–2001</span></li>
      </ul>
      <h4 style="margin-top:22px">Education</h4>
      <ul class="tl">
        <li>M.Div., Chongshin Theological Seminary <span class="y">1996</span></li>
        <li>Graduate coursework in Social Welfare, Seoul National University <span class="y">1993</span></li>
        <li>B.A. in Social Welfare, Seoul National University <span class="y">1991</span></li>
      </ul>
    </div>
  </div>
  <div class="card" id="publisher" style="margin-top:18px;scroll-margin-top:80px">
    <div class="k">FAITH BUILDER PRESS</div><h4>Three Visions of Faith Builder Press</h4>
    <div class="grid g3" style="margin-top:10px">
      <div><b>Faith Builder</b><p>Helping each believer meditate on and study the Word for themselves, and build a house of faith that no current of the world can shake.</p></div>
      <div><b>Pace Builder</b><p>Partnering with pastors and lay leaders through proven “complete study books,” so that they can disciple believers systematically and steadily.</p></div>
      <div><b>Kingdom Builder</b><p>Translating the books into the languages of the world for cross-cultural missionaries, so that local leaders on the mission field are systematically discipled.</p></div>
    </div>
  </div>
</div></section>` },
      { slug: 'consulting', ch: 'Consulting', t: 'Discipleship Consulting', one: 'Helping small churches and mission churches build up their own people', html: (x) => `<section class="blk" id="consulting"><div class="wrap">
  <div class="eyebrow">DISCIPLESHIP CONSULTING</div>
  <h3 class="t">Helping churches build up their own people</h3>
  <p class="lead">Many pastors and missionaries have good materials yet stop at the question, “How do we actually do this in our church?” Discipleship consulting answers that question. We look at your situation together, design a minimum discipleship system your church can really sustain, and walk with you until the first leaders who will carry it are raised up.</p>
  <div class="grid g2" style="margin-top:24px">
    <div class="card"><div class="k">FOR WHOM ①</div><h4>Missionaries who plant churches</h4><p>Missionaries do not only proclaim the gospel; in the end they plant churches and shepherd them. Many get stuck at the next question: “Now how do we build these new believers up?” Faith Builder books are available in English, Japanese, Chinese, Arabic, and Spanish, so you can hand local leaders books in their own language and begin.</p></div>
    <div class="card"><div class="k">FOR WHOM ②</div><h4>Pastors of small and mid-sized churches</h4><p>In most churches one pastor carries preaching, visitation, and administration almost alone. What such churches lack is not material but time and people. So we sort out together what to set down and what to keep, and find a way to build discipleship on the gatherings you already have.</p></div>
  </div>
  <h4 style="font-size:21px;color:var(--navy);margin-top:40px">What we help with</h4>
  <ol class="steps"><li><b>Assess</b> — We look together at the size of your church or field, the gatherings you already have, and the people available.</li><li><b>Design</b> — We draw a minimum discipleship system that fits you: what to set down, how to build discipleship on a sermon-sharing small group, and where on the roadmap to begin.</li><li><b>Raise up</b> — We raise up the first two or three discipleship leaders together. In other words, we help you move from a pastor carrying everything alone to believers building up believers.</li><li><b>Review</b> — At set intervals we look back together and decide the next step.</li></ol>
  <h4 style="font-size:21px;color:var(--navy);margin-top:40px">Ways we can help</h4>
  <p style="margin-top:8px">These are not done all at once. We listen to your situation and choose together the way that fits.</p>
  <div class="grid g2" style="margin-top:14px"><div class="card"><div class="k">1</div><h4>Discipling pastors</h4><p>We disciple pastors directly through one-to-one discipleship, discipleship training, and Faith Builder books, because pastors must first be discipled themselves before they can disciple their people.</p></div><div class="card"><div class="k">2</div><h4>Seminars for pastors</h4><p>We share why we disciple, what to teach and in what order, and how a church can begin, based on <i>${TITLE0}</i>.</p></div><div class="card"><div class="k">3</div><h4>Discipleship motivation gatherings for believers</h4><p>From the Word we show why believers need to be discipled and what kind of people they grow into through it, so that they open their hearts to discipleship and take the first step.</p></div><div class="card"><div class="k">4</div><h4>Accompanying consulting</h4><p>We walk with one church for three to six months, from diagnosis and design to training the first leaders and review.</p></div><div class="card"><div class="k">5</div><h4>Online consulting</h4><p>Held online so that distance is no barrier; churches on the mission field and churches far away can take part.</p></div></div>
  <div class="card" style="margin-top:26px"><div class="k">COST</div><h4>Consulting through partnership</h4><p>There is no set fee for discipleship consulting. Instead, it is received through gifts to the ministry of Faith Builder Press: a one-time gift or regular support, in whatever amount suits your church or field. Just as learning that costs something is carried through to the end, consulting shared through giving becomes a more committed journey for both sides. And your gift flows back into writing and translating books that build up other churches. <a href="${x.L}about/support/">About giving →</a></p></div>
  <div style="margin-top:30px;text-align:center">
    <p class="lead">We receive requests by email. Please write briefly about your church or field and your questions.</p>
    <a class="btn red" style="margin-top:12px" href="mailto:faithbuilder.kr@gmail.com?subject=${encodeURIComponent('Discipleship consulting')}">faithbuilder.kr@gmail.com</a>
    <a class="btn ghost" href="${x.L}what/roadmap/">See the roadmap</a>
  </div>
</div></section>` },
      { slug: 'sermons', ch: 'Sermons', t: 'Sermons', one: 'Sermons on YouTube (in Korean)', html: () => `<section class="blk alt" id="sermons"><div class="wrap">
  <div class="eyebrow">SERMONS</div>
  <h3 class="t">Sermons</h3>
  <p class="lead">Pastor Song’s sermons are on YouTube in Korean. YouTube’s automatic captions and translation can help you follow along.</p>
  <div class="ser">
    <a href="https://www.youtube.com/watch?v=NX4t3tH9iuo" target="_blank" rel="noopener"><small>Matthew 16:16–19</small><b>Interpreting the Beatitudes in Matthew</b></a>
    <a href="https://www.youtube.com/watch?v=fviRtssOEtY" target="_blank" rel="noopener"><small>Leviticus 11:45</small><b>Learning Holiness from Leviticus</b></a>
    <a href="https://www.youtube.com/watch?v=9CMIhR2zsW8" target="_blank" rel="noopener"><small>Genesis 22:2 · Ephesians 6:4 · Matthew 7:11</small><b>Still Becoming Parents</b></a>
  </div>
  <a class="btn navy" style="margin-top:22px" href="https://youtube.com/@pastor.song-f3h" target="_blank" rel="noopener">More sermons on YouTube</a>
</div></section>` },
      { slug: 'support', ch: 'Support', t: 'Partner with Us', one: 'Prayer, reading, sharing, and supporting translation', html: (x) => `<section class="blk" id="support"><div class="wrap">
  <div class="eyebrow">SUPPORT</div>
  <h3 class="t">Partner with us</h3>
  <p class="lead">Faith Builder Press is a Christian literature ministry. We are translating the books into the languages of mission fields so that local leaders can be discipled with the Word. Your gifts are used for writing and research, ebook production, translation for mission fields, and future print editions.</p>
  <div class="card" style="margin-top:24px;border:2px solid var(--gold)">
    <div class="k">PAYPAL</div>
    <h4 style="font-size:23px;margin-top:6px">Give online through PayPal</h4>
    <p>You can give with a PayPal account or with a credit or debit card. Enter any amount you wish.</p>
    <a class="btn red" style="margin-top:14px" href="https://www.paypal.com/ncp/payment/T4XE4A389NQGY" target="_blank" rel="noopener">Give with PayPal</a>
    <p class="small" style="margin-top:12px">Faith Builder Press is a publisher registered in Korea, so gifts are not tax-deductible. For larger gifts or bank transfers, please write to us.</p>
  </div>
  <div class="card" id="members" style="margin-top:18px;scroll-margin-top:80px"><div class="k">ANNUAL SUPPORTERS</div><h4>Become an annual supporter</h4><p>We welcome supporters who stand with the ministry year by year, both individuals and churches. Give once a year through PayPal in an amount you choose, then let us know your name (or church) by email. We will send you news of new books and prayer requests, and a ministry report once a year.</p></div>
  <div class="grid g3" style="margin-top:18px"><div class="card"><div class="k">PRAY</div><h4>Pray for this ministry</h4><p>Pray that these books will help churches and missionaries build up believers as disciples and witnesses of Christ.</p></div><div class="card"><div class="k">READ AND SHARE</div><h4>Read them and pass them on</h4><p>Read the books, use them in your small group, and tell pastors and missionaries who may need them.</p></div><div class="card"><div class="k">CONSULTING</div><h4>Discipleship consulting</h4><p>Churches and missionaries who receive consulting support the ministry with a one-time or regular gift, as they are able. <a href="${x.L}about/consulting/">See consulting →</a></p></div></div>
  <p class="lead" style="margin-top:22px">Questions: <a href="mailto:faithbuilder.kr@gmail.com"><b>faithbuilder.kr@gmail.com</b></a></p>
</div></section>` },
      { slug: 'contact', ch: 'Contact', t: 'Finding the Books and Contact', one: 'How to find the books; using them in your church', html: () => `<section class="blk alt" id="contact"><div class="wrap">
  <div class="eyebrow">CONTACT</div>
  <h3 class="t">Finding the Books and Contact</h3>
  <div class="grid g2">
    <div class="card"><h4>How to find the books</h4><p>Faith Builder books are published as ebooks.</p>
      <ol style="margin:10px 0 0;padding-left:22px;font-size:16px"><li>Open the Play Store or Google Play Books.</li><li>Search for <b>${AUTHOR}</b>.</li><li>See all the books under the Books tab.</li></ol>
      <a class="btn navy" style="margin-top:14px" href="${PLAY_ALL}" target="_blank" rel="noopener">See all on Google Play Books</a></div>
    <div class="card"><h4>Using the books in your church or mission</h4><p>To use the books in your church or on the mission field, or to ask about translation and partnership, please write to us.</p>
      <p style="margin-top:12px;font-size:18px"><a href="mailto:faithbuilder.kr@gmail.com"><b>faithbuilder.kr@gmail.com</b></a></p></div>
  </div>
</div></section>` },
    ] },
  ],

  vol0Body: (x) => `
<section class="blk"><div class="wrap">
  <div class="eyebrow">ABOUT THIS BOOK</div>
  <h3 class="t">The Map, and the Reasons for Walking the Path</h3>
  <p class="lead">Faith Builder Press has published ${x.TOTAL.books} books, from the Newcomers Course to the Advanced Course, and at the end of each book has included the “Faith Builder Discipleship Roadmap,” which shows which books belong to which course. But the roadmap is only a map; it cannot explain why we should walk this path. For the church to build up believers, it needs to know not only the map but also the reasons for walking the path. <i>${TITLE0}</i> was written to explain exactly those reasons.</p>
  <div class="areas">
    <div class="area e"><b>Meeting Christ</b><small>Newcomers Course</small></div>
    <div class="area g"><b>Growing in Christ</b><small>Foundations · Intermediate</small></div>
    <div class="area r"><b>Making Disciples</b><small>Advanced Course</small></div>
  </div>
  <p class="lead" style="margin-top:20px">Discipleship is not a technique for changing people. It is the church walking alongside, with the Word and with life, as the Holy Spirit shapes one person into the image of Christ.</p>
</div></section>
<section class="blk alt"><div class="wrap">
  <div class="eyebrow">HOW THE BOOK IS ORGANIZED</div>
  <h3 class="t">Why, What, and How</h3>
  <div class="grid g3" style="margin-top:14px">
    <a class="card" style="text-decoration:none" href="${x.L}why/"><div class="k">PART 1 · CH. 1–6</div><h4>Why must the church make disciples?</h4><p>Finds the reason in ecclesiology — God’s people called out of the world and Christ’s witnesses sent into the world — and in God’s heart toward each believer.</p></a>
    <a class="card" style="text-decoration:none" href="${x.L}what/"><div class="k">PART 2 · CH. 7–14</div><h4>What should we teach, and in what order?</h4><p>Redefines discipleship, draws the growth blueprint, and explains the four courses built on the three areas of meeting, growing, and reproducing.</p></a>
    <a class="card" style="text-decoration:none" href="${x.L}how/"><div class="k">PART 3 · CH. 15–18</div><h4>How should the roadmap be applied?</h4><p>Proposes a minimal discipleship system and a way to raise up the ministry leaders, Bible study leaders, and small group leaders who run it.</p></a>
  </div>
</div></section>`,
  vol0Who: (x) => `
<section class="blk"><div class="wrap">
  <div class="eyebrow">WHO THIS BOOK IS FOR</div>
  <h3 class="t">Who Should Read It</h3>
  <div class="grid g3" style="margin-top:14px">
    <div class="card"><h4>Pastors and missionaries</h4><p>Starting from ecclesiology, it shows why discipleship is the essence of the church and helps you set up a minimal discipleship system that fits the size and circumstances of your church or field.</p></div>
    <div class="card"><h4>Lay leaders</h4><p>It shows how ministry leaders, Bible study leaders, and small group leaders are each prepared, and how to lead discipleship meetings.</p></div>
    <div class="card"><h4>Believers studying the books</h4><p>Knowing where you stand and what to study next makes the purpose of your study clear. The appendix includes the contents of all 79 books.</p></div>
  </div>
  <div style="margin-top:30px;text-align:center">
    <a class="btn red" href="${PLAY0}" target="_blank" rel="noopener">Read free on Google Play Books</a>
    <a class="btn ghost" href="${x.L}what/roadmap/">See the 79-book roadmap</a>
  </div>
</div></section>`,
};
