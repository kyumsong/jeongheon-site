import { readFileSync } from 'node:fs';
// Páginas en español. Los títulos y los contenidos de los libros están en site-data/es.json (del apéndice del VOL.000 en español).
const TITLE0 = 'El camino de discipulado Faith Builder';
const SUB0 = 'Por qué, qué y cómo discipulamos';
const AUTHOR = 'JeongHeon Song';
const play = (t) => 'https://play.google.com/store/search?q=' + encodeURIComponent(t + ' ' + AUTHOR) + '&c=books&hl=es';
const PLAY_ALL = 'https://play.google.com/store/search?q=' + encodeURIComponent(AUTHOR + ' Faith Builder serie') + '&c=books&hl=es';
// 구글 플레이 책·시리즈 주소(id)는 site-data/play.json 에 있습니다.
const PLAYD = JSON.parse(readFileSync(new URL('../site-data/play.json', import.meta.url), 'utf8')).es;
const PLAY0 = 'https://play.google.com/store/books/details?id=' + PLAYD.books['000'];

export default {
  code: 'es', prefix: 'es/', htmlLang: 'es', locale: 'es_419', label: 'Español', short: 'ES',
  siteName: 'Pastor JeongHeon Song · Editorial Faith Builder',
  fonts: 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700&family=Noto+Serif:wght@600;700&display=swap',
  sans: "'Noto Sans',system-ui,sans-serif", serif: "'Noto Serif',Georgia,serif",
  css: `body{word-break:normal;overflow-wrap:break-word;line-height:1.7}.badge b{font-size:15px}@media (max-width:860px){.badge b{font-size:11.5px}}.intro h1,.hero h1{letter-spacing:-.01em}.badge small{display:none}header.top nav{font-size:14px}header.top nav a{margin-left:13px}.qs a{grid-template-columns:118px 1fr 24px}.qs b{font-size:22px}@media (max-width:860px){.qs a{grid-template-columns:92px 1fr 18px}.qs b{font-size:17px}}`,
  og: 'og-es.jpg', cover: 'covers/es-vol000.jpg', coverH: 1024,
  title0: TITLE0, title0Html: 'El camino de discipulado<br>Faith Builder', sub0: SUB0, play0: PLAY0, play,
  bookRef: (v, t) => `VOL.${v} <i>${t}</i>`,
  bookTitle: (t) => t,
  countBooks: (n) => `${n} ${n === 1 ? 'libro' : 'libros'}`,
  courseMeta: (s, b) => `${s} series · ${b} libros · Toca «Contenido» en cualquier libro para ver sus capítulos`,
  courseBookNote: (id, x) => `El capítulo ${({ newcomer: '10', basic: '11–12', intermediate: '13', advanced: '14' })[id]} de <i>${TITLE0}</i> explica el lugar de este curso en toda la ruta. <a href="${x.L}vol000/" style="color:var(--gold-l)">Acerca del libro →</a>`,
  ui: {
    consultBtn: 'Servimos a las iglesias con consultoría de discipulado', consultSub: 'Acompañamos a iglesias pequeñas y del campo misionero para que edifiquen a su propia gente',
    whoName: 'Pastor JeongHeon Song', whoPub: 'Editorial Faith Builder',
    brand: 'Pastor JeongHeon Song', brandShort: 'Pastor Song', navBook: 'El libro', navAbout: 'Acerca de', navSupport: 'Apoyo', home: 'Inicio', firstScreen: 'Volver al inicio',
    next: 'SIGUIENTE', prev: 'ANTERIOR', toList: 'Volver a la lista', who: 'Pastor JeongHeon Song · Editorial Faith Builder', free: 'GRATIS',
    kicker: 'VOL.000 · Una guía para pastores y líderes', readFree: 'Léelo gratis en Google Play Libros', bookIntro: 'Acerca del libro', aboutLink: 'Acerca del autor',
    courseGo: 'Ver el curso y el contenido', roadmap: 'Ruta de Discipulado Faith Builder', roadmapAll: 'Toda la ruta',
    seriesAll: 'Ver la serie', tocShow: 'Contenido', buy: 'Google Play Libros', vol0Kicker: 'VOL.000 · Acerca del libro',
    byline: `${AUTHOR} · Editorial Faith Builder<br>Apéndice: el contenido de los 79 libros`, browseFirst: 'Recorre primero este sitio',
    tocTitle: 'Contenido', tocHint: 'toca un capítulo para ver sus secciones', appendixN: 'Ap.', appendixT: 'Contenido de los 79 libros',
    stageLabel: (n) => `ETAPA ${n}`,
  },
  booksUi: {
    nav: 'Libros', title: 'Libros Faith Builder', all: 'Todos los libros',
    sub: (T) => `${T.books} libros, curso por curso`,
    lead: (T) => `Aquí están los ${T.books} libros Faith Builder, desde el Curso para Recién Llegados hasta el Curso Avanzado, ordenados por curso. Elige un curso para ver sus series, sus libros y el contenido de cada libro.`,
    note: (x) => `Por qué cada curso está en su lugar se explica en <a href="${x.L}what/roadmap/">la ruta de discipulado</a>.`,
    introBtn: 'Ver los libros Faith Builder', introSub: (T) => `${T.books} libros, de Recién Llegados a Avanzado`,
    where: (x, id, name) => `Mira dónde están estos libros en la ruta → <a href="${x.L}roadmap/${id}/" style="color:var(--gold-l)">${name}</a>`,
    groups: { newcomer: 'Curso para Recién Llegados', basic: 'Curso de Fundamentos', doctrine: 'Intermedio · Doctrina', passages: 'Intermedio · Pasajes clave', inner: 'Intermedio · La vida interior', advanced: 'Avanzado · Formación de Líderes' },
  },
  meta: {
    indexTitle: `${TITLE0} | Pastor JeongHeon Song · Editorial Faith Builder`,
    indexDesc: (T) => `${TITLE0}: ${SUB0}. La ruta de discipulado y el plano de crecimiento detrás de ${T.books} libros Faith Builder. Gratis en Google Play Libros.`,
    vol0Title: `${TITLE0}: ${SUB0} | Editorial Faith Builder`,
    vol0Desc: `VOL.000 ${TITLE0}: ${SUB0}. Una guía para pastores y líderes. Por ${AUTHOR}. Gratis en Google Play Libros. El apéndice incluye el contenido de los 79 libros.`,
  },
  footer: () => `
  <div><b style="color:#fff">Editorial Faith Builder</b> · Presidente: pastor ${AUTHOR}</div>
  <div>Contacto <a href="mailto:faithbuilder.kr@gmail.com">faithbuilder.kr@gmail.com</a></div>
  <div>Todos los libros están disponibles como libros electrónicos en <a href="${PLAY_ALL}" target="_blank" rel="noopener">Google Play Libros</a>. La serie también se publica en coreano, inglés, japonés, chino y árabe.</div>`,

  course: {
    newcomer: { name: 'Curso para Recién Llegados', area: 'Encontrarse con Cristo', short: 'Estar de pie ante el evangelio, encontrarse con Jesús y afirmarse en la iglesia.',
      lead: 'Este curso ayuda a estar de pie ante el evangelio, encontrarse con Jesús y afirmarse en la vida de la iglesia.',
      note: 'Los que son nuevos en la fe estudian los dos libros; los creyentes que vienen de otra iglesia estudian Firmes en el evangelio. Aun después de terminar el curso, la Serie para Recién Llegados y la Serie de Fundamentos son buenos libros para volver a abrir cuando recibas a recién llegados o discipules a otros.' },
    basic: { name: 'Curso de Fundamentos', area: 'Crecer en Cristo ①', short: 'Echar raíces como personas unidas a Cristo.',
      lead: 'Este curso ayuda a los creyentes a echar raíces como personas unidas a Cristo. La Parte 1 enseña la identidad de los que están unidos a Cristo y la vida de caminar con Él y llegar a ser como Él. La Parte 2 enseña la herencia de la fe que la iglesia ha transmitido de generación en generación: el Credo de los Apóstoles, los sacramentos, los Diez Mandamientos y el Padre Nuestro. En otras palabras, al aprender qué creemos, por qué medios de gracia crecemos, cómo vivimos y cómo oramos, se profundizan la unión, el caminar y la semejanza de la Parte 1.',
      partNames: ['Parte 1 · Fundamentos', 'Parte 2 · La herencia de la fe'],
      partIntros: ['Tres libros que dibujan el cuadro completo del crecimiento: unión con Cristo, caminar con Cristo y ser como Cristo. Un líder de estudio bíblico y de uno a tres miembros los estudian juntos, lección por lección.',
        'El Credo de los Apóstoles, los sacramentos, los Diez Mandamientos y el Padre Nuestro no pertenecen a una sola denominación ni a una sola época; son las bases de la fe que la iglesia ha guardado unida de generación en generación. Los reformadores Lutero y Calvino también pusieron estas cuatro cosas en el centro de sus catecismos. Sin embargo, muchos de nosotros las recitamos y practicamos en la adoración sin haber aprendido nunca su significado. Por eso, en la Parte 2 volvemos a aprender la herencia que ya hemos recibido.'] },
    intermediate: { name: 'Curso Intermedio', area: 'Crecer en Cristo ②', short: 'Aprender de manera sistemática el mensaje y la doctrina de toda la Biblia.',
      lead: 'Este curso enseña de manera sistemática el mensaje y la doctrina de toda la Biblia. Las verdades encontradas en el Curso de Fundamentos se entienden aquí más profundamente dentro del hilo de toda la Biblia y del sistema de la doctrina. La Parte 1, Doctrina, construye un marco para leer la Biblia; la Parte 2, Pasajes clave, lee a fondo un pasaje central de la Escritura; y la Parte 3, La vida interior, aplica el evangelio a nuestro corazón.',
      partNames: ['Parte 1 · Doctrina', 'Parte 2 · Pasajes clave', 'Parte 3 · La vida interior'],
      partIntros: ['Siete series y veinticinco libros, desde la doctrina de la Escritura hasta el reino de Dios, estudiados en orden. La Serie del Primer Evangelio viene justo después de la Serie Conocer a Dios: después de aprender quién es Dios, vemos desde el primer evangelio de Génesis 3 qué es el pecado y por qué Jesucristo tuvo que venir.',
        'Con el marco construido en la Parte 1, leemos a fondo un pasaje clave de la Escritura. La última serie de la Parte 1, la Serie del Reino de Dios, termina con la vida que busca el reino de Dios y su justicia. El Sermón del Monte es la enseñanza de Jesús mismo sobre esa vida, y en su centro está «Busquen primeramente el reino de Dios y su justicia» (Mateo 6:33). En otras palabras, el reino que aprendimos como doctrina en la Parte 1 lo aprendemos ahora de nuevo en el sermón de Jesús mismo.',
        'Con las verdades aprendidas en las Partes 1 y 2, miramos dentro de nuestro propio corazón. La Serie Derrota a Goliat termina con Saúl, un hombre que lo tenía todo pero no quiso volverse, y la Serie Enfrenta al Saúl que llevas dentro comienza precisamente con ese Saúl. Debajo del corazón que así queda expuesto están la condenación y las heridas; por eso la Serie Libertad y Sanidad las trata directamente con el evangelio de la justificación y de la unión con Cristo.'] },
    advanced: { name: 'Curso Avanzado', sub: 'Formación de Líderes', area: 'Reproducción: los que edifican a otros', short: 'Ser formados como líderes que edifican a otros.',
      lead: 'Este curso forma líderes que edifican a otros. Primero, la Serie de Romanos 8 deja claro quiénes son los que sirven y con qué poder sirven: se apoyan en su identidad como los que están en Cristo, los que siguen al Espíritu y los hijos de Dios. Luego, la Serie de la Iglesia muestra qué es la comunidad a la que sirven, la Serie de Estudio Bíblico Inductivo les enseña a estudiar la Palabra por sí mismos, y la Serie de Grupos Pequeños les enseña a guiar a las personas.',
      note: 'Las cuatro series del Curso Avanzado se estudian en orden, desde la Serie de Romanos 8 hasta la Serie de Grupos Pequeños.' },
  },

  bp: {
    aria: 'El Plano de Crecimiento Faith Builder', short: 'Plano de Crecimiento',
    note: 'Izquierda: la identidad que se forma en cada etapa · Derecha: la posición recibida por la unión · Toca cualquier recuadro para leer sobre él',
    panelK: 'Capítulo 8 · El Plano de Crecimiento Faith Builder', panelT: 'Personas edificadas por medio del discipulado',
    panelD: 'Si la ruta de discipulado es un mapa del camino por el que la iglesia guía a los creyentes, el plano de crecimiento es un diseño que muestra lo que sucede dentro de los que recorren ese camino y lo que sucede por medio de ellos. Toca los recuadros de la imagen uno por uno.',
    refLabel: 'Escritura · ', booksLabel: 'Libros · ',
    nodes: {
      grace: { k: 'Fundamento', t: 'Gracia', sub: 'Dios nos llama primero y nos guía hasta el final', d: 'El fundamento de todo es la gracia. No fuimos nosotros los que buscamos primero a Dios; Dios nos llamó primero, y Él nos guía hasta el final. Por eso la gracia está en lo más alto del plano. Cada etapa debajo de ella está edificada sobre la gracia.' },
      faith: { k: 'Canal', t: 'Fe', sub: 'Unidos a Cristo por el Espíritu · morada mutua', d: 'La fe es el canal por el cual recibimos esa gracia. La fe no es la causa de la salvación, sino su canal. Y la fe es tanto recibir a Cristo en mí como entrar yo en Cristo. Esto se llama morada mutua. En otras palabras, la esencia de lo que sucede por la fe es ser unidos a Cristo por el Espíritu Santo.', ref: 'Ef 2:8', books: ['003'] },
      union: { k: 'Primero', t: 'Unión con Cristo', sub: 'Justificación · el comienzo de la santificación · señorío de pertenencia', d: 'Así como los pámpanos están unidos a la vid, nosotros estamos en Cristo y Cristo está en nosotros. Porque la muerte y la resurrección de Cristo llegan a ser mi muerte y mi resurrección, somos declarados justos (justificación). Pero la justificación no es el final, sino el comienzo de la santificación. Los que están unidos a Cristo también son trasladados bajo su señorío. Podemos llamarlo señorío de pertenencia.', ref: 'Jn 15:5 · Col 1:13', books: ['003'] },
      walk: { k: 'Segundo', t: 'Caminar con Cristo', sub: 'La raíz de la santificación · señorío de una vida bajo su gobierno', d: 'Como el Espíritu Santo que vive en mí es la unión misma, el caminar con Cristo comienza en el mismo momento de la unión. Caminar con Cristo es una vida en la que Cristo me gobierna cada día por el Espíritu y yo lo reconozco como el Señor de mi vida. Esto puede llamarse señorío de una vida bajo su gobierno, y ese reconocimiento es la raíz de la santificación. Por eso, por medio del tiempo devocional, la comunión y la evangelización, edificamos relaciones cercanas con Dios, con los hermanos y con nuestros prójimos.', books: ['004'] },
      image: { k: 'Tercero', t: 'La imagen de Cristo', sub: 'El fruto de la santificación · vivir como Cristo vivió', d: 'Los que son gobernados por Aquel a quien recibieron como Señor crecen hasta parecerse a Él: conocen a Dios, vencen la tentación, obedecen y sirven. Este es el fruto de la santificación. Sin embargo, nuestra posición ya nos fue dada por la unión, y el fruto crece sobre esa posición a lo largo de la vida. En otras palabras, la unión es cuestión de posición, y la imagen de Cristo es cuestión de madurez.', ref: '2 Co 3:18', books: ['005'] },
      real: { k: 'Misión ①', t: 'Hacer realidad el reino de Dios', sub: 'Con nuestra vida, donde pertenecemos', d: 'Que la voluntad de Dios se haga en la iglesia, el hogar, el trabajo, la escuela y la sociedad a la que pertenezco. Así el mundo ve qué clase de reino es el reino de Dios. El reino se hace realidad principalmente por medio de nuestra vida, y una vida en la que el reino se hace realidad abre la puerta a su expansión.', ref: 'Mt 6:10 · Mt 5:16' },
      expand: { k: 'Misión ②', t: 'Expandir el reino de Dios', sub: 'Con nuestra vida y el evangelio anunciado, hacia el prójimo', d: 'Invitar a los prójimos que todavía están fuera del reino de Dios a entrar en él, para que lleguen a ser nuevos miembros del pueblo de Dios. Si hacer realidad el reino se dirige a los lugares a los que pertenezco, expandirlo se dirige a las personas que todavía están fuera del reino. Y la expansión sucede por medio de nuestra vida y de las palabras del evangelio.', ref: 'Mt 28:19' },
      end: { k: 'Destino', t: 'Hacia la consumación del reino', sub: 'A la medida de la estatura de la plenitud de Cristo', d: 'Todo este viaje se dirige a un solo destino: el día en que lleguemos a la medida de la estatura de la plenitud de Cristo, el día en que el reino de Dios sea consumado. Hasta ese día no somos personas terminadas, sino personas que todavía están siendo edificadas. Y cada vez que volvemos a enfrentar nuestros límites y nuestra pecaminosidad en los lugares de la misión, regresamos al gobierno de Cristo.', ref: 'Ef 4:13' },
      xn: { k: 'Identidad', t: 'Cristiano', sub: 'El que pertenece a Cristo', d: 'Una persona unida a Cristo es cristiana. Como dice el nombre, un cristiano es alguien que pertenece a Cristo. En otras palabras, un cristiano es uno del pueblo de Dios llamado a salir del mundo para pertenecer a Cristo: uno del pueblo del primer rostro de la iglesia.', ref: '1 P 2:9' },
      dis: { k: 'Identidad', t: 'Discípulo de Cristo', sub: 'El que lo sigue, aprende de Él y llega a ser como Él', d: 'Una persona que camina con Cristo y crece hasta parecerse a Él es un discípulo de Cristo. Un discípulo es alguien que sigue a un maestro, aprende de él y al final llega a ser como él. La posición de cristiano se da una vez y para siempre, pero los discípulos y los testigos crecen a lo largo de toda la vida.', ref: 'Mt 28:20' },
      wit: { k: 'Identidad', t: 'Testigo de Cristo', sub: 'El que es enviado', d: 'Una persona que lleva a cabo la misión es un testigo de Cristo: alguien que muestra el reino de Dios con su vida e invita a sus prójimos a entrar en él con su vida y con sus palabras. Y para llegar a ser testigo, primero hay que crecer como discípulo, porque quien no está llegando a ser como Cristo no puede mostrar a Cristo ni anunciarlo.', ref: 'Hch 1:8' },
      nw: { k: 'Posición recibida por la unión', t: 'Una nueva posición', sub: 'Hijo de Dios · templo del Espíritu Santo · miembro del cuerpo de Cristo', d: 'Porque estamos unidos al Hijo de Dios, llegamos a ser hijos de Dios; porque el Espíritu Santo vive en nosotros, llegamos a ser templo del Espíritu Santo; porque estamos unidos al cuerpo de Cristo, llegamos a ser miembros de su cuerpo. Estas tres cosas son rostros distintos de la unión. Esta posición se da una vez y para siempre, y no se tambalea por nuestras circunstancias.', ref: 'Gá 4:6 · 1 Co 6:19 · 1 Co 12:27' },
    },
  },

  parts: [
    { id: 'why', q: 'Por qué', qt: '¿Por qué la iglesia debe hacer discípulos?', head: () => `<div class="parthead" id="why"><div class="wrap">
  <div class="q">Por qué</div>
  <h2>¿Por qué la iglesia debe hacer discípulos?</h2>
  <p>El discipulado no es un programa que la iglesia puede tomar o dejar, sino algo que la iglesia debe hacer para ser iglesia. Este libro encuentra la razón en dos lugares: el corazón de Dios hacia la iglesia y el corazón de Dios hacia cada creyente.</p>
  <span class="ch">Parte 1 · Capítulos 1–6</span>
</div></div>`, leaves: [
      { slug: 'church', ch: 'Cap. 1–4', t: 'Los tres rostros de la iglesia', one: 'Un pueblo llamado, testigos enviados, una comunidad que forma discípulos', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">CAPÍTULOS 1–4 · EL CORAZÓN DE DIOS HACIA LA IGLESIA</div>
  <h3 class="t">Los tres rostros de la iglesia</h3>
  <p class="lead">La razón del discipulado no debe buscarse en los programas de la iglesia, sino en la eclesiología, porque lo que la iglesia es determina lo que la iglesia debe hacer. Y la iglesia tiene tres rostros.</p>
  <div class="grid g3" style="margin-top:24px">
    <div class="card face"><div class="k">EL PRIVILEGIO DE LA IGLESIA · CAP. 1</div><h4>El pueblo de Dios<br>llamado a salir del mundo</h4><p>La iglesia comienza con un llamado. Dios nos llamó a salir del mundo y nos hizo su pueblo.</p></div>
    <div class="card face f2"><div class="k">LA MISIÓN DE LA IGLESIA · CAP. 2–3</div><h4>Testigos de Cristo<br>enviados al mundo</h4><p>Pero Dios envió de nuevo al mundo al pueblo que había llamado. Un testigo anuncia a Cristo con sus palabras y muestra a Cristo con su vida.</p></div>
    <div class="card face f3"><div class="k">LA TAREA DE LA IGLESIA · CAP. 4</div><h4>Una comunidad que forma al pueblo de Dios<br>como discípulos de Cristo</h4><p>Para llegar a ser testigos, las personas deben ser formadas como discípulos y estar bajo el gobierno del Espíritu Santo. Por eso la iglesia forma a los creyentes como discípulos.</p></div>
  </div>
  <div class="bridge">En otras palabras, para que un pueblo llamado llegue a ser un pueblo de testigos enviados, tiene que haber una formación que una las dos cosas. Cuando entendemos bien la eclesiología, el discipulado ya no es una opción para la iglesia; es la esencia de la iglesia.</div>
</div></section>` },
      { slug: 'believer', ch: 'Cap. 5', t: 'El corazón de Dios hacia cada creyente', one: 'No quedarse como niños, sino crecer', html: () => `<section class="blk alt"><div class="wrap">
  <div class="eyebrow">CAPÍTULO 5 · EL CORAZÓN DE DIOS HACIA CADA CREYENTE</div>
  <h3 class="t">No quedarse como niños, sino crecer</h3>
  <p class="lead">Pero el fundamento del discipulado no está solo en la eclesiología. Dios no tiene un corazón solo hacia la iglesia entera, sino también hacia cada creyente que forma la iglesia. Así como un recién nacido debe tomar leche y crecer, nacer de nuevo por la fe no es el final de la vida cristiana, sino su comienzo (1 Pedro 2:2).</p>
  <ol class="steps">
    <li>Los creyentes crecen <b>alimentándose de la Palabra y siendo guiados por el Espíritu.</b></li>
    <li>Los creyentes que crecen así <b>caminan con Cristo y llegan a ser como Cristo.</b></li>
    <li>Los creyentes que llegan a ser como Cristo <b>se convierten en sus discípulos y testigos en el mundo.</b></li>
  </ol>
  <div class="bridge">Pero hoy muchos cristianos han nacido y nunca han crecido. Si los creyentes no crecen, la iglesia no puede mostrar a Cristo al mundo. En otras palabras, el corazón de Dios que quiere que cada creyente crezca y el corazón de Dios que envía a la iglesia al mundo son, al final, un mismo corazón.</div>
</div></section>` },
      { slug: 'training', ch: 'Cap. 6', t: '¿Cómo formaremos?', one: 'Más allá del límite de la predicación: grupos pequeños y libros para leer', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">CAPÍTULO 6 · ¿CÓMO FORMAREMOS?</div>
  <h3 class="t">Del púlpito al grupo pequeño, y del grupo a la vida</h3>
  <p class="lead">La formación no sucede en un programa, sino en toda la vida, y quien nos forma es el Espíritu Santo. Por eso la predicación es importante. Pero con la predicación sola es difícil tratar la vida de cada persona. Para ir más allá de ese límite se necesitan tres cosas.</p>
  <div class="grid g3" style="margin-top:22px">
    <div class="card"><div class="k">POCAS PERSONAS</div><h4>Ser discipulados juntos</h4><p>Solo cuando unas pocas personas se reúnen y comparten juntas la Palabra, esa Palabra echa raíces en la vida de cada una.</p></div>
    <div class="card"><div class="k">LIBROS PARA LEER</div><h4>Leer, y luego conversar</h4><p>Cuando los miembros leen y estudian el libro de antemano, al líder le basta guiar la conversación con las preguntas de diálogo. Así, líderes laicos comunes pueden guiar bien.</p></div>
    <div class="card"><div class="k">EL CALENDARIO DE LA IGLESIA</div><h4>Tiempo para el discipulado</h4><p>Un programa armado solo alrededor del culto público no deja tiempo para el discipulado. Si el discipulado es esencial, el calendario de la iglesia tiene que cambiar para darle lugar.</p></div>
  </div>
  <div class="bridge">Por eso la iglesia necesita <b>un sistema mínimo de discipulado</b> para que la formación suceda en la vida. Entonces, ¿qué debemos enseñar, y en qué orden?</div>
</div></section>` },
    ] },
    { id: 'what', q: 'Qué', qt: '¿Qué debemos enseñar, y en qué orden?', head: () => `<div class="parthead" id="what"><div class="wrap">
  <div class="q">Qué</div>
  <h2>¿Qué debemos enseñar, y en qué orden?</h2>
  <p>Jesús dijo: «Enseñándoles que guarden todas las cosas que os he mandado» (Mateo 28:20). En ese «todas las cosas» hay al menos tres áreas, y esas tres áreas se convierten en el plano de crecimiento y en la ruta de discipulado.</p>
  <span class="ch">Parte 2 · Capítulos 7–14</span>
</div></div>`, leaves: [
      { slug: 'nurture', ch: 'Cap. 7', t: '¿Qué es el discipulado?', one: 'Tres áreas en todo lo que Él mandó: encuentro, crecimiento, reproducción', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">CAPÍTULO 7 · ¿QUÉ ES EL DISCIPULADO?</div>
  <h3 class="t">Tres áreas en todo lo que Él mandó</h3>
  <p class="lead">Lo que Jesús hizo con sus discípulos es el discipulado, y su contenido es todo lo que Jesús mandó. No se detiene en llegar a ser discípulos, sino que se extiende hasta hacer discípulos.</p>
  <div class="areas">
    <div class="area e"><b>Encontrarse con Cristo</b><span>Encuentro</span><small>Curso para Recién Llegados</small></div>
    <div class="area g"><b>Crecer en Cristo</b><span>Crecimiento</span><small>Fundamentos · Intermedio</small></div>
    <div class="area r"><b>Hacer discípulos</b><span>Reproducción</span><small>Curso Avanzado</small></div>
  </div>
</div></section>` },
      { slug: 'blueprint', ch: 'Cap. 8', t: 'El Plano de Crecimiento', one: 'Personas edificadas por el discipulado: una imagen que puedes tocar', html: (x) => `<section class="blk alt" id="blueprint"><div class="wrap">
  <div class="eyebrow">CAPÍTULO 8 · EL PLANO DE CRECIMIENTO FAITH BUILDER</div>
  <h3 class="t">Personas edificadas por medio del discipulado</h3>
  <p class="lead">La meta del discipulado puede resumirse en tres frases: unión con Cristo, caminar con Cristo y la imagen de Cristo. Pero ¿en qué clase de persona se convierte quien crece así, y para qué vive? El plano de crecimiento dibuja la respuesta en una sola imagen, sobre la eclesiología de la Parte 1.</p>
  ${x.blueprint()}
  <div class="bridge">En otras palabras, el plano de crecimiento es la imagen de los tres rostros de la iglesia hechos realidad en un solo creyente. El cristiano es uno del pueblo llamado por Dios, y el discípulo y el testigo son la persona que la iglesia forma y envía. Entonces, ¿por qué camino edifica la iglesia a una persona así? Ese camino es la ruta de discipulado.</div>
</div></section>` },
      { slug: 'roadmap', ch: 'Cap. 9–14', t: 'La Ruta de Discipulado', one: 'Cuatro cursos · 21 series · 79 libros, con el contenido de cada libro', html: (x) => `<section class="blk" id="roadmap"><div class="wrap">
  <div class="eyebrow">CAPÍTULOS 9–14 · LA RUTA DE DISCIPULADO FAITH BUILDER</div>
  <h3 class="t">Tres áreas, cuatro cursos · ${x.TOTAL.series} series · ${x.TOTAL.books} libros</h3>
  <p class="lead">Las tres áreas —encuentro, crecimiento y reproducción— se convierten en los cuatro cursos de la ruta, porque la segunda área, crecer en Cristo, se divide en el Curso de Fundamentos y el Curso Intermedio. El Curso de Fundamentos muestra primero el cuadro completo del crecimiento, y el Curso Intermedio estudia ese cuadro con más profundidad y detalle.</p>
  <div class="grid g2" style="margin-top:24px">${x.courseCards()}</div>
  <p class="small" style="margin-top:16px">Cuanto más avanzas en la ruta, más se mueve el centro de gravedad del conocimiento a la vida, y de uno mismo a los demás. En la página de cada curso, toca «Contenido» en cualquier libro para ver los títulos de sus capítulos. Las ediciones en español, coreano, inglés, japonés, chino y árabe usan los mismos números de VOL.</p>

  <h4 id="where" style="font-size:21px;color:var(--navy);margin-top:40px;scroll-margin-top:80px">¿Dónde estoy ahora?</h4>
  <div class="where">
    <a href="${x.L}roadmap/newcomer/"><b>Soy nuevo en la iglesia</b><span>Curso para Recién Llegados · empieza con De pie ante el evangelio</span></a>
    <a href="${x.L}roadmap/newcomer/#v002"><b>Vengo de otra iglesia</b><span>Curso para Recién Llegados · Firmes en el evangelio</span></a>
    <a href="${x.L}roadmap/basic/"><b>Terminé el Curso para Recién Llegados</b><span>Curso de Fundamentos · empieza con la Serie de Fundamentos</span></a>
    <a href="${x.L}roadmap/intermediate/"><b>Terminé el Curso de Fundamentos</b><span>Curso Intermedio · empieza con la Serie de la Biblia</span></a>
    <a href="${x.L}roadmap/advanced/"><b>Quiero servir como líder</b><span>Curso Avanzado · empieza con la Serie de Romanos 8</span></a>
  </div>
</div></section>` },
    ] },
    { id: 'how', q: 'Cómo', qt: '¿Cómo se aplica la ruta en la iglesia?', head: () => `<div class="parthead" id="how"><div class="wrap">
  <div class="q">Cómo</div>
  <h2>¿Cómo se aplica la ruta en la iglesia?</h2>
  <p>La Parte 3 es una conclusión provisional a la que llegué después de reflexionar largamente sobre cómo unir el sistema de discipulado con el funcionamiento de la iglesia. No insisto en que sea la única respuesta; la ofrezco como una propuesta a mis compañeros pastores y a los pastores jóvenes que recorren el mismo camino.</p>
  <span class="ch">Parte 3 · Capítulos 15–18</span>
</div></div>`, leaves: [
      { slug: 'system', ch: 'Cap. 15', t: 'Un sistema mínimo de discipulado', one: 'Vaciar primero; edificar grupos de discipulado sobre grupos de conversación sobre el sermón', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">CAPÍTULO 15 · UN SISTEMA MÍNIMO DE DISCIPULADO</div>
  <h3 class="t">Hay que vaciar antes de llenar</h3>
  <p class="lead">Muchas iglesias intentan añadir otro programa de discipulado conservando todas sus reuniones, juntas y actividades. Pero solo cuando se quita algo hay lugar para algo nuevo. Sobre esa base, no todas las iglesias necesitan tenerlo todo, pero hay un mínimo que toda iglesia debe tener.</p>
  <div class="grid g2" style="margin-top:22px">
    <div class="card"><div class="k">EL GRUPO PEQUEÑO BÁSICO</div><h4>Grupos de conversación sobre el sermón</h4><p>El sermón dominical del pastor se convierte en una guía de diálogo y se comparte en grupo. Su primer propósito es el cuidado, pero cuando el líder mantiene el enfoque, también aquí sucede el discipulado. Los grupos de discipulado se edifican sobre ellos.</p></div>
    <div class="card"><div class="k">PARA CADA CREYENTE</div><h4>Recién Llegados y Fundamentos</h4><p>Sin el Curso para Recién Llegados, los recién llegados siguen siendo visitas; sin el Curso de Fundamentos, los creyentes viven la vida cristiana sin haber visto nunca el cuadro completo del crecimiento.</p></div>
    <div class="card"><div class="k">PROFUNDIZAR TODA LA VIDA</div><h4>El Curso Intermedio</h4><p>El Curso Intermedio es más una profundidad que una etapa. No es algo que se termina una vez y se deja atrás, sino un curso en el que profundizamos durante toda la vida.</p></div>
    <div class="card"><div class="k">PARA LOS QUE SON LEVANTADOS COMO LÍDERES</div><h4>El Curso Avanzado</h4><p>La iglesia identifica a quienes levantará como líderes, y ellos estudian el Curso Avanzado según el papel que van a asumir. Así el discipulado no queda atado a un solo pastor, sino que se extiende por toda la iglesia.</p></div>
  </div>
  <div class="bridge">Pero ningún sistema, por bueno que sea, funciona solo. En otras palabras, establecer un sistema de discipulado significa, al final, levantar a los líderes laicos que lo sostienen.</div>
</div></section>` },
      { slug: 'leaders', ch: 'Cap. 16–17', t: 'Líderes laicos', one: 'Líderes de ministerio, líderes de estudio bíblico y líderes de grupo pequeño, y sus cursos', html: () => `<section class="blk alt" id="leaders"><div class="wrap">
  <div class="eyebrow">CAPÍTULOS 16–17 · LÍDERES LAICOS</div>
  <h3 class="t">Tres tipos de líderes laicos</h3>
  <div class="grid g3" style="margin-top:18px">
    <div class="card"><div class="k">LÍDER DE MINISTERIO</div><h4>Líder de ministerio</h4><p>Dirige un área o un ministerio de la iglesia, como el equipo de alabanza o la escuela dominical de niños, y ayuda a las personas a servir juntas.</p></div>
    <div class="card"><div class="k">LÍDER DE ESTUDIO BÍBLICO</div><h4>Líder de estudio bíblico</h4><p>Estudia con los miembros los libros del Curso para Recién Llegados y del Curso de Fundamentos y los edifica, uno a uno o con dos o tres personas.</p></div>
    <div class="card"><div class="k">LÍDER DE GRUPO PEQUEÑO</div><h4>Líder de grupo pequeño</h4><p>Guía a un grupo pequeño a compartir la Palabra y a cuidarse unos a otros. El grupo de conversación sobre el sermón es el espacio básico.</p></div>
  </div>
  <div class="flow">
    <div class="row"><div class="who"><b>Líderes de ministerio</b><span></span></div><ol><li>Recién Llegados y Fundamentos</li><li>Serie de Romanos 8 · Serie de la Iglesia</li><li class="x">El lugar de servicio</li></ol></div>
    <div class="row"><div class="who"><b>Líderes de estudio bíblico</b><span></span></div><ol><li>Recién Llegados y Fundamentos</li><li>Serie de Romanos 8 · Serie de la Iglesia</li><li>Estudio inductivo · Serie de Grupos Pequeños</li><li class="x">Formación de líderes de estudio bíblico</li></ol></div>
    <div class="row"><div class="who"><b>Líderes de grupo pequeño</b><span></span></div><ol><li>Recién Llegados y Fundamentos</li><li>Serie de Romanos 8 · Serie de la Iglesia</li><li>Estudio inductivo · Serie de Grupos Pequeños</li><li class="x">Experiencia de grupo · líder en formación</li></ol></div>
  </div>
  <p class="small" style="margin-top:12px">La duración y el orden de estos cursos pueden variar según la situación de cada iglesia. Terminar los cursos es una condición necesaria para ser líder, pero no suficiente. Los líderes no son levantados por terminar cursos, sino por su madurez.</p>
  <div class="grid g2" style="margin-top:26px">
    <div class="card"><div class="k">CAP. 17 · PAPEL Y OFICIO</div><h4>«Líder de ministerio y anciano»</h4><p>Los líderes de ministerio y los oficios de la iglesia tienen criterios distintos. Por eso, quienes dirigen un ministerio se llaman «líderes de ministerio» sin importar su oficio; y cuando tienen un oficio, se nombra primero el papel y después el oficio.</p></div>
    <div class="card"><div class="k">CAP. 17 · ELEGIR ANCIANOS</div><h4>Los que enseñan, cuidan y guían</h4><p>Las tres tareas del anciano corresponden a los papeles de líder de estudio bíblico, líder de grupo pequeño y líder de ministerio. Por eso propongo que quienes serán elegidos ancianos pasen primero por estos tres papeles; pero esa experiencia nunca debe convertirse en una escalera hacia un oficio.</p></div>
  </div>
</div></section>` },
      { slug: 'principles', ch: 'Cap. 18', t: 'Principios para guiar las reuniones de discipulado', one: 'Un libro por semana, del todo a las partes, mantener el enfoque', html: () => `<section class="blk"><div class="wrap">
  <div class="eyebrow">CAPÍTULO 18 · PRINCIPIOS PARA GUIAR LAS REUNIONES DE DISCIPULADO</div>
  <h3 class="t">El libro es una herramienta</h3>
  <p class="lead">Las explicaciones ya están en el libro, y los miembros llegan habiéndolo leído. Por eso, quienes guían las reuniones de discipulado no vuelven a explicar el libro, sino que guían la conversación con las preguntas de diálogo.</p>
  <div class="principles">
    <div><b>Un libro por semana</b><span>Una serie de tres libros se termina junta en tres semanas; una de cinco, en cinco.</span></div>
    <div><b>La preparación mínima</b><span>Lee el libro de antemano y responde todas sus preguntas.</span></div>
    <div><b>Del todo a las partes</b><span>Muestra primero el hilo de todo el libro, y luego entra en cada lección.</span></div>
    <div><b>Mantener el enfoque</b><span>Lleva en la mente el mapa lógico de la lección y mantén la conversación en su rumbo.</span></div>
    <div><b>Aprendemos mejor cuando enseñamos</b><span>Pide a los miembros que expliquen con sus propias palabras lo que aprendieron.</span></div>
    <div><b>Un discipulado sin prisa</b><span>Las personas cambian poco a poco, de manera acumulativa, a lo largo de toda la vida.</span></div>
  </div>
</div></section>` },
      { slug: 'conclusion', ch: 'Conclusión', t: 'Cuando los discipulados discipulan a otros', one: 'La ruta cierra el círculo', html: (x) => `<section class="close"><div class="wrap">
  <div class="eyebrow">CONCLUSIÓN</div>
  <h3>Cuando los que han sido discipulados discipulan a otros</h3>
  <p>La Ruta de Discipulado Faith Builder no es un camino que termina en una sola dirección, sino un camino que cierra el círculo.</p>
  <div class="loop"><span>El pueblo llamado por Dios</span><i>→</i><span>Discípulos de Cristo</span><i>→</i><span>Testigos enviados</span><i>→</i><span>Una persona nueva</span><i>↺</i></div>
  <p>Y esta obra siempre comienza no con un gran sistema, sino con una sola persona.</p>
  <a class="btn red" style="margin-top:18px" href="${PLAY0}" target="_blank" rel="noopener">Lee el libro gratis</a>
  <a class="btn line" href="${x.L}vol000/">Acerca del libro</a>
</div></section>` },
    ] },
    { id: 'about', q: 'Acerca de', qt: 'Pastor JeongHeon Song · Editorial Faith Builder', leaves: [
      { slug: 'author', ch: 'Autor', t: `Pastor ${AUTHOR}`, one: 'Convicciones, ministerio y las tres visiones de Editorial Faith Builder', html: (x) => `<section class="blk" id="about"><div class="wrap">
  <div class="eyebrow">ACERCA DEL AUTOR</div>
  <h3 class="t">Pastor ${AUTHOR}</h3>
  <p class="lead">El pastor ${AUTHOR} es ministro ordenado de la Iglesia Presbiteriana de Corea (HapDong) y presidente de Editorial Faith Builder, un ministerio de literatura cristiana. Considera la misión del resto de su vida escribir «libros de estudio completos para leer», ricos en contenido y bien estructurados, que los creyentes leen y meditan a fondo de antemano para después conversar juntos sobre ellos, y ayudar a las iglesias de Corea y del campo misionero a establecer su propio sistema de discipulado. Ha publicado ${x.TOTAL.books} libros de estudio y su guía, <i>${TITLE0}</i>, como libros electrónicos en coreano, inglés, japonés, chino, árabe, español y persa.</p>
  <div class="grid g2" style="margin-top:26px">
    <div class="card creed">
      <h4 style="margin-top:0">En la doctrina</h4><p>Cree que la teología reformada expresa mejor la verdad de la Biblia, y por eso honra la Confesión de Fe de Westminster y los Catecismos Mayor y Menor como normas doctrinales.</p>
      <h4>En el ministerio pastoral</h4><p>Cree que la iglesia es el pueblo de Dios llamado a salir del mundo y la comunidad de testigos de Cristo enviada al mundo, y por eso pone en el centro del ministerio el discipulado, que forma al pueblo de Dios como discípulos de Cristo y lo envía como testigos al mundo.</p>
      <h4>Como predicador</h4><p>Cree que la Biblia enseña, reprende y corrige a los creyentes para que vivan conforme a la norma de justicia que Dios desea, y por eso predica para desplegar fielmente la voluntad de Dios contenida en la Escritura.</p>
    </div>
    <div class="card">
      <h4>Ministerio</h4>
      <ul class="tl">
        <li>Presidente de Editorial Faith Builder · Profesor en Cheongmokwon (formación continua para pastores) <span class="y">Actualidad</span></li>
        <li>Pastor principal, Iglesia Bukmun de Jeonju <span class="y">2016–2024</span></li>
        <li>Pastor de formación espiritual y discipulado, Iglesia Coreana Grace, Vancouver, Canadá <span class="y">2010–2016</span></li>
        <li>Pastor fundador, Iglesia Taean SaRang <span class="y">2005–2010</span></li>
        <li>Pastor de asesoría, Centro Internacional de Formación de Discípulos, Iglesia SaRang <span class="y">2002–2005</span></li>
        <li>Pastor del ministerio de personas con discapacidad, Iglesia SaRang de Seúl <span class="y">1999–2001</span></li>
      </ul>
      <h4 style="margin-top:22px">Formación</h4>
      <ul class="tl">
        <li>Maestría en Divinidad (M.Div.), Seminario Teológico Chongshin <span class="y">1996</span></li>
        <li>Estudios de posgrado en trabajo social, Universidad Nacional de Seúl <span class="y">1993</span></li>
        <li>Licenciatura en trabajo social, Universidad Nacional de Seúl <span class="y">1991</span></li>
      </ul>
    </div>
  </div>
  <div class="card" id="publisher" style="margin-top:18px;scroll-margin-top:80px">
    <div class="k">EDITORIAL FAITH BUILDER</div><h4>Las tres visiones de Editorial Faith Builder</h4>
    <div class="grid g3" style="margin-top:10px">
      <div><b>Faith Builder (constructor de la fe)</b><p>Ayudar a cada creyente a meditar y estudiar por sí mismo la Palabra de verdad, para que edifique una casa de fe que ninguna moda del mundo pueda sacudir.</p></div>
      <div><b>Pace Builder (marcador del ritmo)</b><p>Acompañar a los pastores y a los líderes laicos con «libros de estudio completos» probados, para que discipulen a los creyentes de manera sistemática y sostenible.</p></div>
      <div><b>Kingdom Builder (constructor del Reino)</b><p>Traducir los libros a los idiomas del mundo para los misioneros transculturales, para que los líderes locales del campo misionero sean discipulados de manera sistemática.</p></div>
    </div>
  </div>
</div></section>` },
      { slug: 'consulting', ch: 'Consultoría', t: 'Consultoría de discipulado', one: 'Acompañamos a iglesias pequeñas y a iglesias del campo misionero para que edifiquen a su propia gente', html: (x) => `<section class="blk" id="consulting"><div class="wrap">
  <div class="eyebrow">CONSULTORÍA DE DISCIPULADO</div>
  <h3 class="t">Para que la iglesia edifique a su propia gente</h3>
  <p class="lead">Muchos pastores y misioneros tienen buenos materiales, pero se detienen ante la pregunta: «¿Cómo lo hacemos realmente en nuestra iglesia?». La consultoría de discipulado responde precisamente a esa pregunta. Miramos juntos la situación de tu iglesia, diseñamos un sistema mínimo de discipulado que tu iglesia pueda sostener de verdad, y te acompañamos hasta que se levanten los primeros líderes que lo llevarán adelante.</p>
  <div class="grid g2" style="margin-top:24px">
    <div class="card"><div class="k">PARA QUIÉN ①</div><h4>Misioneros que plantan iglesias</h4><p>Los misioneros no solo anuncian el evangelio; al final plantan iglesias y las pastorean. Muchos se quedan detenidos en la siguiente pregunta: «Ahora, ¿cómo edificamos a estos nuevos creyentes?». Los libros Faith Builder están disponibles en español, inglés, japonés, chino y árabe, así que puedes entregar a los líderes locales libros en su propio idioma y comenzar.</p></div>
    <div class="card"><div class="k">PARA QUIÉN ②</div><h4>Pastores de iglesias pequeñas y medianas</h4><p>En la mayoría de las iglesias, un solo pastor lleva casi solo la predicación, las visitas y la administración. Lo que a esas iglesias les falta no son materiales, sino tiempo y personas. Por eso ordenamos juntos qué dejar y qué conservar, y buscamos la manera de edificar el discipulado sobre las reuniones que ya existen.</p></div>
  </div>
  <h4 style="font-size:21px;color:var(--navy);margin-top:40px">En qué ayudamos</h4>
  <ol class="steps"><li><b>Diagnóstico</b> — Miramos juntos el tamaño de tu iglesia o campo, las reuniones que ya tienen y las personas disponibles.</li><li><b>Diseño</b> — Dibujamos un sistema mínimo de discipulado a tu medida: qué dejar, cómo edificar el discipulado sobre un grupo de conversación sobre el sermón y en qué parte de la ruta comenzar.</li><li><b>Levantar</b> — Levantamos juntos a los primeros dos o tres líderes de discipulado. En otras palabras, te ayudamos a pasar de un pastor que lo carga todo solo a creyentes que edifican a otros creyentes.</li><li><b>Revisión</b> — Cada cierto tiempo revisamos juntos el avance y decidimos el siguiente paso.</li></ol>
  <h4 style="font-size:21px;color:var(--navy);margin-top:40px">Así podemos ayudarte</h4>
  <p style="margin-top:8px">No se hacen todas a la vez. Escuchamos tu situación y elegimos juntos la forma que mejor encaja.</p>
  <div class="grid g2" style="margin-top:14px"><div class="card"><div class="k">1</div><h4>Discipulado de pastores</h4><p>Discipulamos directamente a pastores por medio del discipulado uno a uno, la formación de discípulos y los libros de Faith Builder, porque los pastores deben ser discipulados primero para poder discipular a su gente.</p></div><div class="card"><div class="k">2</div><h4>Seminarios para pastores</h4><p>Compartimos por qué discipulamos, qué enseñar y en qué orden, y cómo puede comenzar una iglesia, con base en <i>${TITLE0}</i>.</p></div><div class="card"><div class="k">3</div><h4>Encuentros de motivación al discipulado para creyentes</h4><p>Desde la Palabra mostramos por qué los creyentes necesitan ser discipulados y en qué clase de personas llegan a convertirse, para que abran su corazón al discipulado y den el primer paso.</p></div><div class="card"><div class="k">4</div><h4>Consultoría de acompañamiento</h4><p>Caminamos con una iglesia de tres a seis meses, desde el diagnóstico y el diseño hasta la formación de los primeros líderes y la evaluación.</p></div><div class="card"><div class="k">5</div><h4>Consultoría en línea</h4><p>Se realiza en línea para que la distancia no sea un obstáculo; pueden participar iglesias del campo misionero e iglesias lejanas.</p></div></div>
  <div class="card" style="margin-top:26px"><div class="k">COSTO</div><h4>Una consultoría en colaboración</h4><p>La consultoría de discipulado no tiene una tarifa fija; se recibe como ofrenda para el ministerio de Editorial Faith Builder: una ofrenda única o un apoyo regular, en la cantidad que convenga a tu iglesia o campo. Así como el aprendizaje que cuesta algo se lleva hasta el final, una consultoría compartida por medio de la ofrenda se vuelve un camino más comprometido para ambos. Y tu ofrenda vuelve a la escritura y la traducción de libros que edifican a otras iglesias. <a href="${x.L}about/support/">Sobre las ofrendas →</a></p></div>
  <div style="margin-top:30px;text-align:center">
    <p class="lead">Recibimos solicitudes por correo electrónico. Escríbenos brevemente sobre tu iglesia o campo y tus preguntas.</p>
    <a class="btn red" style="margin-top:12px" href="mailto:faithbuilder.kr@gmail.com?subject=${encodeURIComponent('Consultoría de discipulado')}">faithbuilder.kr@gmail.com</a>
    <a class="btn ghost" href="${x.L}what/roadmap/">Ver la ruta</a>
  </div>
</div></section>` },
      { slug: 'sermons', ch: 'Sermones', t: 'Sermones', one: 'Sermones en YouTube (en coreano)', html: () => `<section class="blk alt" id="sermons"><div class="wrap">
  <div class="eyebrow">SERMONES</div>
  <h3 class="t">Sermones</h3>
  <p class="lead">Los sermones del pastor Song se publican en YouTube en coreano. Los subtítulos automáticos y la traducción de YouTube pueden ayudarte a seguirlos.</p>
  <div class="ser">
    <a href="https://www.youtube.com/watch?v=NX4t3tH9iuo" target="_blank" rel="noopener"><small>Mateo 16:16–19</small><b>Interpretar las bienaventuranzas de Mateo</b></a>
    <a href="https://www.youtube.com/watch?v=fviRtssOEtY" target="_blank" rel="noopener"><small>Levítico 11:45</small><b>Aprender la santidad en Levítico</b></a>
    <a href="https://www.youtube.com/watch?v=9CMIhR2zsW8" target="_blank" rel="noopener"><small>Génesis 22:2 · Efesios 6:4 · Mateo 7:11</small><b>Todavía aprendiendo a ser padres</b></a>
  </div>
  <a class="btn navy" style="margin-top:22px" href="https://youtube.com/@pastor.song-f3h" target="_blank" rel="noopener">Más sermones en YouTube</a>
</div></section>` },
      { slug: 'support', ch: 'Apoyo', t: 'Colabora con nosotros', one: 'Orar, leer, compartir y apoyar la traducción', html: (x) => `<section class="blk" id="support"><div class="wrap">
  <div class="eyebrow">APOYO</div>
  <h3 class="t">Colabora con nosotros</h3>
  <p class="lead">Editorial Faith Builder es un ministerio de literatura cristiana. Estamos traduciendo los libros a los idiomas de los campos misioneros para que los líderes locales sean discipulados con la Palabra. Tus ofrendas se usan para la escritura y la investigación, la producción de libros electrónicos, la traducción para los campos misioneros y futuras ediciones impresas.</p>
  <div class="card" style="margin-top:24px;border:2px solid var(--gold)">
    <div class="k">PAYPAL</div>
    <h4 style="font-size:23px;margin-top:6px">Ofrenda en línea con PayPal</h4>
    <p>Puedes ofrendar con una cuenta de PayPal o con tarjeta de crédito o débito. Escribe la cantidad que desees.</p>
    <a class="btn red" style="margin-top:14px" href="https://www.paypal.com/ncp/payment/T4XE4A389NQGY" target="_blank" rel="noopener">Ofrendar con PayPal</a>
    <p class="small" style="margin-top:12px">Editorial Faith Builder es una editorial registrada en Corea, por lo que las ofrendas no son deducibles de impuestos. Para ofrendas mayores o transferencias bancarias, escríbenos.</p>
  </div>
  <div class="card" id="members" style="margin-top:18px;scroll-margin-top:80px"><div class="k">COLABORADORES ANUALES</div><h4>Hazte colaborador anual</h4><p>Damos la bienvenida a colaboradores que acompañan el ministerio año tras año, tanto personas como iglesias. Ofrenda una vez al año por PayPal la cantidad que elijas y luego avísanos tu nombre (o el de tu iglesia) por correo. Te enviaremos noticias de nuevos libros y motivos de oración, y un informe del ministerio una vez al año.</p></div>
  <div class="grid g3" style="margin-top:18px"><div class="card"><div class="k">ORACIÓN</div><h4>Ora por este ministerio</h4><p>Ora para que estos libros ayuden a las iglesias y a los misioneros a edificar a los creyentes como discípulos y testigos de Cristo.</p></div><div class="card"><div class="k">LEER Y COMPARTIR</div><h4>Léelos y pásalos a otros</h4><p>Lee los libros, úsalos en tu grupo pequeño y cuéntaselo a pastores y misioneros que puedan necesitarlos.</p></div><div class="card"><div class="k">CONSULTORÍA</div><h4>Consultoría de discipulado</h4><p>Las iglesias y los misioneros que reciben consultoría apoyan el ministerio con una ofrenda única o regular, según sus posibilidades. <a href="${x.L}about/consulting/">Ver la consultoría →</a></p></div></div>
  <p class="lead" style="margin-top:22px">Contacto: <a href="mailto:faithbuilder.kr@gmail.com"><b>faithbuilder.kr@gmail.com</b></a></p>
</div></section>` },
      { slug: 'contact', ch: 'Contacto', t: 'Encontrar los libros y contacto', one: 'Cómo encontrar los libros; usarlos en tu iglesia', html: () => `<section class="blk alt" id="contact"><div class="wrap">
  <div class="eyebrow">CONTACTO</div>
  <h3 class="t">Encontrar los libros y contacto</h3>
  <div class="grid g2">
    <div class="card"><h4>Cómo encontrar los libros</h4><p>Los libros Faith Builder se publican como libros electrónicos.</p>
      <ol style="margin:10px 0 0;padding-left:22px;font-size:16px"><li>Abre Play Store o Google Play Libros.</li><li>Busca <b>${AUTHOR}</b> junto con el título o el nombre de la serie.</li><li>Las ediciones en español tienen títulos en español, como <i>De pie ante el evangelio</i>.</li></ol>
      <a class="btn navy" style="margin-top:14px" href="${PLAY_ALL}" target="_blank" rel="noopener">Ver en Google Play Libros</a></div>
    <div class="card"><h4>Usar los libros en tu iglesia o misión</h4><p>Si quieres usar los libros en tu iglesia o en el campo misionero, o preguntar sobre traducción y colaboración, escríbenos.</p>
      <p style="margin-top:12px;font-size:18px"><a href="mailto:faithbuilder.kr@gmail.com"><b>faithbuilder.kr@gmail.com</b></a></p></div>
  </div>
</div></section>` },
    ] },
  ],

  vol0Body: (x) => `
<section class="blk"><div class="wrap">
  <div class="eyebrow">ACERCA DE ESTE LIBRO</div>
  <h3 class="t">El mapa, y las razones para recorrer el camino</h3>
  <p class="lead">Editorial Faith Builder ha publicado ${x.TOTAL.books} libros, desde el Curso para Recién Llegados hasta el Curso Avanzado, y al final de cada libro incluye la «Ruta de Discipulado Faith Builder», que muestra a qué curso pertenece cada libro. Pero la ruta es solo un mapa; no puede explicar por qué recorremos ese camino. Para que la iglesia edifique a los creyentes, necesita conocer no solo el mapa, sino también las razones para recorrer el camino. <i>${TITLE0}</i> se escribió precisamente para explicar esas razones.</p>
  <div class="areas">
    <div class="area e"><b>Encontrarse con Cristo</b><small>Curso para Recién Llegados</small></div>
    <div class="area g"><b>Crecer en Cristo</b><small>Fundamentos · Intermedio</small></div>
    <div class="area r"><b>Hacer discípulos</b><small>Curso Avanzado</small></div>
  </div>
  <p class="lead" style="margin-top:20px">El discipulado no es una técnica para cambiar a las personas. Es la iglesia caminando, con la Palabra y con la vida, junto a una persona mientras el Espíritu Santo la forma a la imagen de Cristo.</p>
</div></section>
<section class="blk alt"><div class="wrap">
  <div class="eyebrow">LA ESTRUCTURA DEL LIBRO</div>
  <h3 class="t">Por qué, qué y cómo</h3>
  <div class="grid g3" style="margin-top:14px">
    <a class="card" style="text-decoration:none" href="${x.L}why/"><div class="k">PARTE 1 · CAPÍTULOS 1–6</div><h4>¿Por qué la iglesia debe hacer discípulos?</h4><p>Encuentra la razón en la eclesiología —el pueblo de Dios llamado a salir del mundo y los testigos de Cristo enviados al mundo— y en el corazón de Dios hacia cada creyente.</p></a>
    <a class="card" style="text-decoration:none" href="${x.L}what/"><div class="k">PARTE 2 · CAPÍTULOS 7–14</div><h4>¿Qué debemos enseñar, y en qué orden?</h4><p>Redefine el discipulado, dibuja el plano de crecimiento y explica los cuatro cursos edificados sobre las áreas de encuentro, crecimiento y reproducción.</p></a>
    <a class="card" style="text-decoration:none" href="${x.L}how/"><div class="k">PARTE 3 · CAPÍTULOS 15–18</div><h4>¿Cómo se aplica la ruta?</h4><p>Propone un sistema mínimo de discipulado y una manera de levantar a los líderes de ministerio, líderes de estudio bíblico y líderes de grupo pequeño que lo hacen funcionar.</p></a>
  </div>
</div></section>`,
  vol0Who: (x) => `
<section class="blk"><div class="wrap">
  <div class="eyebrow">PARA QUIÉN ES ESTE LIBRO</div>
  <h3 class="t">Quién debería leerlo</h3>
  <div class="grid g3" style="margin-top:14px">
    <div class="card"><h4>Pastores y misioneros</h4><p>Parte de la eclesiología para mostrar por qué el discipulado es la esencia de la iglesia, y te ayuda a establecer un sistema mínimo de discipulado adecuado al tamaño y la situación de tu iglesia o campo.</p></div>
    <div class="card"><h4>Líderes laicos</h4><p>Explica cómo se preparan los líderes de ministerio, los líderes de estudio bíblico y los líderes de grupo pequeño, y cómo se guían las reuniones de discipulado.</p></div>
    <div class="card"><h4>Creyentes que estudian los libros</h4><p>Cuando sabes dónde estás y qué estudiarás después, el propósito de tu estudio se aclara. El apéndice incluye el contenido de los 79 libros.</p></div>
  </div>
  <div style="margin-top:30px;text-align:center">
    <a class="btn red" href="${PLAY0}" target="_blank" rel="noopener">Léelo gratis en Google Play Libros</a>
    <a class="btn ghost" href="${x.L}what/roadmap/">La ruta de los 79 libros</a>
  </div>
</div></section>`,
};
