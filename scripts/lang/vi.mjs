import { readFileSync } from 'node:fs';
// Trang tiếng Việt. Tên sách và mục lục nằm trong site-data/vi.json (lấy từ phụ lục VOL.000 tiếng Việt).
const TITLE0 = 'Hành Trình Môn Đồ Faith Builder';
const SUB0 = 'Tại sao, điều gì và bằng cách nào chúng ta môn đồ hóa';
const AUTHOR = 'Tống Chính Hiến'; // 구글 플레이 베트남어판 작가 이름(2027-01 변경, 宋政憲의 베트남식 한자음)
const play = (t) => 'https://play.google.com/store/search?q=' + encodeURIComponent(t + ' ' + AUTHOR) + '&c=books';
const PLAY_ALL = 'https://play.google.com/store/search?q=' + encodeURIComponent(AUTHOR + ' Faith Builder') + '&c=books';
// 구글 플레이 책·시리즈 주소(id)는 site-data/play.json 에 있습니다.
const PLAYD = JSON.parse(readFileSync(new URL('../site-data/play.json', import.meta.url), 'utf8')).vi || { books: {}, series: {} };
const PLAY0 = PLAYD.books['000'] ? 'https://play.google.com/store/books/details?id=' + PLAYD.books['000'] : play(TITLE0);

export default {
  code: 'vi', prefix: 'vi/', htmlLang: 'vi', locale: 'vi_VN', label: 'Tiếng Việt', short: 'VI',
  siteName: 'Mục sư Tống Chính Hiến · Nhà Xuất Bản Faith Builder',
  fonts: 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700&family=Noto+Serif:wght@600;700&display=swap',
  sans: "'Noto Sans',system-ui,sans-serif", serif: "'Noto Serif',Georgia,serif",
  css: `body{word-break:normal;overflow-wrap:break-word;line-height:1.75}.badge small{display:none}header.top nav{font-size:14px}header.top nav a{margin-left:13px}.qs a{grid-template-columns:120px 1fr 24px}.qs b{font-size:20px}@media (max-width:860px){.qs a{grid-template-columns:92px 1fr 18px}.qs b{font-size:16px}}`,
  og: 'og-vi.jpg', cover: 'covers/vi-vol000.jpg', coverH: 1024,
  title0: TITLE0, title0Html: 'Hành Trình Môn Đồ<br>Faith Builder', sub0: SUB0, play0: PLAY0, play,
  bookRef: (v, t) => `VOL.${v} <i>${t}</i>`,
  bookTitle: (t) => t,
  countBooks: (n) => `${n} cuốn`,
  courseMeta: (s, b) => `${s} loạt sách · ${b} cuốn · Bấm “Mục lục” ở mỗi cuốn để xem các chương`,
  courseBookNote: (id, x) => `Chương ${({ newcomer: '10', basic: '11–12', intermediate: '13', advanced: '14' })[id]} của <i>${TITLE0}</i> giải thích vị trí của khóa này trong toàn bộ lộ trình. <a href="${x.L}vol000/" style="color:var(--gold-l)">Giới thiệu sách →</a>`,
  ui: {
    stageLabel: (n) => `GIAI ĐOẠN ${n}`,
    consultBtn: 'Chúng tôi phục vụ Hội Thánh bằng tư vấn đào tạo môn đồ', consultSub: 'Đồng hành với các Hội Thánh nhỏ và Hội Thánh nơi cánh đồng truyền giáo để họ tự gây dựng tín hữu của mình',
    whoName: 'Mục sư Tống Chính Hiến', whoPub: 'Nhà Xuất Bản Faith Builder',
    brand: 'Mục sư Tống Chính Hiến', brandShort: 'Mục sư Tống', navBook: 'Cuốn sách', navAbout: 'Giới thiệu', navSupport: 'Ủng hộ', home: 'Trang chủ', firstScreen: 'Về đầu trang',
    next: 'TIẾP', prev: 'TRƯỚC', toList: 'Về danh sách', who: 'Mục sư Tống Chính Hiến · Nhà Xuất Bản Faith Builder', free: 'MIỄN PHÍ',
    kicker: 'VOL.000 · Sách hướng dẫn cho mục sư và người lãnh đạo', readFree: 'Đọc miễn phí trên Google Play Books', bookIntro: 'Giới thiệu sách', aboutLink: 'Về tác giả',
    courseGo: 'Xem khóa học và mục lục', roadmap: 'Lộ Trình Môn Đồ Faith Builder', roadmapAll: 'Toàn bộ lộ trình',
    seriesAll: 'Xem cả loạt sách', tocShow: 'Mục lục', buy: 'Google Play Books', vol0Kicker: 'VOL.000 · Giới thiệu sách',
    byline: `${AUTHOR} · Nhà Xuất Bản Faith Builder<br>Phụ lục: mục lục của cả 79 cuốn`, browseFirst: 'Xem trang web này trước',
    tocTitle: 'Mục lục', tocHint: 'bấm vào một chương để xem các mục nhỏ', appendixN: 'P.lục', appendixT: 'Mục lục của 79 cuốn sách',
  },
  booksUi: {
    nav: 'Sách', title: 'Sách Faith Builder', all: 'Tất cả sách',
    sub: (T) => `${T.books} cuốn, theo từng khóa`,
    lead: (T) => `Đây là cả ${T.books} cuốn sách Faith Builder, từ Khóa Người Mới đến Khóa Nâng Cao, xếp theo từng khóa. Hãy chọn một khóa để xem các loạt sách, các cuốn sách và mục lục của mỗi cuốn.`,
    note: (x) => `Tại sao mỗi khóa đứng ở vị trí của nó được giải thích trong <a href="${x.L}what/roadmap/">lộ trình môn đồ</a>.`,
    introBtn: 'Xem các sách Faith Builder', introSub: (T) => `${T.books} cuốn, từ Người Mới đến Nâng Cao`,
    where: (x, id, name) => `Vị trí của những sách này trong lộ trình → <a href="${x.L}roadmap/${id}/" style="color:var(--gold-l)">${name}</a>`,
    groups: { newcomer: 'Khóa Người Mới', basic: 'Khóa Nền Tảng', doctrine: 'Trung Cấp · Giáo Lý', passages: 'Trung Cấp · Các Phân Đoạn Then Chốt', inner: 'Trung Cấp · Đời Sống Nội Tâm', advanced: 'Nâng Cao · Đào Tạo Lãnh Đạo' },
  },
  meta: {
    indexTitle: `${TITLE0} | Mục sư Tống Chính Hiến · Nhà Xuất Bản Faith Builder`,
    indexDesc: (T) => `${TITLE0}: ${SUB0}. Lộ trình môn đồ và bản thiết kế tăng trưởng đằng sau ${T.books} cuốn sách Faith Builder. Miễn phí trên Google Play Books.`,
    vol0Title: `${TITLE0}: ${SUB0} | Nhà Xuất Bản Faith Builder`,
    vol0Desc: `VOL.000 ${TITLE0}: ${SUB0} — sách hướng dẫn cho mục sư và người lãnh đạo. Tác giả ${AUTHOR}. Miễn phí trên Google Play Books. Phụ lục có mục lục của cả 79 cuốn.`,
  },
  footer: () => `
  <div><b style="color:#fff">Nhà Xuất Bản Faith Builder</b> · Giám đốc: Mục sư ${AUTHOR}</div>
  <div>Liên hệ <a href="mailto:faithbuilder.kr@gmail.com">faithbuilder.kr@gmail.com</a></div>
  <div>Mọi cuốn sách đều có dạng sách điện tử trên <a href="${PLAY_ALL}" target="_blank" rel="noopener">Google Play Books</a>. Bộ sách cũng được xuất bản bằng tiếng Hàn, tiếng Anh, tiếng Nhật, tiếng Trung, tiếng Ả Rập, tiếng Ba Tư và tiếng Tây Ban Nha.</div>`,

  course: {
    newcomer: { name: 'Khóa Người Mới', area: 'Gặp gỡ Đấng Christ', short: 'Đứng trước Tin Lành, gặp gỡ Chúa Jêsus và ổn định trong Hội Thánh.',
      lead: 'Khóa này giúp chúng ta đứng trước Tin Lành, gặp gỡ Chúa Jêsus và ổn định trong đời sống Hội Thánh.',
      note: 'Những người mới tin học cả hai cuốn; những tín hữu từ Hội Thánh khác chuyển đến học Đứng Vững Trên Tin Lành. Ngay cả sau khi học xong, Loạt Sách Người Mới và Loạt Sách Nền Tảng vẫn là những cuốn sách tốt để mở lại khi tiếp đón người mới hay môn đồ hóa người khác.' },
    basic: { name: 'Khóa Nền Tảng', area: 'Tăng trưởng trong Đấng Christ ①', short: 'Đâm rễ như những người đã hiệp một với Đấng Christ.',
      lead: 'Khóa này giúp tín hữu đâm rễ như những người đã hiệp một với Đấng Christ. Phần 1 dạy danh tính của những người hiệp một với Đấng Christ và đời sống bước đi với Ngài, trở nên giống Ngài. Phần 2 dạy di sản đức tin mà Hội Thánh đã truyền lại qua các thế hệ: Bài Tín Điều Các Sứ Đồ, các thánh lễ, Mười Điều Răn và Bài Cầu Nguyện Chung. Nói cách khác, khi học biết điều chúng ta tin, chúng ta tăng trưởng qua phương tiện ân điển nào, chúng ta sống thế nào và cầu nguyện thế nào, thì sự hiệp một, việc bước đi và sự giống Ngài đã học ở Phần 1 càng thêm sâu nhiệm.',
      partNames: ['Phần 1 · Nền Tảng', 'Phần 2 · Di Sản Đức Tin'],
      partIntros: ['Ba cuốn sách vẽ nên toàn cảnh của sự tăng trưởng: hiệp một với Đấng Christ, bước đi với Đấng Christ và trở nên giống Đấng Christ. Người hướng dẫn học Kinh Thánh học từng bài cùng với một đến ba học viên.',
        'Bài Tín Điều Các Sứ Đồ, các thánh lễ, Mười Điều Răn và Bài Cầu Nguyện Chung không thuộc về một hệ phái hay một thời đại nào; đó là những nền tảng của đức tin mà Hội Thánh đã cùng nhau gìn giữ từ thế hệ này sang thế hệ khác. Các nhà Cải Chánh Luther và Calvin cũng đặt bốn điều này vào trung tâm các sách giáo lý vấn đáp của họ. Thế nhưng nhiều người trong chúng ta đọc thuộc và thực hành những điều ấy trong sự thờ phượng mà chưa bao giờ học biết ý nghĩa của chúng. Vì vậy ở Phần 2, chúng ta học lại di sản mình đã nhận.'] },
    intermediate: { name: 'Khóa Trung Cấp', area: 'Tăng trưởng trong Đấng Christ ②', short: 'Học một cách có hệ thống sứ điệp và giáo lý của toàn bộ Kinh Thánh.',
      lead: 'Khóa này dạy một cách có hệ thống sứ điệp và giáo lý của toàn bộ Kinh Thánh. Những lẽ thật đã gặp trong Khóa Nền Tảng được hiểu sâu hơn trong dòng chảy của toàn bộ Kinh Thánh và hệ thống giáo lý. Phần 1, Giáo Lý, xây dựng khung để đọc Kinh Thánh; Phần 2, Các Phân Đoạn Then Chốt, đọc sâu một phân đoạn trọng tâm của Kinh Thánh; và Phần 3, Đời Sống Nội Tâm, áp dụng Tin Lành vào tấm lòng chúng ta.',
      partNames: ['Phần 1 · Giáo Lý', 'Phần 2 · Các Phân Đoạn Then Chốt', 'Phần 3 · Đời Sống Nội Tâm'],
      partIntros: ['Bảy loạt sách và hai mươi lăm cuốn, từ giáo lý về Kinh Thánh đến Nước Đức Chúa Trời, được học theo thứ tự. Loạt Sách Tin Lành Đầu Tiên đứng ngay sau Loạt Sách Nhận Biết Đức Chúa Trời: sau khi học biết Đức Chúa Trời là ai, chúng ta thấy từ Tin Lành đầu tiên trong Sáng Thế Ký 3 tội lỗi là gì và tại sao Chúa Jêsus Christ phải đến.',
        'Với khung đã xây dựng ở Phần 1, chúng ta đọc sâu một phân đoạn then chốt của Kinh Thánh. Loạt sách cuối cùng của Phần 1, Loạt Sách Nước Đức Chúa Trời, kết thúc với đời sống tìm kiếm Nước Đức Chúa Trời và sự công bình của Ngài. Bài Giảng Trên Núi chính là sự dạy dỗ của Chúa Jêsus về đời sống ấy, và ở trung tâm của bài giảng là lời: “Trước hết, hãy tìm kiếm nước Đức Chúa Trời và sự công bình của Ngài” (Ma-thi-ơ 6:33). Nói cách khác, Nước Đức Chúa Trời mà chúng ta học như giáo lý ở Phần 1, giờ đây chúng ta học lại từ chính bài giảng của Chúa Jêsus.',
        'Với những lẽ thật đã học ở Phần 1 và 2, chúng ta nhìn vào tấm lòng mình. Loạt Sách Đánh Bại Gô-li-át kết thúc với Sau-lơ, người có tất cả nhưng không chịu quay về, và Loạt Sách Đối Diện Sau-lơ Trong Lòng bắt đầu với chính Sau-lơ ấy. Bên dưới tấm lòng được phơi bày như vậy là sự định tội và những vết thương, nên Loạt Sách Tự Do và Chữa Lành giải quyết trực tiếp những điều đó bằng Tin Lành về sự xưng công bình và sự hiệp một với Đấng Christ.'] },
    advanced: { name: 'Khóa Nâng Cao', sub: 'Đào Tạo Lãnh Đạo', area: 'Nhân rộng — những người gây dựng người khác', short: 'Được trang bị làm người lãnh đạo gây dựng người khác.',
      lead: 'Khóa này trang bị những người lãnh đạo gây dựng người khác. Trước hết, Loạt Sách Rô-ma 8 làm rõ những người phục vụ là ai và họ phục vụ bằng năng lực nào: họ đứng trên danh tính của những người ở trong Đấng Christ, bước theo Thánh Linh, và là con cái Đức Chúa Trời. Rồi Loạt Sách Hội Thánh cho thấy cộng đồng họ phục vụ là gì, Loạt Sách Học Kinh Thánh Quy Nạp dạy họ tự học Lời Chúa, và Loạt Sách Nhóm Nhỏ dạy họ dẫn dắt con người.',
      note: 'Bốn loạt sách của Khóa Nâng Cao được học theo thứ tự, từ Loạt Sách Rô-ma 8 đến Loạt Sách Nhóm Nhỏ.' },
  },

  bp: {
    aria: 'Bản Thiết Kế Tăng Trưởng Faith Builder', short: 'Bản thiết kế tăng trưởng',
    note: 'Bên trái: danh tính được hình thành ở mỗi giai đoạn · Bên phải: địa vị nhận được qua sự hiệp một · Bấm vào mỗi ô để đọc',
    panelK: 'Chương 8 · Bản Thiết Kế Tăng Trưởng Faith Builder', panelT: 'Những người được gây dựng qua sự đào tạo môn đồ',
    panelD: 'Nếu lộ trình môn đồ là tấm bản đồ con đường Hội Thánh dẫn dắt tín hữu, thì bản thiết kế tăng trưởng là bản vẽ cho thấy điều gì xảy ra bên trong những người đi con đường ấy, và điều gì xảy ra qua họ. Hãy lần lượt bấm vào các ô của hình.',
    refLabel: 'Kinh Thánh · ', booksLabel: 'Sách · ',
    nodes: {
      grace: { k: 'Nền tảng', t: 'Ân điển', sub: 'Đức Chúa Trời gọi chúng ta trước và dẫn dắt đến cuối cùng', d: 'Nền tảng của mọi sự là ân điển. Không phải chúng ta tìm Đức Chúa Trời trước; Đức Chúa Trời đã gọi chúng ta trước và dẫn dắt chúng ta cho đến cuối cùng. Vì vậy ân điển được đặt ở trên cùng của bản thiết kế, và mọi giai đoạn bên dưới đều được xây trên ân điển.' },
      faith: { k: 'Kênh dẫn', t: 'Đức tin', sub: 'Hiệp một với Đấng Christ bởi Thánh Linh · sự ở trong nhau', d: 'Đức tin là kênh dẫn qua đó chúng ta nhận ân điển ấy. Đức tin không phải là nguyên nhân của sự cứu rỗi mà là kênh dẫn của nó. Đức tin vừa là tiếp nhận Đấng Christ vào trong tôi, vừa là tôi bước vào trong Đấng Christ. Điều này gọi là sự ở trong nhau. Nói cách khác, bản chất của điều xảy ra qua đức tin là được hiệp một với Đấng Christ bởi Đức Thánh Linh.', ref: 'Êph 2:8', books: ['003'] },
      union: { k: 'Thứ nhất', t: 'Hiệp một với Đấng Christ', sub: 'Sự xưng công bình · khởi đầu của sự nên thánh · quyền làm chủ của sự thuộc về', d: 'Như nhánh dính liền với cây nho, chúng ta ở trong Đấng Christ và Đấng Christ ở trong chúng ta. Vì sự chết và sự sống lại của Đấng Christ trở thành sự chết và sự sống lại của tôi, chúng ta được xưng công bình. Nhưng sự xưng công bình không phải là kết thúc; đó là khởi đầu của sự nên thánh. Những người hiệp một với Đấng Christ cũng được dời vào dưới quyền làm chủ của Ngài. Có thể gọi đó là quyền làm chủ của sự thuộc về.', ref: 'Giăng 15:5 · Côl 1:13', books: ['003'] },
      walk: { k: 'Thứ hai', t: 'Bước đi với Đấng Christ', sub: 'Gốc rễ của sự nên thánh · quyền làm chủ trong đời sống dưới sự cai trị của Ngài', d: 'Vì Đức Thánh Linh ngự trong tôi chính là sự hiệp một, việc bước đi với Đấng Christ bắt đầu ngay từ giây phút hiệp một. Bước đi với Đấng Christ là đời sống trong đó Đấng Christ cai trị tôi mỗi ngày bởi Thánh Linh và tôi xưng nhận Ngài là Chủ của đời mình. Có thể gọi đó là quyền làm chủ trong đời sống dưới sự cai trị của Ngài, và sự xưng nhận ấy là gốc rễ của sự nên thánh. Vì vậy qua giờ tĩnh nguyện, sự thông công và việc truyền giảng Tin Lành, chúng ta xây dựng mối quan hệ gần gũi với Đức Chúa Trời, với anh chị em và với người lân cận.', books: ['004'] },
      image: { k: 'Thứ ba', t: 'Hình ảnh của Đấng Christ', sub: 'Bông trái của sự nên thánh · sống như Đấng Christ đã sống', d: 'Những người được Đấng mình đã tiếp nhận làm Chủ cai trị sẽ lớn lên giống Ngài: nhận biết Đức Chúa Trời, chiến thắng cám dỗ, vâng phục và phục vụ. Đó là bông trái của sự nên thánh. Nhưng địa vị của chúng ta đã được ban cho qua sự hiệp một, và bông trái lớn lên trên địa vị ấy suốt cả đời. Nói cách khác, sự hiệp một là vấn đề địa vị, còn hình ảnh của Đấng Christ là vấn đề trưởng thành.', ref: '2 Côr 3:18', books: ['005'] },
      real: { k: 'Sứ mạng ①', t: 'Hiện thực hóa Nước Đức Chúa Trời', sub: 'Bằng đời sống, tại nơi chúng ta thuộc về', d: 'Ý muốn của Đức Chúa Trời được nên trong Hội Thánh, gia đình, nơi làm việc, trường học và xã hội mà tôi thuộc về. Nhờ đó thế gian thấy được Nước Đức Chúa Trời là nước thế nào. Sự hiện thực hóa chủ yếu xảy ra qua đời sống chúng ta, và một đời sống trong đó Nước Trời được hiện thực hóa sẽ mở cửa cho sự mở rộng.', ref: 'Mat 6:10 · Mat 5:16' },
      expand: { k: 'Sứ mạng ②', t: 'Mở rộng Nước Đức Chúa Trời', sub: 'Bằng đời sống và lời Tin Lành, hướng đến người lân cận', d: 'Mời những người lân cận còn ở ngoài Nước Đức Chúa Trời bước vào, để họ trở thành những thành viên mới của dân Đức Chúa Trời. Nếu sự hiện thực hóa hướng về nơi tôi thuộc về, thì sự mở rộng hướng về những người còn ở ngoài Nước Trời. Và sự mở rộng xảy ra qua đời sống chúng ta và qua lời Tin Lành được rao ra.', ref: 'Mat 28:19' },
      end: { k: 'Đích đến', t: 'Hướng về sự hoàn tất của Nước Trời', sub: 'Đến tầm thước vóc giạc trọn vẹn của Đấng Christ', d: 'Cả hành trình này hướng về một đích đến: ngày chúng ta đạt đến tầm thước vóc giạc trọn vẹn của Đấng Christ, ngày Nước Đức Chúa Trời được hoàn tất. Cho đến ngày ấy, chúng ta không phải là những người đã hoàn thành mà là những người còn đang được gây dựng. Và mỗi lần đối diện lại với giới hạn và tội lỗi của mình nơi cánh đồng sứ mạng, chúng ta trở về dưới sự cai trị của Đấng Christ.', ref: 'Êph 4:13' },
      xn: { k: 'Danh tính', t: 'Cơ Đốc nhân', sub: 'Người thuộc về Đấng Christ', d: 'Người đã hiệp một với Đấng Christ là Cơ Đốc nhân. Như tên gọi cho thấy, Cơ Đốc nhân là người thuộc về Đấng Christ. Nói cách khác, Cơ Đốc nhân là một người trong dân Đức Chúa Trời, được gọi ra khỏi thế gian để thuộc về Đấng Christ — một người trong dân của diện mạo thứ nhất của Hội Thánh.', ref: '1 Phi 2:9' },
      dis: { k: 'Danh tính', t: 'Môn đồ của Đấng Christ', sub: 'Người theo Ngài, học với Ngài và trở nên giống Ngài', d: 'Người bước đi với Đấng Christ và lớn lên giống Ngài là môn đồ của Đấng Christ. Môn đồ là người theo thầy, học với thầy và cuối cùng trở nên giống thầy. Địa vị Cơ Đốc nhân được ban một lần đủ cả, nhưng môn đồ và nhân chứng thì tăng trưởng suốt đời.', ref: 'Mat 28:20' },
      wit: { k: 'Danh tính', t: 'Nhân chứng của Đấng Christ', sub: 'Người được sai đi', d: 'Người thực hiện sứ mạng là nhân chứng của Đấng Christ: người bày tỏ Nước Đức Chúa Trời bằng đời sống mình và mời người lân cận vào Nước ấy bằng đời sống và lời nói. Và để trở nên nhân chứng, trước hết phải tăng trưởng như một môn đồ, vì người không đang trở nên giống Đấng Christ thì không thể bày tỏ cũng không thể rao giảng Ngài.', ref: 'Công 1:8' },
      nw: { k: 'Địa vị nhận được qua sự hiệp một', t: 'Một địa vị mới', sub: 'Con cái Đức Chúa Trời · đền thờ của Đức Thánh Linh · chi thể của thân Đấng Christ', d: 'Vì được hiệp một với Con Đức Chúa Trời, chúng ta trở nên con cái Đức Chúa Trời; vì Đức Thánh Linh ngự trong chúng ta, chúng ta trở nên đền thờ của Đức Thánh Linh; vì được nối kết với thân Đấng Christ, chúng ta trở nên chi thể của thân Ngài. Cả ba đều là những diện mạo khác nhau của sự hiệp một. Và địa vị này được ban một lần đủ cả, không bị lay chuyển bởi hoàn cảnh của chúng ta.', ref: 'Gal 4:6 · 1 Côr 6:19 · 1 Côr 12:27' },
    },
  },

  parts: [
    { id: 'why', q: 'Tại sao', qt: 'Tại sao Hội Thánh phải môn đồ hóa?', head: () => `<div class="parthead" id="why"><div class="wrap">
  <div class="q">Tại sao</div>
  <h2>Tại sao Hội Thánh phải môn đồ hóa?</h2>
  <p>Đào tạo môn đồ không phải là một chương trình Hội Thánh có thể chọn hay bỏ; đó là điều Hội Thánh phải làm để là Hội Thánh. Sách này tìm lý do ở hai nơi: tấm lòng của Đức Chúa Trời đối với Hội Thánh, và tấm lòng của Đức Chúa Trời đối với mỗi tín hữu.</p>
  <span class="ch">Phần 1 · Chương 1–6</span>
</div></div>`, leaves: [
      { slug: 'church', ch: 'Chương 1–4', t: 'Ba diện mạo của Hội Thánh', one: 'Một dân được gọi, những nhân chứng được sai đi, một cộng đồng đào tạo môn đồ', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">CHƯƠNG 1–4 · TẤM LÒNG CỦA ĐỨC CHÚA TRỜI ĐỐI VỚI HỘI THÁNH</div>
  <h3 class="t">Ba diện mạo của Hội Thánh</h3>
  <p class="lead">Lý do của sự đào tạo môn đồ phải được tìm không phải trong các chương trình của Hội Thánh mà trong Hội Thánh học, vì Hội Thánh là gì sẽ quyết định Hội Thánh phải làm gì. Và Hội Thánh có ba diện mạo.</p>
  <div class="grid g3" style="margin-top:24px">
    <div class="card face"><div class="k">ĐẶC QUYỀN CỦA HỘI THÁNH · CH. 1</div><h4>Dân của Đức Chúa Trời<br>được gọi ra khỏi thế gian</h4><p>Hội Thánh bắt đầu từ một sự kêu gọi. Đức Chúa Trời đã gọi chúng ta ra khỏi thế gian và làm cho chúng ta thành dân của Ngài.</p></div>
    <div class="card face f2"><div class="k">SỨ MẠNG CỦA HỘI THÁNH · CH. 2–3</div><h4>Những nhân chứng của Đấng Christ<br>được sai vào thế gian</h4><p>Nhưng Đức Chúa Trời lại sai dân Ngài đã gọi trở vào thế gian. Nhân chứng rao giảng Đấng Christ bằng lời nói và bày tỏ Ngài bằng đời sống.</p></div>
    <div class="card face f3"><div class="k">CÔNG VIỆC CỦA HỘI THÁNH · CH. 4</div><h4>Một cộng đồng đào tạo dân Đức Chúa Trời<br>thành môn đồ của Đấng Christ</h4><p>Để trở nên nhân chứng, con người phải được đào tạo làm môn đồ và ở dưới sự cai trị của Đức Thánh Linh. Vì vậy Hội Thánh đào tạo tín hữu làm môn đồ.</p></div>
  </div>
  <div class="bridge">Nói cách khác, để một dân được gọi trở nên những nhân chứng được sai đi, cần có sự đào tạo nối kết hai điều ấy. Khi hiểu đúng Hội Thánh học, sự đào tạo môn đồ không còn là một lựa chọn của Hội Thánh nữa; nó là bản chất của Hội Thánh.</div>
</div></section>` },
      { slug: 'believer', ch: 'Chương 5', t: 'Tấm lòng của Đức Chúa Trời đối với mỗi tín hữu', one: 'Không ở lại như trẻ mới sinh mà tăng trưởng', html: () => `<section class="blk alt"><div class="wrap">
  <div class="eyebrow">CHƯƠNG 5 · TẤM LÒNG CỦA ĐỨC CHÚA TRỜI ĐỐI VỚI MỖI TÍN HỮU</div>
  <h3 class="t">Không ở lại như trẻ mới sinh mà tăng trưởng</h3>
  <p class="lead">Nhưng nền tảng của sự đào tạo môn đồ không chỉ nằm trong Hội Thánh học. Đức Chúa Trời có tấm lòng không chỉ đối với Hội Thánh nói chung mà còn đối với mỗi tín hữu làm nên Hội Thánh. Như trẻ mới sinh phải bú sữa và lớn lên, được sinh lại bởi đức tin không phải là kết thúc của đời sống Cơ Đốc mà là khởi đầu (1 Phi-e-rơ 2:2).</p>
  <ol class="steps">
    <li>Tín hữu tăng trưởng <b>nhờ được nuôi bằng Lời Chúa và được Đức Thánh Linh dẫn dắt.</b></li>
    <li>Những tín hữu tăng trưởng như vậy <b>bước đi với Đấng Christ và trở nên giống Đấng Christ.</b></li>
    <li>Những tín hữu đang trở nên giống Đấng Christ <b>trở thành môn đồ và nhân chứng của Ngài trong thế gian.</b></li>
  </ol>
  <div class="bridge">Thế nhưng ngày nay có nhiều Cơ Đốc nhân đã được sinh ra nhưng chưa bao giờ tăng trưởng. Nếu tín hữu không tăng trưởng, Hội Thánh không thể bày tỏ Đấng Christ cho thế gian. Nói cách khác, tấm lòng Đức Chúa Trời muốn mỗi tín hữu tăng trưởng và tấm lòng Ngài sai Hội Thánh vào thế gian rốt cuộc là một tấm lòng.</div>
</div></section>` },
      { slug: 'training', ch: 'Chương 6', t: 'Chúng ta sẽ đào tạo thế nào?', one: 'Vượt qua giới hạn của sự giảng dạy: nhóm nhỏ và những cuốn sách được đọc', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">CHƯƠNG 6 · CHÚNG TA SẼ ĐÀO TẠO THẾ NÀO?</div>
  <h3 class="t">Từ bục giảng đến nhóm nhỏ, từ nhóm nhỏ đến đời sống</h3>
  <p class="lead">Sự đào tạo không diễn ra trong một chương trình mà trong toàn bộ đời sống, và Đấng đào tạo chúng ta là Đức Thánh Linh. Vì vậy sự giảng dạy rất quan trọng. Nhưng chỉ riêng sự giảng dạy thì khó đi vào đời sống của từng người. Để vượt qua giới hạn ấy, cần có ba điều.</p>
  <div class="grid g3" style="margin-top:22px">
    <div class="card"><div class="k">NHÓM ÍT NGƯỜI</div><h4>Cùng nhau được đào tạo</h4><p>Chỉ khi vài người nhóm lại và cùng chia sẻ Lời Chúa, Lời ấy mới đâm rễ trong đời sống của mỗi người.</p></div>
    <div class="card"><div class="k">SÁCH ĐỂ ĐỌC</div><h4>Đọc trước, rồi thảo luận</h4><p>Khi học viên đọc và tự học sách trước, người hướng dẫn chỉ cần dẫn dắt cuộc trò chuyện bằng những câu hỏi thảo luận. Những người lãnh đạo tín hữu bình thường cũng có thể hướng dẫn tốt.</p></div>
    <div class="card"><div class="k">LỊCH CỦA HỘI THÁNH</div><h4>Thời gian cho sự đào tạo môn đồ</h4><p>Một lịch sinh hoạt chỉ xoay quanh các buổi thờ phượng chung sẽ không còn thời gian cho sự đào tạo môn đồ. Nếu sự đào tạo môn đồ là thiết yếu, lịch của Hội Thánh phải thay đổi để dành chỗ cho nó.</p></div>
  </div>
  <div class="bridge">Vì vậy Hội Thánh phải có <b>một hệ thống đào tạo môn đồ tối thiểu</b> để sự đào tạo diễn ra trong đời sống. Vậy chúng ta nên dạy điều gì, và theo thứ tự nào?</div>
</div></section>` },
    ] },
    { id: 'what', q: 'Điều gì', qt: 'Chúng ta nên dạy điều gì, và theo thứ tự nào?', head: () => `<div class="parthead" id="what"><div class="wrap">
  <div class="q">Điều gì</div>
  <h2>Chúng ta nên dạy điều gì, và theo thứ tự nào?</h2>
  <p>Chúa Jêsus phán: “dạy họ giữ hết cả mọi điều mà ta đã truyền cho các ngươi” (Ma-thi-ơ 28:20). Trong “hết cả mọi điều” ấy có ít nhất ba lĩnh vực, và ba lĩnh vực ấy trở thành bản thiết kế tăng trưởng và lộ trình môn đồ.</p>
  <span class="ch">Phần 2 · Chương 7–14</span>
</div></div>`, leaves: [
      { slug: 'nurture', ch: 'Chương 7', t: 'Đào tạo môn đồ là gì?', one: 'Ba lĩnh vực của mọi điều Ngài đã truyền: gặp gỡ, tăng trưởng và nhân rộng', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">CHƯƠNG 7 · ĐÀO TẠO MÔN ĐỒ LÀ GÌ?</div>
  <h3 class="t">Ba lĩnh vực của mọi điều Ngài đã truyền</h3>
  <p class="lead">Điều Chúa Jêsus đã làm với các môn đồ Ngài là sự đào tạo môn đồ, và nội dung của nó là hết cả mọi điều Chúa Jêsus đã truyền. Sự đào tạo môn đồ không dừng lại ở việc trở thành môn đồ; nó tiếp tục cho đến khi môn đồ hóa người khác.</p>
  <div class="areas">
    <div class="area e"><b>Gặp gỡ Đấng Christ</b><span>Gặp gỡ</span><small>Khóa Người Mới</small></div>
    <div class="area g"><b>Tăng trưởng trong Đấng Christ</b><span>Tăng trưởng</span><small>Nền Tảng · Trung Cấp</small></div>
    <div class="area r"><b>Môn đồ hóa người khác</b><span>Nhân rộng</span><small>Khóa Nâng Cao</small></div>
  </div>
</div></section>` },
      { slug: 'blueprint', ch: 'Chương 8', t: 'Bản thiết kế tăng trưởng', one: 'Những người được gây dựng qua sự đào tạo môn đồ — một hình có thể bấm vào', html: (x) => `<section class="blk alt" id="blueprint"><div class="wrap">
  <div class="eyebrow">CHƯƠNG 8 · BẢN THIẾT KẾ TĂNG TRƯỞNG FAITH BUILDER</div>
  <h3 class="t">Những người được gây dựng qua sự đào tạo môn đồ</h3>
  <p class="lead">Mục tiêu của sự đào tạo môn đồ có thể tóm lại trong ba cụm từ: hiệp một với Đấng Christ, bước đi với Đấng Christ, và hình ảnh của Đấng Christ. Nhưng người tăng trưởng như vậy trở thành người thế nào và sống vì điều gì? Bản thiết kế tăng trưởng vẽ câu trả lời trong một bức tranh, dựa trên Hội Thánh học của Phần 1.</p>
  ${x.blueprint()}
  <div class="bridge">Nói cách khác, bản thiết kế tăng trưởng là bức tranh ba diện mạo của Hội Thánh được hiện thực hóa trong một tín hữu. Cơ Đốc nhân là một người trong dân được gọi của Đức Chúa Trời, còn môn đồ và nhân chứng là người được Hội Thánh đào tạo và sai đi. Vậy Hội Thánh gây dựng một người như thế qua con đường nào? Con đường ấy là lộ trình môn đồ.</div>
</div></section>` },
      { slug: 'roadmap', ch: 'Chương 9–14', t: 'Lộ trình môn đồ', one: 'Bốn khóa · 21 loạt sách · 79 cuốn, với mục lục của mỗi cuốn', html: (x) => `<section class="blk" id="roadmap"><div class="wrap">
  <div class="eyebrow">CHƯƠNG 9–14 · LỘ TRÌNH MÔN ĐỒ FAITH BUILDER</div>
  <h3 class="t">Ba lĩnh vực, bốn khóa · ${x.TOTAL.series} loạt sách · ${x.TOTAL.books} cuốn</h3>
  <p class="lead">Ba lĩnh vực — gặp gỡ, tăng trưởng và nhân rộng — trở thành bốn khóa của lộ trình, vì lĩnh vực thứ hai, tăng trưởng trong Đấng Christ, được chia thành Khóa Nền Tảng và Khóa Trung Cấp. Khóa Nền Tảng trước hết cho thấy toàn cảnh của sự tăng trưởng, và Khóa Trung Cấp học lại chính bức tranh ấy sâu hơn và chi tiết hơn.</p>
  <div class="grid g2" style="margin-top:24px">${x.courseCards()}</div>
  <p class="small" style="margin-top:16px">Càng đi xa trên lộ trình, trọng tâm càng chuyển từ sự hiểu biết sang đời sống, và từ bản thân sang người khác. Trong trang của mỗi khóa, hãy bấm “Mục lục” ở mỗi cuốn để xem các chương. Các bản tiếng Việt, tiếng Hàn, tiếng Anh, tiếng Nhật, tiếng Trung, tiếng Ả Rập, tiếng Ba Tư và tiếng Tây Ban Nha đều dùng cùng một số VOL.</p>

  <h4 id="where" style="font-size:21px;color:var(--navy);margin-top:40px;scroll-margin-top:80px">Tôi đang đứng ở đâu?</h4>
  <div class="where">
    <a href="${x.L}roadmap/newcomer/"><b>Tôi mới đến Hội Thánh</b><span>Khóa Người Mới · bắt đầu với Đứng Trước Tin Lành</span></a>
    <a href="${x.L}roadmap/newcomer/#v002"><b>Tôi từ Hội Thánh khác chuyển đến</b><span>Khóa Người Mới · Đứng Vững Trên Tin Lành</span></a>
    <a href="${x.L}roadmap/basic/"><b>Tôi đã học xong Khóa Người Mới</b><span>Khóa Nền Tảng · bắt đầu với Loạt Sách Nền Tảng</span></a>
    <a href="${x.L}roadmap/intermediate/"><b>Tôi đã học xong Khóa Nền Tảng</b><span>Khóa Trung Cấp · bắt đầu với Loạt Sách Kinh Thánh</span></a>
    <a href="${x.L}roadmap/advanced/"><b>Tôi muốn phục vụ với tư cách người lãnh đạo</b><span>Khóa Nâng Cao · bắt đầu với Loạt Sách Rô-ma 8</span></a>
  </div>
</div></section>` },
    ] },
    { id: 'how', q: 'Thế nào', qt: 'Lộ trình nên được áp dụng trong Hội Thánh thế nào?', head: () => `<div class="parthead" id="how"><div class="wrap">
  <div class="q">Thế nào</div>
  <h2>Lộ trình nên được áp dụng trong Hội Thánh thế nào?</h2>
  <p>Phần 3 là một kết luận tạm thời tôi rút ra sau khi đã suy nghĩ lâu dài về cách nối kết hệ thống đào tạo môn đồ với cách điều hành Hội Thánh. Tôi không khẳng định đó là câu trả lời duy nhất; tôi xin đưa ra như một đề nghị cho các đồng lao mục sư và các mục sư trẻ đang đi cùng con đường này.</p>
  <span class="ch">Phần 3 · Chương 15–18</span>
</div></div>`, leaves: [
      { slug: 'system', ch: 'Chương 15', t: 'Một hệ thống đào tạo môn đồ tối thiểu', one: 'Làm trống trước; xây các nhóm đào tạo môn đồ trên nhóm chia sẻ bài giảng', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">CHƯƠNG 15 · MỘT HỆ THỐNG ĐÀO TẠO MÔN ĐỒ TỐI THIỂU</div>
  <h3 class="t">Phải làm trống trước khi có thể lấp đầy</h3>
  <p class="lead">Nhiều Hội Thánh cố thêm một chương trình đào tạo môn đồ trong khi vẫn giữ nguyên mọi buổi nhóm, mọi cuộc họp và mọi hoạt động hiện có. Nhưng chỉ khi bớt đi điều gì đó thì mới có chỗ cho điều mới. Cũng vậy, không phải mọi Hội Thánh đều cần có mọi thứ, nhưng có một mức tối thiểu mà Hội Thánh nào cũng nên có.</p>
  <div class="grid g2" style="margin-top:22px">
    <div class="card"><div class="k">NHÓM NHỎ CĂN BẢN NHẤT</div><h4>Nhóm chia sẻ bài giảng</h4><p>Bài giảng Chúa Nhật của mục sư được biến thành tài liệu thảo luận và được chia sẻ cùng nhau. Mục đích đầu tiên là chăm sóc, nhưng khi người hướng dẫn giữ được trọng tâm, sự đào tạo môn đồ cũng diễn ra ở đây. Các nhóm đào tạo môn đồ được xây trên nền tảng này.</p></div>
    <div class="card"><div class="k">CHO MỌI TÍN HỮU</div><h4>Người Mới và Nền Tảng</h4><p>Không có Khóa Người Mới, người mới sẽ mãi là khách; không có Khóa Nền Tảng, tín hữu sẽ sống đời sống Cơ Đốc mà chưa bao giờ thấy toàn cảnh của sự tăng trưởng.</p></div>
    <div class="card"><div class="k">ĐI SÂU SUỐT ĐỜI</div><h4>Khóa Trung Cấp</h4><p>Khóa Trung Cấp không hẳn là một giai đoạn mà là một chiều sâu. Đó không phải là điều học một lần rồi xong, mà là một khóa chúng ta tiếp tục đi sâu suốt đời.</p></div>
    <div class="card"><div class="k">CHO NHỮNG NGƯỜI SẼ LÀM LÃNH ĐẠO</div><h4>Khóa Nâng Cao</h4><p>Hội Thánh tìm những người cần được dấy lên làm người lãnh đạo và dạy họ Khóa Nâng Cao tùy theo vai trò họ sẽ đảm nhận. Khi đó sự đào tạo môn đồ không bị gắn chặt vào một mục sư mà lan ra khắp Hội Thánh.</p></div>
  </div>
  <div class="bridge">Nhưng không hệ thống nào, dù tốt đến đâu, tự nó vận hành. Nói cách khác, xây dựng một hệ thống đào tạo môn đồ rốt cuộc là dấy lên những người lãnh đạo tín hữu gánh vác nó.</div>
</div></section>` },
      { slug: 'leaders', ch: 'Chương 16–17', t: 'Người lãnh đạo tín hữu', one: 'Người lãnh đạo ban ngành, người hướng dẫn học Kinh Thánh, người hướng dẫn nhóm nhỏ và các khóa của họ', html: () => `<section class="blk alt" id="leaders"><div class="wrap">
  <div class="eyebrow">CHƯƠNG 16–17 · NGƯỜI LÃNH ĐẠO TÍN HỮU</div>
  <h3 class="t">Ba loại người lãnh đạo tín hữu</h3>
  <div class="grid g3" style="margin-top:18px">
    <div class="card"><div class="k">NGƯỜI LÃNH ĐẠO BAN NGÀNH</div><h4>Người lãnh đạo ban ngành</h4><p>Dẫn dắt một ban ngành hay một mục vụ của Hội Thánh, như ban thờ phượng hay ban thiếu nhi, và giúp mọi người cùng nhau phục vụ.</p></div>
    <div class="card"><div class="k">NGƯỜI HƯỚNG DẪN HỌC KINH THÁNH</div><h4>Người hướng dẫn học Kinh Thánh</h4><p>Học các sách của Khóa Người Mới và Khóa Nền Tảng với học viên và gây dựng họ, một kèm một hoặc với hai ba người.</p></div>
    <div class="card"><div class="k">NGƯỜI HƯỚNG DẪN NHÓM NHỎ</div><h4>Người hướng dẫn nhóm nhỏ</h4><p>Dẫn dắt một nhóm nhỏ trong việc chia sẻ Lời Chúa và chăm sóc lẫn nhau. Nhóm chia sẻ bài giảng là khung căn bản.</p></div>
  </div>
  <div class="flow">
    <div class="row"><div class="who"><b>Người lãnh đạo ban ngành</b><span></span></div><ol><li>Người Mới và Nền Tảng</li><li>Loạt Sách Rô-ma 8 · Loạt Sách Hội Thánh</li><li class="x">Nơi phục vụ</li></ol></div>
    <div class="row"><div class="who"><b>Người hướng dẫn học Kinh Thánh</b><span></span></div><ol><li>Người Mới và Nền Tảng</li><li>Loạt Sách Rô-ma 8 · Loạt Sách Hội Thánh</li><li>Học Kinh Thánh Quy Nạp · Loạt Sách Nhóm Nhỏ</li><li class="x">Huấn luyện người hướng dẫn học Kinh Thánh</li></ol></div>
    <div class="row"><div class="who"><b>Người hướng dẫn nhóm nhỏ</b><span></span></div><ol><li>Người Mới và Nền Tảng</li><li>Loạt Sách Rô-ma 8 · Loạt Sách Hội Thánh</li><li>Học Kinh Thánh Quy Nạp · Loạt Sách Nhóm Nhỏ</li><li class="x">Kinh nghiệm nhóm nhỏ · tập sự</li></ol></div>
  </div>
  <p class="small" style="margin-top:12px">Thời gian và thứ tự của các khóa này có thể thay đổi tùy hoàn cảnh của Hội Thánh. Hoàn tất các khóa là điều kiện cần để trở thành người lãnh đạo, chứ không phải điều kiện đủ. Người lãnh đạo được dấy lên không phải vì học xong các khóa mà vì sự trưởng thành.</p>
  <div class="grid g2" style="margin-top:26px">
    <div class="card"><div class="k">CHƯƠNG 17 · VAI TRÒ VÀ CHỨC VỤ</div><h4>“Người lãnh đạo ban ngành và trưởng lão”</h4><p>Người lãnh đạo ban ngành và chức vụ trong Hội Thánh có những tiêu chuẩn khác nhau. Vì vậy chúng ta gọi những người dẫn dắt một mục vụ là “người lãnh đạo ban ngành” bất kể chức vụ của họ, và khi họ cũng có chức vụ thì gọi vai trò trước rồi đến chức vụ.</p></div>
    <div class="card"><div class="k">CHƯƠNG 17 · BỔ NHIỆM TRƯỞNG LÃO</div><h4>Những người dạy dỗ, chăm sóc và dẫn dắt</h4><p>Ba nhiệm vụ của trưởng lão tương ứng với vai trò của người hướng dẫn học Kinh Thánh, người hướng dẫn nhóm nhỏ và người lãnh đạo ban ngành. Vì vậy tôi đề nghị những người sẽ làm trưởng lão trước hết kinh nghiệm ba vai trò này — nhưng kinh nghiệm ấy không bao giờ được trở thành một chiếc thang để leo lên chức vụ.</p></div>
  </div>
</div></section>` },
      { slug: 'principles', ch: 'Chương 18', t: 'Những nguyên tắc hướng dẫn các buổi nhóm đào tạo môn đồ', one: 'Mỗi tuần một cuốn, từ toàn thể đến các phần, và giữ trọng tâm', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">CHƯƠNG 18 · NHỮNG NGUYÊN TẮC HƯỚNG DẪN CÁC BUỔI NHÓM ĐÀO TẠO MÔN ĐỒ</div>
  <h3 class="t">Cuốn sách là một công cụ</h3>
  <p class="lead">Lời giải thích đã có trong sách, và học viên đến sau khi đã đọc. Vì vậy người hướng dẫn các buổi nhóm đào tạo môn đồ không giảng lại cuốn sách; họ dẫn dắt cuộc thảo luận bằng những câu hỏi.</p>
  <div class="principles">
    <div><b>Mỗi tuần một cuốn</b><span>Một loạt ba cuốn được học xong cùng nhau trong ba tuần, một loạt năm cuốn trong năm tuần.</span></div>
    <div><b>Chuẩn bị tối thiểu</b><span>Đọc sách trước và trả lời tất cả các câu hỏi.</span></div>
    <div><b>Từ toàn thể đến các phần</b><span>Trước hết cho thấy dòng chảy của cả cuốn sách, rồi mới đi vào từng bài.</span></div>
    <div><b>Giữ trọng tâm</b><span>Giữ bản đồ lô-gíc của bài học trong đầu và giữ cuộc thảo luận đi đúng hướng.</span></div>
    <div><b>Học tốt nhất khi dạy lại</b><span>Để học viên giải thích điều mình đã học bằng lời của chính mình.</span></div>
    <div><b>Đào tạo môn đồ không vội vàng</b><span>Con người được thay đổi suốt cả đời, từng chút một và tích lũy dần.</span></div>
  </div>
</div></section>` },
      { slug: 'conclusion', ch: 'Kết luận', t: 'Khi những người đã được đào tạo lại đào tạo người khác', one: 'Lộ trình đi trọn một vòng', html: (x) => `<section class="close"><div class="wrap">
  <div class="eyebrow">KẾT LUẬN</div>
  <h3>Khi những người đã được đào tạo lại đào tạo người khác</h3>
  <p>Lộ Trình Môn Đồ Faith Builder không phải là con đường kết thúc ở một phía; đó là con đường đi trọn một vòng.</p>
  <div class="loop"><span>Dân được gọi của Đức Chúa Trời</span><i>→</i><span>Môn đồ của Đấng Christ</span><i>→</i><span>Nhân chứng được sai đi</span><i>→</i><span>Một người mới</span><i>↺</i></div>
  <p>Và công việc này luôn bắt đầu không phải với một hệ thống lớn, mà với một người.</p>
  <a class="btn red" style="margin-top:18px" href="${PLAY0}" target="_blank" rel="noopener">Đọc sách miễn phí</a>
  <a class="btn line" href="${x.L}vol000/">Giới thiệu sách</a>
</div></section>` },
    ] },
    { id: 'about', q: 'Giới thiệu', qt: 'Mục sư Tống Chính Hiến · Nhà Xuất Bản Faith Builder', leaves: [
      { slug: 'author', ch: 'Tác giả', t: `Mục sư ${AUTHOR}`, one: 'Niềm xác tín, chức vụ, và ba khải tượng của Nhà Xuất Bản Faith Builder', html: (x) => `<section class="blk" id="about"><div class="wrap">
  <div class="eyebrow">VỀ TÁC GIẢ</div>
  <h3 class="t">Mục sư ${AUTHOR}</h3>
  <p class="lead">Mục sư ${AUTHOR} là mục sư được tấn phong của Giáo Hội Trưởng Lão Hàn Quốc (HapDong) và là giám đốc Nhà Xuất Bản Faith Builder, một mục vụ văn phẩm Cơ Đốc. Ông xem việc viết những “sách học hoàn chỉnh dạng đọc” phong phú và được xây dựng cẩn thận—để các tín hữu có thể đọc và suy ngẫm sâu xa trước, rồi cùng nhau thảo luận—và việc giúp các Hội Thánh tại Hàn Quốc và trên các cánh đồng truyền giáo tự xây dựng hệ thống đào tạo môn đồ của mình, là sứ mạng của quãng đời còn lại. Ông đã xuất bản ${x.TOTAL.books} cuốn sách học và cuốn sách hướng dẫn chung, <i>${TITLE0}</i>, dưới dạng sách điện tử bằng tiếng Hàn, tiếng Anh, tiếng Nhật, tiếng Trung, tiếng Ả Rập, tiếng Tây Ban Nha, tiếng Ba Tư và tiếng Việt.</p>
  <div class="grid g2" style="margin-top:26px">
    <div class="card creed">
      <h4 style="margin-top:0">Về giáo lý</h4><p>Ông tin rằng thần học Cải Chánh diễn tả lẽ thật của Kinh Thánh một cách tốt nhất; vì vậy ông quý trọng Bản Tín Điều Westminster cùng Đại và Tiểu Giáo Lý Vấn Đáp như những tiêu chuẩn giáo lý.</p>
      <h4>Về mục vụ</h4><p>Ông tin rằng Hội Thánh là dân của Đức Chúa Trời được gọi ra khỏi thế gian và là những nhân chứng của Đấng Christ được sai vào thế gian; vì vậy ông đặt sự đào tạo môn đồ—đào tạo dân Đức Chúa Trời thành môn đồ của Đấng Christ và sai họ vào thế gian như những nhân chứng—vào trung tâm của mục vụ.</p>
      <h4>Là người giảng đạo</h4><p>Ông tin rằng Kinh Thánh dạy dỗ, bẻ trách và sửa trị tín hữu để họ sống theo tiêu chuẩn công bình Đức Chúa Trời muốn; vì vậy ông giảng để trung tín bày tỏ ý muốn của Đức Chúa Trời trong Kinh Thánh.</p>
    </div>
    <div class="card">
      <h4>Chức vụ</h4>
      <ul class="tl">
        <li>Giám đốc Nhà Xuất Bản Faith Builder · Giảng viên tại Cheongmokwon (bồi dưỡng mục sư) <span class="y">hiện nay</span></li>
        <li>Mục sư quản nhiệm, Hội Thánh Bukmun, Jeonju <span class="y">2016–2024</span></li>
        <li>Mục sư phụ trách đời sống tâm linh và đào tạo môn đồ, Hội Thánh Grace Korean, Vancouver, Canada <span class="y">2010–2016</span></li>
        <li>Mục sư khai lập Hội Thánh Taean SaRang <span class="y">2005–2010</span></li>
        <li>Mục sư tư vấn, Trung tâm Đào tạo Môn đồ Quốc tế, Hội Thánh SaRang <span class="y">2002–2005</span></li>
        <li>Mục sư phụ trách ban người khuyết tật, Hội Thánh SaRang, Seoul <span class="y">1999–2001</span></li>
      </ul>
      <h4 style="margin-top:22px">Học vấn</h4>
      <ul class="tl">
        <li>Thạc sĩ Thần học (M.Div.), Chủng viện Thần học Chongshin <span class="y">1996</span></li>
        <li>Chương trình cao học ngành phúc lợi xã hội, Đại học Quốc gia Seoul <span class="y">1993</span></li>
        <li>Cử nhân ngành phúc lợi xã hội, Đại học Quốc gia Seoul <span class="y">1991</span></li>
      </ul>
    </div>
  </div>
  <div class="card" id="publisher" style="margin-top:18px;scroll-margin-top:80px">
    <div class="k">NHÀ XUẤT BẢN FAITH BUILDER</div><h4>Ba khải tượng của Nhà Xuất Bản Faith Builder</h4>
    <div class="grid g3" style="margin-top:10px">
      <div><b>Faith Builder</b><p>Giúp mỗi tín hữu tự suy ngẫm và học Lời lẽ thật, để xây ngôi nhà đức tin không bị lay chuyển trước bất cứ cơn sóng nào của thế gian.</p></div>
      <div><b>Pace Builder</b><p>Đồng lao với các mục sư và người lãnh đạo tín hữu bằng những “sách học hoàn chỉnh” đã được kiểm chứng, để họ môn đồ hóa tín hữu một cách có hệ thống và bền vững.</p></div>
      <div><b>Kingdom Builder</b><p>Dịch sách sang các ngôn ngữ trên thế giới cho các giáo sĩ truyền giáo xuyên văn hóa, để những người lãnh đạo địa phương nơi cánh đồng truyền giáo được môn đồ hóa một cách có hệ thống.</p></div>
    </div>
  </div>
</div></section>` },
      { slug: 'consulting', ch: 'Tư vấn đào tạo môn đồ', t: 'Tư vấn đào tạo môn đồ', one: 'Đồng hành với các Hội Thánh nhỏ và Hội Thánh nơi cánh đồng truyền giáo để họ tự gây dựng tín hữu của mình', html: (x) => `<section class="blk" id="consulting"><div class="wrap">
  <div class="eyebrow">TƯ VẤN ĐÀO TẠO MÔN ĐỒ</div>
  <h3 class="t">Để Hội Thánh tự gây dựng tín hữu của mình</h3>
  <p class="lead">Nhiều mục sư và giáo sĩ có những tài liệu tốt, nhưng dừng lại trước câu hỏi: “Thật sự thì làm điều này thế nào trong Hội Thánh của chúng tôi?” Tư vấn đào tạo môn đồ trả lời đúng câu hỏi ấy. Chúng tôi cùng anh chị em nhìn vào tình hình Hội Thánh, thiết kế một hệ thống đào tạo môn đồ tối thiểu mà Hội Thánh thật sự có thể duy trì, và đồng hành cho đến khi những người lãnh đạo đầu tiên gánh vác nó được dấy lên.</p>
  <div class="grid g2" style="margin-top:24px">
    <div class="card"><div class="k">DÀNH CHO AI ①</div><h4>Các giáo sĩ đang xây dựng Hội Thánh</h4><p>Giáo sĩ không chỉ là người rao giảng Tin Lành; rốt cuộc họ là người xây dựng và chăn dắt Hội Thánh. Và nhiều người dừng lại ở câu hỏi: “Giờ đây gây dựng những tín hữu mới này thế nào?” Sách Faith Builder có bằng tiếng Việt, tiếng Anh, tiếng Trung, tiếng Tây Ban Nha và nhiều ngôn ngữ khác, nên anh chị em có thể đặt vào tay những người lãnh đạo địa phương những cuốn sách bằng chính ngôn ngữ của họ và bắt đầu.</p></div>
    <div class="card"><div class="k">DÀNH CHO AI ②</div><h4>Mục sư của các Hội Thánh nhỏ và vừa</h4><p>Trong phần lớn các Hội Thánh, một mục sư gần như một mình gánh việc giảng dạy, thăm viếng và điều hành. Điều các Hội Thánh này thiếu không phải là tài liệu mà là thời gian và nhân lực. Vì vậy chúng tôi cùng nhau sắp xếp điều gì cần bỏ bớt và điều gì cần giữ, và tìm cách xây dựng sự đào tạo môn đồ trên những buổi nhóm sẵn có.</p></div>
  </div>
  <h4 style="font-size:21px;color:var(--navy);margin-top:40px">Chúng tôi giúp điều gì</h4>
  <ol class="steps"><li><b>Chẩn đoán</b> — cùng nhau nhìn vào quy mô của Hội Thánh hay cánh đồng truyền giáo, các buổi nhóm hiện có và nhân lực sẵn có.</li><li><b>Thiết kế</b> — vẽ một hệ thống đào tạo môn đồ tối thiểu phù hợp: điều gì cần bỏ bớt, cách xây sự đào tạo môn đồ trên nhóm chia sẻ bài giảng, và bắt đầu từ đâu trên lộ trình.</li><li><b>Dấy lên</b> — cùng nhau dấy lên hai ba người hướng dẫn học Kinh Thánh đầu tiên. Nói cách khác, chúng tôi giúp chuyển từ một mục sư gánh mọi việc một mình sang những tín hữu gây dựng tín hữu.</li><li><b>Xem lại</b> — định kỳ cùng nhau xem lại tiến trình và quyết định bước tiếp theo.</li></ol>
  <h4 style="font-size:21px;color:var(--navy);margin-top:40px">Chúng tôi có thể giúp theo những cách này</h4>
  <p style="margin-top:8px">Chúng tôi không làm tất cả những cách này cùng một lúc. Chúng tôi lắng nghe tình hình của anh chị em và cùng nhau chọn cách phù hợp.</p>
  <div class="grid g2" style="margin-top:14px"><div class="card"><div class="k">1</div><h4>Đào tạo mục sư</h4><p>Chúng tôi trực tiếp môn đồ hóa các mục sư qua sự đào tạo môn đồ một kèm một, các lớp đào tạo môn đồ và sách Faith Builder, vì chính mục sư phải được môn đồ hóa trước thì mới có thể môn đồ hóa tín hữu của mình.</p></div><div class="card"><div class="k">2</div><h4>Hội thảo cho mục sư</h4><p>Chúng tôi chia sẻ tại sao chúng ta môn đồ hóa, nên dạy điều gì và theo thứ tự nào, và Hội Thánh có thể bắt đầu thế nào, dựa trên cuốn <i>${TITLE0}</i>.</p></div><div class="card"><div class="k">3</div><h4>Buổi nhóm khích lệ tín hữu tham gia đào tạo môn đồ</h4><p>Từ Lời Chúa, chúng tôi cho thấy tại sao tín hữu cần được môn đồ hóa và qua đó họ lớn lên thành người thế nào, để họ mở lòng đón nhận sự đào tạo môn đồ và bước bước đầu tiên.</p></div><div class="card"><div class="k">4</div><h4>Tư vấn đồng hành</h4><p>Chúng tôi đồng hành với một Hội Thánh từ ba đến sáu tháng, từ chẩn đoán và thiết kế đến huấn luyện những người lãnh đạo đầu tiên và xem lại.</p></div><div class="card"><div class="k">5</div><h4>Tư vấn trực tuyến</h4><p>Được thực hiện trực tuyến để khoảng cách không phải là trở ngại; các Hội Thánh nơi cánh đồng truyền giáo và các Hội Thánh ở xa đều có thể tham gia.</p></div></div>
  <div class="card" style="margin-top:26px"><div class="k">CHI PHÍ</div><h4>Tư vấn bằng sự đồng hành</h4><p>Chúng tôi không đặt giá cho việc tư vấn đào tạo môn đồ; thay vào đó, chúng tôi nhận sự dâng hiến cho mục vụ của Nhà Xuất Bản Faith Builder: một lần dâng hay ủng hộ định kỳ, tùy theo hoàn cảnh của Hội Thánh hay cánh đồng truyền giáo. Cũng như việc học có cái giá phải trả thì được theo đến cùng, sự tư vấn dựa trên lòng dâng hiến trở thành một sự đồng hành cam kết hơn cho cả hai bên. Và sự dâng hiến của anh chị em lại được dùng để viết và dịch sách cho việc gây dựng những Hội Thánh khác. <a href="${x.L}about/support/">Về việc dâng hiến →</a></p></div>
  <div style="margin-top:30px;text-align:center">
    <p class="lead">Chúng tôi nhận yêu cầu qua email. Xin viết ngắn gọn về Hội Thánh hay cánh đồng truyền giáo của anh chị em và những câu hỏi của anh chị em.</p>
    <a class="btn red" style="margin-top:12px" href="mailto:faithbuilder.kr@gmail.com?subject=${encodeURIComponent('Discipleship consulting')}">faithbuilder.kr@gmail.com</a>
    <a class="btn ghost" href="${x.L}what/roadmap/">Lộ trình</a>
  </div>
</div></section>` },
      { slug: 'sermons', ch: 'Bài giảng', t: 'Bài giảng', one: 'Bài giảng trên YouTube (bằng tiếng Hàn)', html: () => `<section class="blk alt" id="sermons"><div class="wrap">
  <div class="eyebrow">BÀI GIẢNG</div>
  <h3 class="t">Bài giảng</h3>
  <p class="lead">Các bài giảng của Mục sư Tống bằng tiếng Hàn được đăng trên YouTube. Phụ đề tự động của YouTube có thể giúp anh chị em theo dõi.</p>
  <div class="ser">
    <a href="https://www.youtube.com/watch?v=NX4t3tH9iuo" target="_blank" rel="noopener"><small>Ma-thi-ơ 16:16–19</small><b>Giải nghĩa các phước lành trong Phúc Âm Ma-thi-ơ</b></a>
    <a href="https://www.youtube.com/watch?v=fviRtssOEtY" target="_blank" rel="noopener"><small>Lê-vi Ký 11:45</small><b>Học sự thánh khiết từ sách Lê-vi Ký</b></a>
    <a href="https://www.youtube.com/watch?v=9CMIhR2zsW8" target="_blank" rel="noopener"><small>Sáng Thế Ký 22:2 · Ê-phê-sô 6:4 · Ma-thi-ơ 7:11</small><b>Chúng ta vẫn đang học làm cha mẹ</b></a>
  </div>
  <a class="btn navy" style="margin-top:22px" href="https://youtube.com/@pastor.song-f3h" target="_blank" rel="noopener">Thêm bài giảng trên YouTube</a>
</div></section>` },
      { slug: 'support', ch: 'Ủng hộ', t: 'Cùng đồng hành trong mục vụ này', one: 'Cầu nguyện, đọc và giới thiệu, và ủng hộ việc dịch thuật', html: (x) => `<section class="blk" id="support"><div class="wrap">
  <div class="eyebrow">ỦNG HỘ</div>
  <h3 class="t">Cùng đồng hành trong mục vụ này</h3>
  <p class="lead">Nhà Xuất Bản Faith Builder là một mục vụ văn phẩm Cơ Đốc. Chúng tôi dịch sách sang các ngôn ngữ của những cánh đồng truyền giáo để những người lãnh đạo địa phương được môn đồ hóa bằng Lời Chúa. Sự dâng hiến của anh chị em được dùng cho việc viết và nghiên cứu, làm sách điện tử, dịch thuật cho các cánh đồng truyền giáo, và in sách giấy trong tương lai.</p>
  <div class="card" style="margin-top:24px;border:2px solid var(--gold)">
    <div class="k">PAYPAL</div>
    <h4 style="font-size:23px;margin-top:6px">Dâng hiến trực tuyến qua PayPal</h4>
    <p>Anh chị em có thể dâng bằng tài khoản PayPal hoặc thẻ tín dụng hay thẻ ghi nợ. Xin nhập số tiền anh chị em muốn dâng.</p>
    <a class="btn red" style="margin-top:14px" href="https://www.paypal.com/ncp/payment/T4XE4A389NQGY" target="_blank" rel="noopener">Dâng hiến qua PayPal</a>
    <p class="small" style="margin-top:12px">Nhà Xuất Bản Faith Builder là nhà xuất bản đăng ký tại Hàn Quốc; vì vậy các khoản dâng hiến không được khấu trừ thuế. Với các khoản dâng lớn hay chuyển khoản ngân hàng, xin liên hệ với chúng tôi.</p>
  </div>
  <div class="card" id="members" style="margin-top:18px;scroll-margin-top:80px"><div class="k">NGƯỜI ỦNG HỘ HẰNG NĂM</div><h4>Trở thành người ủng hộ hằng năm</h4><p>Chúng tôi chào đón những người ủng hộ, cá nhân hay Hội Thánh, đứng bên mục vụ này năm này qua năm khác. Mỗi năm một lần, xin dâng số tiền anh chị em chọn qua PayPal, rồi gửi email cho chúng tôi biết tên của anh chị em (hoặc tên Hội Thánh). Chúng tôi sẽ gửi tin về sách mới và các đề tài cầu nguyện, cùng báo cáo mục vụ mỗi năm một lần.</p></div>
  <div class="grid g3" style="margin-top:18px"><div class="card"><div class="k">CẦU NGUYỆN</div><h4>Cầu nguyện cho mục vụ này</h4><p>Xin cầu nguyện để những cuốn sách này giúp các Hội Thánh và giáo sĩ gây dựng tín hữu thành môn đồ và nhân chứng của Đấng Christ.</p></div><div class="card"><div class="k">ĐỌC VÀ GIỚI THIỆU</div><h4>Đọc và chia sẻ</h4><p>Hãy đọc sách, dùng trong nhóm nhỏ của anh chị em, và giới thiệu cho các mục sư và giáo sĩ có thể cần đến.</p></div><div class="card"><div class="k">TƯ VẤN</div><h4>Tư vấn đào tạo môn đồ</h4><p>Các Hội Thánh và giáo sĩ nhận tư vấn ủng hộ mục vụ bằng sự dâng hiến một lần hay định kỳ, tùy theo khả năng. <a href="${x.L}about/consulting/">Tư vấn đào tạo môn đồ →</a></p></div></div>
  <p class="lead" style="margin-top:22px">Liên hệ: <a href="mailto:faithbuilder.kr@gmail.com"><b>faithbuilder.kr@gmail.com</b></a></p>
</div></section>` },
      { slug: 'contact', ch: 'Liên hệ', t: 'Tìm sách và liên hệ', one: 'Cách tìm sách, và việc dùng sách trong Hội Thánh', html: () => `<section class="blk alt" id="contact"><div class="wrap">
  <div class="eyebrow">LIÊN HỆ</div>
  <h3 class="t">Tìm sách và liên hệ</h3>
  <div class="grid g2">
    <div class="card"><h4>Cách tìm sách</h4><p>Sách Faith Builder được xuất bản dưới dạng sách điện tử.</p>
      <ol style="margin:10px 0 0;padding-left:22px;font-size:16px"><li>Mở Play Store hoặc Google Play Books.</li><li>Tìm <b>Tống Chính Hiến</b> hoặc tên sách.</li><li>Xem tất cả các sách ở thẻ “Sách”.</li></ol>
      <a class="btn navy" style="margin-top:14px" href="${PLAY_ALL}" target="_blank" rel="noopener">Tất cả sách trên Google Play Books</a></div>
    <div class="card"><h4>Dùng sách trong Hội Thánh hay cánh đồng truyền giáo</h4><p>Để dùng sách trong Hội Thánh hay nơi truyền giáo, hoặc để hỏi về việc dịch thuật và hợp tác, xin liên hệ với chúng tôi.</p>
      <p style="margin-top:12px;font-size:18px"><a href="mailto:faithbuilder.kr@gmail.com"><b>faithbuilder.kr@gmail.com</b></a></p></div>
  </div>
</div></section>` },
    ] },
  ],

  vol0Body: (x) => `
<section class="blk"><div class="wrap">
  <div class="eyebrow">VỀ CUỐN SÁCH NÀY</div>
  <h3 class="t">Tấm bản đồ, và những lý do để đi con đường ấy</h3>
  <p class="lead">Nhà Xuất Bản Faith Builder đã xuất bản ${x.TOTAL.books} cuốn sách, từ Khóa Người Mới đến Khóa Nâng Cao, và đặt ở cuối mỗi cuốn “Lộ Trình Môn Đồ Faith Builder” cho thấy mỗi cuốn thuộc về khóa nào. Nhưng lộ trình chỉ là một tấm bản đồ; nó không thể giải thích tại sao chúng ta nên đi con đường ấy. Để gây dựng tín hữu, Hội Thánh không chỉ cần biết tấm bản đồ mà còn cần biết những lý do để đi con đường ấy. <i>${TITLE0}</i> được viết để giải thích chính những lý do ấy.</p>
  <div class="areas">
    <div class="area e"><b>Gặp gỡ Đấng Christ</b><small>Khóa Người Mới</small></div>
    <div class="area g"><b>Tăng trưởng trong Đấng Christ</b><small>Nền Tảng · Trung Cấp</small></div>
    <div class="area r"><b>Môn đồ hóa người khác</b><small>Khóa Nâng Cao</small></div>
  </div>
  <p class="lead" style="margin-top:20px">Đào tạo môn đồ không phải là một kỹ thuật để thay đổi con người. Đó là việc Hội Thánh đồng hành với một người bằng Lời Chúa và bằng đời sống, trong khi Đức Thánh Linh uốn nắn người ấy theo hình ảnh của Đấng Christ.</p>
</div></section>
<section class="blk alt"><div class="wrap">
  <div class="eyebrow">CẤU TRÚC CỦA SÁCH</div>
  <h3 class="t">Tại sao, điều gì và thế nào</h3>
  <div class="grid g3" style="margin-top:14px">
    <a class="card" style="text-decoration:none" href="${x.L}why/"><div class="k">PHẦN 1 · CHƯƠNG 1–6</div><h4>Tại sao Hội Thánh phải môn đồ hóa?</h4><p>Tìm lý do trong Hội Thánh học — dân của Đức Chúa Trời được gọi ra khỏi thế gian và những nhân chứng của Đấng Christ được sai vào thế gian — và trong tấm lòng của Đức Chúa Trời đối với mỗi tín hữu.</p></a>
    <a class="card" style="text-decoration:none" href="${x.L}what/"><div class="k">PHẦN 2 · CHƯƠNG 7–14</div><h4>Chúng ta nên dạy điều gì, và theo thứ tự nào?</h4><p>Định nghĩa lại sự đào tạo môn đồ, vẽ bản thiết kế tăng trưởng, và giải thích bốn khóa được xây trên các lĩnh vực gặp gỡ, tăng trưởng và nhân rộng.</p></a>
    <a class="card" style="text-decoration:none" href="${x.L}how/"><div class="k">PHẦN 3 · CHƯƠNG 15–18</div><h4>Lộ trình nên được áp dụng thế nào?</h4><p>Đề nghị một hệ thống đào tạo môn đồ tối thiểu, và cách dấy lên những người lãnh đạo ban ngành, người hướng dẫn học Kinh Thánh và người hướng dẫn nhóm nhỏ để vận hành hệ thống ấy.</p></a>
  </div>
</div></section>`,
  vol0Who: (x) => `
<section class="blk"><div class="wrap">
  <div class="eyebrow">CUỐN SÁCH NÀY DÀNH CHO AI</div>
  <h3 class="t">Ai nên đọc sách này</h3>
  <div class="grid g3" style="margin-top:14px">
    <div class="card"><h4>Mục sư và giáo sĩ</h4><p>Bắt đầu từ Hội Thánh học để cho thấy tại sao sự đào tạo môn đồ là bản chất của Hội Thánh, và giúp anh chị em xây dựng một hệ thống đào tạo môn đồ tối thiểu phù hợp với quy mô và hoàn cảnh của Hội Thánh hay cánh đồng truyền giáo.</p></div>
    <div class="card"><h4>Người lãnh đạo tín hữu</h4><p>Cho thấy người lãnh đạo ban ngành, người hướng dẫn học Kinh Thánh và người hướng dẫn nhóm nhỏ được trang bị thế nào, và các buổi nhóm đào tạo môn đồ được hướng dẫn ra sao.</p></div>
    <div class="card"><h4>Tín hữu đang học các sách</h4><p>Khi biết mình đang đứng ở đâu và sẽ học gì tiếp theo, mục đích của việc học trở nên rõ ràng. Phụ lục có mục lục của cả 79 cuốn.</p></div>
  </div>
  <div style="margin-top:30px;text-align:center">
    <a class="btn red" href="${PLAY0}" target="_blank" rel="noopener">Đọc miễn phí trên Google Play Books</a>
    <a class="btn ghost" href="${x.L}what/roadmap/">Lộ trình của 79 cuốn</a>
  </div>
</div></section>`,
};
