/* Tunti site: language chooser (English, Italiano, Español) on the first visit, remembered afterwards.
   Italian is the text written in index.html; every translated element has data-i18n="key" and T[key] = [English, Español].
   The release script replaces the version (1.9.61) in this file too. */
(function () {
  var T = {
  "f9.a": ["We do not receive your chats. To answer, however, Tunti sends the request (the text and the files, photos or screenshots it needs) to free online AIs, which may use it for training: do not write passwords or sensitive data. With “Only on this PC” it does not use online AIs. <a href=\"privacy.html\">All the details</a>.", "Nosotros no recibimos tus chats. Pero para responder Tunti envía la petición (el texto y los archivos, fotos o capturas que necesita) a IA en línea gratuitas, que pueden usarla para entrenarse: no escribas contraseñas ni datos delicados. Con «Solo en este PC» no usa las IA en línea. <a href=\"privacy.html\">Todos los detalles</a>."],
  "f9.q": ["Where does what I write go?", "¿Adónde va lo que escribo?"],
  "f8.a": ["Windows 10 or 11, 64-bit, about 8 GB free on the disk and internet. Mac, Linux and Raspberry Pi work but are in Beta: you install them with <a href=\"installa.html\">one command</a>.", "Windows 10 u 11 de 64 bits, unos 8 GB libres en el disco e internet. Mac, Linux y Raspberry Pi funcionan, pero están en Beta: se instalan con <a href=\"installa.html\">un comando</a>."],
  "f8.q": ["What computer do I need?", "¿Qué ordenador hace falta?"],
  "f7.a": ["From the <a href=\"account.html\">account page</a> with “Manage subscription”, or from the link in your receipt. Tunti keeps working until the end of the period you have paid for.", "Desde la <a href=\"account.html\">página de cuenta</a> con «Gestionar suscripción», o desde el enlace del recibo. Tunti sigue funcionando hasta el final del periodo ya pagado."],
  "f7.q": ["How do I cancel?", "¿Cómo se cancela?"],
  "ex4.a": ["A playable level in Unreal Engine, monster included. Pro plan.", "Nivel jugable en Unreal Engine, con el monstruo. Plan Pro."],
  "ex4.q": ["“A horror game in a maze”", "«Un juego de terror en un laberinto»"],
  "ex3.a": ["An STL file ready for the 3D printer.", "Archivo STL listo para la impresora 3D."],
  "ex3.q": ["“A phone stand for my desk”", "«Un soporte de móvil para el escritorio»"],
  "ex2.a": ["A model you can turn around, with 86 parts and an exploded view.", "Un modelo que puedes girar, con 86 piezas y vista explosionada."],
  "ex2.q": ["“A 3D sports car I can take apart”", "«Un coche deportivo en 3D para desmontar»"],
  "ex1.a": ["A complete site for computer and phone, in a folder of your own. Tunti made the photo too.", "Web completa para ordenador y móvil, en una carpeta tuya. La foto también la creó Tunti."],
  "ex1.q": ["“Build me a site to rent out scooters”", "«Hazme una web para alquilar scooters»"],
  "ex.sub": ["Real examples that came out of Tunti's tools.", "Ejemplos reales salidos de las herramientas de Tunti."],
  "ex.t2": ["This is the result.", "Este es el resultado."],
  "ex.t1": ["You write one sentence.", "Tú escribes una frase."],
  "ex.k": ["Made with Tunti", "Hecho con Tunti"],
  "dl.nx2": ["Tunti does not start without a plan. Create your account, choose Base or Pro and add your card: you pay €0 today.", "Sin un plan, Tunti no arranca. Creas la cuenta, eliges Base o Pro y añades la tarjeta: hoy pagas 0&nbsp;€."],
  "dl.nx1": ["While it downloads: start your 7 free days", "Mientras se descarga: activa tus 7 días gratis"],
  "dl.t4": ["Start the trial", "Activar la prueba"],
  "dl.t3": ["Send me the link", "Envíame el enlace"],
  "dl.t2": ["Tunti installs on your computer. Send yourself the link and open it there: meanwhile you can start the trial from here.", "Tunti se instala en el ordenador. Envíate el enlace y ábrelo allí: mientras tanto ya puedes activar la prueba desde aquí."],
  "dl.t1": ["On your phone?", "¿Estás en el móvil?"],
  "nav.try": ["Try it", "Pruébalo"],
  "p.note": ["You pay €0 today. After 7 days the month starts and renews by itself: cancel before then and you spend nothing.", "Hoy pagas 0&nbsp;€. A los 7 días empieza el mes y se renueva solo: si cancelas antes, no gastas nada."],
  "nav.diff": [
    "Why Tunti",
    "Por qué Tunti"
  ],
  "nav.uses": [
    "What it does",
    "Qué hace"
  ],
  "nav.start": [
    "Get started",
    "Cómo empezar"
  ],
  "nav.price": [
    "Pricing",
    "Precios"
  ],
  "nav.install": ["Install", "Instalar"],
  "nav.guide": ["Guide", "Guía"],
    "guide.cta": ["See the step-by-step guides", "Ver las guías paso a paso"],
    "nav.news": [
    "What's new",
    "Novedades"
  ],
  "nav.login": [
    "Sign in",
    "Entrar"
  ],
  "nav.profile": [
    "Profile",
    "Perfil"
  ],
  "nav.dl": [
    "Download",
    "Descargar"
  ],
  "hero.pill": [
    "For Windows, Mac, Linux and Raspberry Pi",
    "Para Windows, Mac, Linux y Raspberry Pi"
  ],
  "hero.l1": [
    "You ask.",
    "Tú lo pides."
  ],
  "hero.l2": [
    "Tunti does it.",
    "Tunti lo hace."
  ],
  "hero.lead": [
    "Tunti is an artificial intelligence that <b>works on your computer for you</b>. It doesn't explain how to do things: it opens the programs, creates, fixes and hands you the finished work.",
    "Tunti es una inteligencia artificial que <b>trabaja en tu ordenador por ti</b>. No te explica cómo se hace: abre los programas, crea, ordena y te entrega el trabajo terminado."
  ],
  "hero.cta1": ["Try it free for 7 days", "Pruébalo gratis 7 días"],
  "hero.cta2": ["See what it makes", "Mira lo que crea"],
  "hero.n1": [
    "7 days free",
    "7 días gratis"
  ],
  "hero.n2": [
    "Then from €4.99/month",
    "Luego desde 4,99&nbsp;€/mes"
  ],
  "hero.n3": ["Cancel whenever you like", "Cancela cuando quieras"],
  "demo.live": [
    "working",
    "trabajando"
  ],
  "strip": ["It picks by itself among several free AI models", "Elige solo entre varios modelos de IA gratuitos"],
  "diff.k": [
    "Why Tunti",
    "Por qué Tunti"
  ],
  "diff.t1": [
    "Other AIs tell you what to do.",
    "Las otras IA te dicen qué hacer."
  ],
  "diff.t2": [
    "Tunti does it.",
    "Tunti lo hace."
  ],
  "diff.them": [
    "Any AI chat",
    "Un chat de IA cualquiera"
  ],
  "diff.them.b": [
    "Talks",
    "Habla"
  ],
  "diff.us.b": [
    "Does",
    "Hace"
  ],
  "diff.a1": [
    "Writes you the steps to follow",
    "Te escribe los pasos a seguir"
  ],
  "diff.a2": [
    "You copy, paste and open the programs",
    "Tú copias, pegas y abres los programas"
  ],
  "diff.a3": [
    "If something goes wrong, you start over",
    "Si algo sale mal, empiezas tú de nuevo"
  ],
  "diff.a4": [
    "In the next chat it remembers nothing",
    "En el siguiente chat no recuerda nada"
  ],
  "diff.b1": [
    "Opens the programs and does the steps itself",
    "Abre los programas y hace los pasos solo"
  ],
  "diff.b2": [
    "Uses mouse, keyboard, files and web like you",
    "Usa ratón, teclado, archivos y web como tú"
  ],
  "diff.b3": [
    "Checks the result and fixes the mistakes",
    "Comprueba el resultado y corrige los errores"
  ],
  "diff.b4": [
    "Remembers you, your tastes and your projects",
    "Recuerda quién eres, tus gustos y tus proyectos"
  ],
  "uses.k": [
    "What you can ask",
    "Qué puedes pedirle"
  ],
  "uses.t1": [
    "One assistant.",
    "Un solo asistente."
  ],
  "uses.t2": [
    "A thousand jobs.",
    "Mil trabajos."
  ],
  "uses.hint": [
    "Keep scrolling",
    "Sigue bajando"
  ],
  "u1.tag": [
    "Sites, apps and games",
    "Webs, apps y juegos"
  ],
  "u1.t": [
    "It codes for you, even if you can't.",
    "Programa por ti, aunque tú no sepas."
  ],
  "u1.q": [
    "“Build a website for my pizzeria”",
    "«Hazme una web para mi pizzería»"
  ],
  "u1.a": [
    "It writes it, tests it in the browser and leaves you the folder ready.",
    "La escribe, la prueba en el navegador y te deja la carpeta lista."
  ],
  "u2.tag": [
    "Your PC, tidy",
    "Tu PC en orden"
  ],
  "u2.t": [
    "It uses the computer the way you would.",
    "Usa el ordenador como lo usarías tú."
  ],
  "u2.q": [
    "“Tidy up my Downloads folder”",
    "«Ordena la carpeta Descargas»"
  ],
  "u2.a": [
    "It sorts the files by type and tells you what it moved.",
    "Separa los archivos por tipo y te dice qué ha movido."
  ],
  "u3.tag": [
    "Images, video and 3D",
    "Imágenes, vídeo y 3D"
  ],
  "u3.t": [
    "It makes what you have in mind.",
    "Crea lo que tienes en la cabeza."
  ],
  "u3.q": [
    "“Make a 3D model from this photo”",
    "«Hazme un modelo 3D de esta foto»"
  ],
  "u3.a": [
    "It makes the model, ready to open or to print.",
    "Crea el modelo, listo para abrir o imprimir."
  ],
  "u4.tag": [
    "Hears and makes sounds",
    "Escucha y crea sonidos"
  ],
  "u4.t": [
    "It hears audio and makes the effects.",
    "Oye el audio y crea los efectos."
  ],
  "u4.q": [
    "“Put the sounds in my game”",
    "«Ponle los sonidos a mi juego»"
  ],
  "u4.a": [
    "It makes jumps, coins and explosions and wires them into the code.",
    "Crea saltos, monedas y explosiones y los conecta al código."
  ],
  "u5.tag": [
    "Clients and research",
    "Clientes e investigación"
  ],
  "u5.t": [
    "It searches for you, with real data.",
    "Busca por ti, con datos reales."
  ],
  "u5.q": [
    "“Find florists in Gràcia with no website”",
    "«Encuéntrame floristerías en Gràcia sin web»"
  ],
  "u5.a": [
    "It searches public maps and makes you the list.",
    "Busca en los mapas públicos y te prepara la lista."
  ],
  "u6.tag": [
    "AI Office",
    "Oficina IA"
  ],
  "u6.t": [
    "A team of agents working together.",
    "Un equipo de agentes que trabaja junto."
  ],
  "u6.q": [
    "“Make me a social media strategy”",
    "«Prepárame una estrategia para redes»"
  ],
  "u6.a": [
    "The agents split the work in a 3D office and hand you the report.",
    "Los agentes se reparten el trabajo en una oficina 3D y te entregan el informe."
  ],
  "u7.tag": [
    "From your phone",
    "Desde el móvil"
  ],
  "u7.t": [
    "Your PC answers you from any room.",
    "Tu PC te responde desde cualquier habitación."
  ],
  "u7.q": [
    "“Look at this photo: what do you see?”",
    "«Mira esta foto: ¿qué ves?»"
  ],
  "u7.a": [
    "It really looks at it and answers, by voice or in writing.",
    "La mira de verdad y te responde, por voz o por escrito."
  ],
  "nav.all": [
    "Features",
    "Funciones"
  ],
  "u8.tag": [
    "Games in Unreal Engine",
    "Juegos en Unreal Engine"
  ],
  "u8.t": [
    "It makes real games to give to your friends.",
    "Crea juegos de verdad para dárselos a tus amigos."
  ],
  "u8.q": [
    "“Make me a horror game in a maze”",
    "«Hazme un juego de terror en un laberinto»"
  ],
  "u8.a": [
    "It builds the maze with the monster and tests it in the Unreal editor.",
    "Construye el laberinto con el monstruo y lo prueba en el editor de Unreal."
  ],
  "ue.k": [
    "Games in Unreal Engine",
    "Juegos en Unreal Engine"
  ],
  "ue.t1": [
    "Describe the game.",
    "Describe el juego."
  ],
  "ue.t2": [
    "Tunti builds it in Unreal.",
    "Tunti lo construye en Unreal."
  ],
  "ue.sub": [
    "Tunti uses Unreal Engine on your PC like a developer: it creates the project, downloads free models and materials, builds the levels, writes the logic and tests the game in the editor.",
    "Tunti usa Unreal Engine en tu PC como un desarrollador: crea el proyecto, descarga modelos y materiales gratuitos, construye los niveles, escribe la lógica y prueba el juego en el editor."
  ],
  "ue1.t": [
    "Project",
    "Proyecto"
  ],
  "ue1.p": [
    "First person, third person, VR, top-down or vehicles: Epic's official templates, already playable.",
    "Primera persona, tercera persona, VR, vista cenital o vehículos: las plantillas oficiales de Epic, ya jugables."
  ],
  "ue2.t": [
    "World",
    "Mundo"
  ],
  "ue2.p": [
    "It downloads free 3D models, textures and skies, imports and places them, with lights and ground.",
    "Descarga modelos 3D, texturas y cielos gratuitos, los importa y los coloca, con luces y terreno."
  ],
  "ue3.t": [
    "Logic",
    "Lógica"
  ],
  "ue3.p": [
    "It writes editor scripts and uses the editor's own tools: Blueprints, materials, enemy AI, effects.",
    "Escribe scripts del editor y usa sus herramientas: Blueprints, materiales, IA de los enemigos, efectos."
  ],
  "ue4.t": [
    "Test",
    "Prueba"
  ],
  "ue4.p": [
    "It starts the game and checks it works, also in multiplayer with up to 4 players.",
    "Arranca el juego y comprueba que funciona, también en multijugador hasta 4 jugadores."
  ],
  "ue5.t": [
    "Version to share",
    "Versión para compartir"
  ],
  "ue5.p": [
    "It can ask Unreal to build the game's .exe. This is an experimental feature: check the result before you share it.",
    "Puede pedir a Unreal que cree el .exe del juego. Es una función experimental: comprueba el resultado antes de compartirlo."
  ],
  "ue.x1": [
    "<b>Mazes in one minute.</b> Backrooms, dungeon, hospital or spaceship: things to collect, a monster hunting you through the corridors, the exit and the rules to win or lose.",
    "<b>Laberintos en un minuto.</b> Backrooms, mazmorra, hospital o nave espacial: objetos que recoger, un monstruo que te busca por los pasillos, la salida y las reglas para ganar o perder."
  ],
  "ue.x2": [
    "<b>It checks projects.</b> It reads a project that doesn't work, lists the problems (things tilted, under the ground, no light, no start point) and tries to fix them, making a copy first.",
    "<b>Revisa los proyectos.</b> Lee un proyecto que no va, enumera los problemas (objetos torcidos, bajo tierra, sin luz, sin punto de inicio) e intenta arreglarlos, haciendo antes una copia."
  ],
  "ue.x3": [
    "<b>Animated characters.</b> It finds animated characters and monsters on FAB, Epic's store, and imports them into the project after you download them with your account.",
    "<b>Personajes animados.</b> Te encuentra personajes y monstruos animados en FAB, la tienda de Epic, y los importa al proyecto después de que los descargues con tu cuenta."
  ],
  "ue.pro": [
    "Unreal Engine is included in the Pro plan. Unreal must be installed on the PC (it's free).",
    "Unreal Engine está incluido en el plan Pro. Hace falta tener Unreal instalado en el PC (es gratis)."
  ],
  "all.k": [
    "Everything it can do",
    "Todo lo que sabe hacer"
  ],
  "all.t1": [
    "More than 50 tools.",
    "Más de 50 herramientas."
  ],
  "all.t2": [
    "One for every job.",
    "Una para cada trabajo."
  ],
  "all.sub": [
    "You don't pick them: ask for what you need and Tunti uses the right tools by itself, one after another, until the job is done.",
    "No tienes que elegirlas: pide lo que necesitas y Tunti usa solo las herramientas adecuadas, una tras otra, hasta terminar el trabajo."
  ],
  "c1.t": [
    "Uses the PC like you",
    "Usa el PC como tú"
  ],
  "c1.l": [
    "<li>Looks at the screen and knows where it is</li><li>Real mouse and keyboard, in any program</li><li>Opens apps by name, manages windows</li><li>Reads, writes, searches and edits files and folders</li><li>PowerShell commands, when the job you asked for needs them</li><li>Draws any figure in Paint</li><li>Leaves you only the steps that are yours (CAPTCHAs, SMS codes)</li>",
    "<li>Mira la pantalla y entiende dónde está</li><li>Ratón y teclado de verdad, en cualquier programa</li><li>Abre las apps por su nombre, gestiona las ventanas</li><li>Lee, escribe, busca y edita archivos y carpetas</li><li>Comandos PowerShell, cuando hacen falta para el trabajo que has pedido</li><li>Dibuja cualquier figura en Paint</li><li>Te deja solo los pasos que te tocan (CAPTCHA, códigos SMS)</li>"
  ],
  "c2.t": [
    "Codes for you",
    "Programa por ti"
  ],
  "c2.l": [
    "<li>Complete, professional websites, with photos and animations</li><li>Ready-to-play web games: snake, pong, tetris, memory, breakout, a zombie shooter</li><li>Apps, programs and scripts from scratch</li><li>A background helper for long jobs</li><li>Tests the pages in a background browser and fixes the errors</li><li>Interactive 3D pages to turn and take apart</li>",
    "<li>Webs completas y profesionales, con fotos y animaciones</li><li>Juegos web listos: snake, pong, tetris, memory, breakout, un shooter de zombis</li><li>Apps, programas y scripts desde cero</li><li>Un ayudante en segundo plano para los trabajos largos</li><li>Prueba las páginas en un navegador en segundo plano y corrige los errores</li><li>Páginas 3D interactivas para girar y desmontar</li>"
  ],
  "c3.t": [
    "Games in Unreal Engine",
    "Juegos en Unreal Engine"
  ],
  "c3.l": [
    "<li>Real projects: first and third person, VR, top-down, vehicles</li><li>Free models, textures and skies for every scene</li><li>Levels built with editor scripts</li><li>Complete mazes with a monster that hunts you</li><li>Game tests, also in multiplayer</li><li>Building the game's .exe (experimental feature)</li>",
    "<li>Proyectos de verdad: primera y tercera persona, VR, vista cenital, vehículos</li><li>Modelos, texturas y cielos gratuitos para cada escena</li><li>Niveles construidos con scripts del editor</li><li>Laberintos completos con un monstruo que te persigue</li><li>Prueba del juego, también en multijugador</li><li>Creación del .exe del juego (función experimental)</li>"
  ],
  "c4.t": [
    "Images, video and 3D",
    "Imágenes, vídeo y 3D"
  ],
  "c4.l": [
    "<li>Original images made with AI, free and online</li><li>Freely licensed photos found for you</li><li>Short video clips from a description <span class=\"pro\">Pro</span></li><li>3D model from a photo, ready to print <span class=\"pro\">Pro</span></li><li>STL files for 3D printing from a description</li><li>Images ready for social media</li>",
    "<li>Imágenes originales creadas con IA, gratis y en línea</li><li>Fotos con licencia libre encontradas para ti</li><li>Clips de vídeo cortos a partir de una descripción <span class=\"pro\">Pro</span></li><li>Modelo 3D a partir de una foto, listo para imprimir <span class=\"pro\">Pro</span></li><li>Archivos STL para impresión 3D a partir de una descripción</li><li>Imágenes listas para redes sociales</li>"
  ],
  "c5.t": [
    "Voice and sound",
    "Voz y sonido"
  ],
  "c5.l": [
    "<li>Live: you talk and it answers aloud, with a natural voice</li><li>Dictation and choice of microphone and speakers</li><li>Listens to audio and video files and says what it hears</li><li>Makes sound effects and whole sets for games, sites and videos</li><li>Measures loudness, tempo and key</li><li>Reads a text aloud, even in the voice of a recording <span class=\"pro\">Pro</span></li>",
    "<li>Live: hablas y te responde en voz alta, con una voz natural</li><li>Dictado y elección de micrófono y altavoces</li><li>Escucha archivos de audio y vídeo y dice qué se oye</li><li>Crea efectos de sonido y sets completos para juegos, webs y vídeos</li><li>Mide volumen, ritmo y tonalidad</li><li>Lee un texto en voz alta, incluso con la voz de una grabación <span class=\"pro\">Pro</span></li>"
  ],
  "c6.t": [
    "Watches with you",
    "Mira contigo"
  ],
  "c6.l": [
    "<li>Watches a video or a live stream with you</li><li>Hears the audio and reads the screen as it plays</li><li>Takes notes while you watch</li><li>At the end it suggests what to learn and applies it</li><li>Finds what was said and at what minute</li>",
    "<li>Mira contigo un vídeo o un directo</li><li>Oye el audio y lee la pantalla mientras avanza</li><li>Toma apuntes mientras miráis</li><li>Al final te propone qué aprender y lo aplica</li><li>Encuentra qué se dijo y en qué minuto</li>"
  ],
  "c7.t": [
    "Web and research",
    "Web e investigación"
  ],
  "c7.l": [
    "<li>Searches the web and reads the best pages</li><li>Opens videos on YouTube</li><li>Finds real businesses in a city with phone, website and e-mail</li><li>Tells you who lacks a website or social media, and gives you the CSV file</li><li>It doesn't make things up: addresses and numbers only from real sources</li>",
    "<li>Busca en la web y lee las mejores páginas</li><li>Abre vídeos en YouTube</li><li>Encuentra negocios reales en una ciudad con teléfono, web y correo</li><li>Te dice a quién le falta una web o redes, y te da el archivo CSV</li><li>No se inventa nada: direcciones y números solo de fuentes reales</li>"
  ],
  "c8.t": [
    "AI Office",
    "Oficina IA"
  ],
  "c8.l": [
    "<li>A CEO, Vera, leading 16 specialised agents</li><li>4 departments: sales, content, campaigns, web</li><li>A 3D office where you watch the agents work</li><li>Every agent hands in its work as a file</li><li>A checked final report, with no invented data</li>",
    "<li>Una CEO, Vera, que dirige 16 agentes especializados</li><li>4 departamentos: ventas, contenidos, campañas, web</li><li>Una oficina 3D donde ves trabajar a los agentes</li><li>Cada agente entrega su trabajo en un archivo</li><li>Informe final comprobado, sin datos inventados</li>"
  ],
  "c9.t": [
    "Your phone",
    "Tu móvil"
  ],
  "c9.l": [
    "<li>Controls iPhone and Android connected by cable</li><li>Reads the screen, opens apps, taps and types</li><li>Sends a chat message in a single step</li><li>Publishes posts and updates the profile on Instagram (Android)</li><li>From the phone you talk to your PC's Tunti: photos, files, voice and Live call</li>",
    "<li>Controla iPhone y Android conectados por cable</li><li>Lee la pantalla, abre apps, toca y escribe</li><li>Envía un mensaje de chat en un solo paso</li><li>Publica posts y actualiza el perfil en Instagram (Android)</li><li>Desde el móvil hablas con el Tunti del PC: fotos, archivos, voz y llamada Live</li>"
  ],
  "c10.t": [
    "Memory and skills",
    "Memoria y habilidades"
  ],
  "c10.l": [
    "<li>Permanent memory: it remembers you and your projects</li><li>Finds anything said in any chat</li><li>Long chats: it summarises the old parts by itself</li><li>Learns the techniques that work and reuses them</li><li>Follows the lessons you teach it, your way</li><li>A library of hundreds of expert guides: coding, testing, security, databases, design, Unreal</li><li>Installs new guides from GitHub</li>",
    "<li>Memoria permanente: recuerda quién eres y tus proyectos</li><li>Encuentra cualquier cosa dicha en cualquier chat</li><li>Chats largos: resume solo las partes antiguas</li><li>Aprende las técnicas que funcionan y las reutiliza</li><li>Sigue las lecciones que le enseñas, como tú quieres</li><li>Biblioteca de cientos de guías expertas: programación, tests, seguridad, bases de datos, diseño, Unreal</li><li>Instala nuevas guías desde GitHub</li>"
  ],
  "c11.t": [
    "Vault and accounts",
    "Caja fuerte y cuentas"
  ],
  "c11.l": [
    "<li>Encrypted vault for passwords and personal details</li><li>The AI never sees the values: only the keyboard types them</li><li>Strong passwords made for every new account</li><li>Helps you open an account of your own: CAPTCHAs and codes are up to you</li><li>Works only after your explicit consent</li>",
    "<li>Caja fuerte cifrada para contraseñas y datos personales</li><li>La IA nunca ve los valores: solo los escribe el teclado</li><li>Contraseñas fuertes creadas para cada cuenta nueva</li><li>Te ayuda a abrir una cuenta tuya: los CAPTCHA y los códigos los haces tú</li><li>Funciona solo después de tu consentimiento explícito</li>"
  ],
  "c12.t": [
    "The brain",
    "El cerebro"
  ],
  "c12.l": [
    "<li>Picks by itself among several free AI models</li><li>If one is busy it moves to the next in an instant</li><li>No API keys, no credits to buy</li><li>A backup engine that works even without internet</li><li>Connect your own services from the + button if you like</li><li>Answers in your language: Italian, English, Spanish</li>",
    "<li>Elige solo entre varios modelos de IA gratuitos</li><li>Si uno está ocupado pasa al siguiente en un instante</li><li>Sin claves API, sin créditos que comprar</li><li>Un motor de reserva que funciona incluso sin internet</li><li>Conecta tus servicios desde el botón + si quieres</li><li>Responde en tu idioma: italiano, inglés, español</li>"
  ],
  "c13.t": [
    "Tunti at home",
    "Tunti en casa"
  ],
  "c13.l": [
    "<li>Tunti Brain: an always-on Raspberry Pi 5 that listens and answers you</li><li>Call it by name: it answers with a natural voice and sees with its camera</li><li>Connects to a Bluetooth speaker by itself</li><li>Your PC prepares the SD card with everything already installed</li><li>Tunti Face: a touch screen on your desk with Tunti's face and the STOP button</li>",
    "<li>Tunti Brain: una Raspberry Pi 5 siempre encendida que te escucha y te responde</li><li>Lo llamas por su nombre: te responde con una voz natural y ve con su cámara</li><li>Se conecta solo a un altavoz Bluetooth</li><li>El PC prepara la tarjeta SD con todo ya instalado</li><li>Tunti Face: una pantalla táctil en el escritorio con la cara de Tunti y el botón STOP</li>"
  ],
  "c14.t": [
    "Works in an orderly way",
    "Trabaja con orden"
  ],
  "c14.l": [
    "<li>Makes a plan and shows you every step live</li><li>Checks the result before telling you it's done</li><li>If something goes wrong it tells you, instead of making things up</li><li>Stop it whenever you like: mouse to the top-left corner</li><li>Updates itself, with signed updates</li>",
    "<li>Prepara un plan y te enseña cada paso en directo</li><li>Comprueba el resultado antes de decirte que está hecho</li><li>Si algo sale mal te lo dice, en lugar de inventar</li><li>Lo paras cuando quieras: ratón a la esquina superior izquierda</li><li>Se actualiza solo, con actualizaciones firmadas</li>"
  ],
  "start.k": [
    "Get started",
    "Cómo empezar"
  ],
  "start.t1": ["Three steps and it runs.", "Tres pasos y funciona."],
  "start.t2": [
    "Nothing to set up.",
    "Sin nada que configurar."
  ],
  "s1.t": [
    "Download",
    "Descarga"
  ],
  "s1.p": ["You install Tunti on your computer like any other program. The file is big, 1.74 GB: a few minutes on a normal connection.", "Instalas Tunti en tu ordenador como cualquier programa. El archivo es grande, 1,74 GB: unos minutos con una conexión normal."],
  "s2.t": ["Start the trial", "Activa la prueba"],
  "s2.p": ["Sign in with Google or your e-mail, pick a plan and add your card. You pay €0 today, and for 7 days you can cancel without spending anything.", "Entras con Google o con tu correo, eliges un plan y añades la tarjeta. Hoy pagas 0&nbsp;€, y durante 7 días puedes cancelar sin gastar nada."],
  "s3.t": [
    "Ask",
    "Pide"
  ],
  "s3.p": ["Open Tunti, sign in with the same account and type or speak. It does the work and shows you every step.", "Abre Tunti, entra con la misma cuenta y escribe o habla. Hace el trabajo y te enseña cada paso."],
  "n1": [
    "free AI models, picked by itself",
    "modelos de IA gratuitos, elegidos solo"
  ],
  "n2": [
    "API keys or credits to buy",
    "claves API o créditos que comprar"
  ],
  "n3": ["days to try it for €0", "días para probarlo a 0&nbsp;€"],
  "n4": [
    "steps for a single task",
    "pasos para una sola tarea"
  ],
  "dev.k": [
    "Wherever you need it",
    "Donde lo necesites"
  ],
  "dev.t1": [
    "On your PC, on your phone,",
    "En el PC, en el móvil,"
  ],
  "dev.t2": [
    "at home.",
    "en casa."
  ],
  "d1.t": ["Computer", "Ordenador"],
  "d1.p": ["The full agent on Windows 10 and 11: it uses the computer, codes, creates and remembers. Mac and Linux are in Beta.", "El agente completo en Windows 10 y 11: usa el ordenador, programa, crea y recuerda. Mac y Linux están en Beta."],
  "d2.t": [
    "Phone",
    "Móvil"
  ],
  "d2.p": [
    "Talk to your PC's Tunti from any room: photos, files and voice.",
    "Hablas con el Tunti de tu PC desde cualquier habitación: fotos, archivos y voz."
  ],
  "d3.t": [
    "Raspberry Pi 5",
    "Raspberry Pi 5"
  ],
  "d3.p": [
    "An always-on home assistant: call it by name and it answers with a natural voice.",
    "Un asistente de casa siempre encendido: lo llamas por su nombre y te responde con una voz natural."
  ],
  "tr.k": [
    "Security",
    "Seguridad"
  ],
  "tr.t1": [
    "It works for you.",
    "Trabaja para ti."
  ],
  "tr.t2": [
    "You always decide.",
    "Siempre decides tú."
  ],
  "t1.t": [
    "It asks first",
    "Te pide permiso"
  ],
  "t1.p": [
    "It asks before controlling the screen, and you can stop it at any moment.",
    "Te lo pregunta antes de controlar la pantalla, y puedes pararlo en cualquier momento."
  ],
  "t2.t": [
    "Signed updates",
    "Actualizaciones firmadas"
  ],
  "t2.p": ["It updates by itself. We sign every new version, and it is checked before it installs.", "Se actualiza solo. Firmamos cada versión nueva y se comprueba antes de instalarse."],
  "t3.t": [
    "Protected payments",
    "Pagos protegidos"
  ],
  "t3.p": ["You pay by card on Gumroad: card details never go through us. <a href=\"sicurezza.html\" style=\"color:var(--green)\">→</a>", "Pagas con tarjeta en Gumroad: los datos de la tarjeta nunca pasan por nosotros. <a href=\"sicurezza.html\" style=\"color:var(--green)\">→</a>"],
  "pr.k": [
    "Pricing",
    "Precios"
  ],
  "pr.t1": [
    "7 days free.",
    "7 días gratis."
  ],
  "pr.t2": [
    "Then you choose.",
    "Luego eliges tú."
  ],
  "pr.sub": ["Pick the plan, sign in with Google or your e-mail and add your card: you pay €0 for 7 days. Cancel whenever you like in two clicks.", "Elige el plan, entra con Google o con tu correo y añade la tarjeta: durante 7 días pagas 0&nbsp;€. Cancela cuando quieras con dos clics."],
  "p1.tag": [
    "To start",
    "Para empezar"
  ],
  "p2.tag": [
    "Recommended",
    "Recomendado"
  ],
  "p.per": [
    "/ month",
    "/ mes"
  ],
  "p1.a": [
    "Complete Tunti on 1 PC",
    "Tunti completo en 1 PC"
  ],
  "p1.b": [
    "All free AI models included",
    "Todos los modelos de IA gratuitos incluidos"
  ],
  "p1.c": ["Permanent memory and automatic updates", "Memoria permanente y actualizaciones automáticas"],
  "p2.a": [
    "Up to 3 devices (PC and Tunti Brain)",
    "Hasta 3 dispositivos (PC y Tunti Brain)"
  ],
  "p2.b": [
    "Phone control, Unreal Engine, video and 3D",
    "Control del móvil, Unreal Engine, vídeo y 3D"
  ],
  "p2.c": [
    "Everything in Base",
    "Todo lo de Base"
  ],
  "p.free": [
    "The first 7 days are free",
    "Los primeros 7 días son gratis"
  ],
  "p.cta": [
    "Start the free trial",
    "Empieza la prueba gratis"
  ],
  "pr.foot": ["Secure payment by card, VAT included. Then sign in to Tunti with the same account: it activates by itself, with no code to copy.", "Pago seguro con tarjeta, IVA incluido. Luego inicia sesión en Tunti con la misma cuenta: se activa solo, sin códigos que copiar."],
  "dl.k": [
    "Download",
    "Descargar"
  ],
  "dl.t": [
    "Start now.",
    "Empieza ahora."
  ],
  "dl.sub": ["Tunti 2.4.0 for Windows. Download it, and while you wait start your 7 free days.", "Tunti 2.4.0 para Windows. Descárgalo y, mientras esperas, activa tus 7 días gratis."],
  "dl.pc": [
    "Tunti for PC",
    "Tunti para PC"
  ],
  "dl.pcp": [
    "Tunti-Setup-2.4.0.exe · Windows 10/11 · 1.74 GB (includes the offline backup engine)",
    "Tunti-Setup-2.4.0.exe · Windows 10/11 · 1,74 GB (incluye el motor offline de reserva)"
  ],
  "dl.winLimit": ["Tunti also creates images, free and online, one at a time: sometimes you have to wait, usually up to 45 seconds between one image and the next. A small pollinations.ai mark may appear.","Tunti también crea imágenes, gratis y en línea, de una en una: a veces hay que esperar, normalmente hasta 45 segundos entre una imagen y otra. Puede aparecer una pequeña marca de pollinations.ai."],
  "dl.pcb": [
    "Download for PC",
    "Descargar para PC"
  ],
  "dl.any": ["Mac, Linux, Raspberry Pi and more", "Mac, Linux, Raspberry Pi y más"],
  "dl.anyp": ["One terminal command: on the page you find the command, what it does step by step and the full script to read first. Beta.", "Un solo comando de terminal: en la página tienes el comando, qué hace paso a paso y el script completo para leerlo antes. Beta."],
  "dl.anyb": ["How to install", "Cómo se instala"],
  "dl.n2": ["Windows may show a warning because the program does not have a recognised digital signature yet. Before you open it, check that the SHA-256 fingerprint of the file matches the one written above: <a href=\"sicurezza.html\">here is how</a>. If it is different, delete the file and write to us. If it matches, it is the file we published: choose \"More info\" and then \"Run anyway\". Do not turn off your antivirus. If the download stops, it resumes where it left off.", "Windows puede mostrar un aviso porque el programa aún no tiene una firma digital reconocida. Antes de abrirlo, comprueba que la huella SHA-256 del archivo sea igual a la que está escrita arriba: <a href=\"sicurezza.html\">así se hace</a>. Si es distinta, borra el archivo y escríbenos. Si es igual, es el archivo publicado por nosotros: elige «Más información» y luego «Ejecutar de todas formas». No apagues el antivirus. Si la descarga se corta, continúa donde se quedó."],
  "dl.pre": ["<b>Before you install</b><ul><li>It is published by VOLTALUNA. The file is on Hugging Face, in our space \"masterbudz01\". Read the <a href=\"licenza.txt\">licence</a> and the <a href=\"termini.html\">terms</a>.</li><li>When you ask, Tunti opens programs, reads and changes files and runs commands. Mouse and keyboard control stays off until you turn it on.</li><li>It starts by itself with Windows, with its icon next to the clock: if you don't want that, you switch it off in Settings → General. If the PC can handle it, it downloads an AI model of about 2.2 GB in the background: you stop it or remove it in Settings → Local models.</li><li>To answer, it sends the messages, files and screenshots it needs to free online AI services, and those services may use them for training. <a href=\"privacy.html\">Privacy</a></li><li>You can remove it at any time from Windows Settings → Apps. <a href=\"installa.html#disinstalla\">How to uninstall</a></li></ul>", "<b>Antes de instalar</b><ul><li>Lo publica VOLTALUNA. El archivo está en Hugging Face, en nuestro espacio «masterbudz01». Lee la <a href=\"licenza.txt\">licencia</a> y los <a href=\"termini.html\">términos</a>.</li><li>Cuando se lo pides, Tunti abre programas, lee y modifica archivos y ejecuta comandos. El control del ratón y el teclado sigue apagado hasta que lo enciendas tú.</li><li>Se abre solo al iniciar Windows, con el icono junto al reloj: si no lo quieres, lo apagas en Ajustes → General. Si el PC puede con ello, descarga en segundo plano un modelo de IA de unos 2,2 GB: lo paras o lo quitas en Ajustes → Modelos locales.</li><li>Para responder envía a servicios de IA en línea gratuitos los mensajes, archivos y capturas que hacen falta, y esos servicios pueden usarlos para entrenarse. <a href=\"privacy.html\">Privacidad</a></li><li>Lo quitas cuando quieras desde Configuración de Windows → Aplicaciones. <a href=\"installa.html#disinstalla\">Cómo se desinstala</a></li></ul>"],
  "faq.k": [
    "Questions",
    "Preguntas"
  ],
  "faq.t": [
    "The answers, in short.",
    "Las respuestas, en breve."
  ],
  "f1.q": [
    "How is it different from an AI chat?",
    "¿En qué se diferencia de un chat de IA?"
  ],
  "f1.a": [
    "A chat writes what you should do. Tunti does it: it opens the programs, uses mouse and keyboard, creates the files and checks the result is right. And it remembers you from one conversation to the next.",
    "Un chat te escribe qué hacer. Tunti lo hace: abre los programas, usa ratón y teclado, crea los archivos y comprueba que el resultado sea correcto. Y te recuerda de una conversación a otra."
  ],
  "f2.q": [
    "Do I need an account or an API key?",
    "¿Hace falta una cuenta o una clave API?"
  ],
  "f2.a": [
    "You only need your account (Google, or e-mail and password) with an active plan: Tunti activates by itself, with no code to copy. No API keys: Tunti uses free AI models, and if you like you can connect your own services from the + button.",
    "Solo necesitas tu cuenta (Google, o correo y contraseña) con un plan activo: Tunti se activa solo, sin códigos que copiar. Claves API no: Tunti usa modelos de IA gratuitos, y si quieres puedes conectar tus servicios desde el botón +."
  ],
  "f3.q": [
    "How does the free trial work?",
    "¿Cómo funciona la prueba gratis?"
  ],
  "f3.a": ["Choose Base or Pro, sign in with Google or your e-mail and add your card: you pay €0 for 7 days. Two days before the end you get a reminder. If you cancel before, you pay nothing; otherwise the monthly subscription starts.", "Elige Base o Pro, entra con Google o con tu correo y añade la tarjeta: durante 7 días pagas 0&nbsp;€. Dos días antes del final recibes un recordatorio. Si cancelas antes, no pagas nada; si no, empieza la suscripción mensual."],
  "f4.q": [
    "Is there a message limit?",
    "¿Hay un límite de mensajes?"
  ],
  "f4.a": ["We do not cap your messages. The free AIs Tunti uses do have limits of their own: at busy times Tunti moves to another AI and the answer can take longer. In long chats it summarises the old parts by itself and keeps the important things in its memory.", "Nosotros no ponemos un tope a los mensajes. Las IA gratuitas que usa Tunti sí tienen sus propios límites: en momentos de mucha carga Tunti pasa a otra IA y la respuesta puede tardar. En los chats largos resume solo las partes antiguas y guarda lo importante en su memoria."],
  "f5.q": [
    "Does it work without internet?",
    "¿Funciona sin internet?"
  ],
  "f5.a": [
    "Yes, with a simpler built-in backup engine. When online it uses the online models, much more capable and faster.",
    "Sí, con un motor de reserva interno más sencillo. Con conexión usa los modelos en línea, mucho más capaces y rápidos."
  ],
  "f6.q": [
    "How does it update?",
    "¿Cómo se actualiza?"
  ],
  "f6.a": ["By itself. When a new version comes out Tunti downloads it, checks the signature and installs it.", "Solo. Cuando sale una versión nueva Tunti la descarga, comprueba la firma y la instala."],
  "fin.t1": [
    "Your next task",
    "Tu próxima tarea"
  ],
  "fin.t2": [
    "Tunti does it.",
    "la hace Tunti."
  ],
  "fin.sub": [
    "7 days free, then from €4.99 a month. Cancel whenever you like.",
    "7 días gratis, luego desde 4,99&nbsp;€ al mes. Cancela cuando quieras."
  ],
  "foot": ["© 2027 VOLTALUNA · Developed in Barcelona · <a href=\"https://www.instagram.com/tuntiintelligence/\" rel=\"noopener\">Instagram</a> · <a href=\"https://www.tiktok.com/@tuntiintelligence\" rel=\"noopener\">TikTok</a> · <a href=\"mailto:tuntiintelligence@gmail.com\">tuntiintelligence@gmail.com</a>. All rights reserved.", "© 2027 VOLTALUNA · Desarrollado en Barcelona · <a href=\"https://www.instagram.com/tuntiintelligence/\" rel=\"noopener\">Instagram</a> · <a href=\"https://www.tiktok.com/@tuntiintelligence\" rel=\"noopener\">TikTok</a> · <a href=\"mailto:tuntiintelligence@gmail.com\">tuntiintelligence@gmail.com</a>. Todos los derechos reservados."],
  "foot.sec": [
    "Security",
    "Seguridad"
  ],
  "foot.recesso": [
    "Withdraw from contract here",
    "Desistir del contrato aquí"
  ],
  "foot.terms": [
    "Terms",
    "Términos"
  ],
  "foot.lic": [
    "Licence",
    "Licencia"
  ]
};
  var META = {
    it: "Tunti — l'agente AI che lavora sul tuo PC",
    en: "Tunti — the AI agent that works on your PC",
    es: "Tunti — el agente de IA que trabaja en tu PC"
  };
  var DESC = {
    it: document.querySelector('meta[name="description"]').content,
    en: "Tunti is an AI that works on your computer for you: it opens programs, builds websites, documents, images and sounds, tidies your files and hands you the finished work. 7 days free.",
    es: "Tunti es una inteligencia artificial que trabaja en tu ordenador por ti: abre programas, crea webs, documentos, imágenes y sonidos, ordena tus archivos y te entrega el trabajo terminado. 7 días gratis."
  };
  var store = {
    get: function () { try { return localStorage.getItem("tunti-lang"); } catch (e) { return null; } },
    set: function (v) { try { localStorage.setItem("tunti-lang", v); } catch (e) {} }
  };

  function apply(lang) {
    var i = lang === "en" ? 0 : lang === "es" ? 1 : -1;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (el.dataset.it == null) el.dataset.it = el.innerHTML;
      var t = T[el.dataset.i18n];
      el.innerHTML = i < 0 || !t ? el.dataset.it : t[i];
    });
    document.documentElement.lang = lang;
    document.title = META[lang] || META.it;
    document.querySelector('meta[name="description"]').content = DESC[lang] || DESC.it;
    document.querySelectorAll("[data-only]").forEach(function (el) { el.hidden = el.dataset.only !== lang; }); // e.g. the video that speaks Italian
    document.querySelectorAll('a[href="ai.html"], a[href^="ai.html?"]').forEach(function (a) { a.setAttribute("href", "ai.html?lang=" + lang); });
    var lb = document.getElementById("langBtn");
    if (lb) lb.querySelector("b").textContent = lang.toUpperCase();
    window.TUNTI_LANG = lang;
    document.dispatchEvent(new CustomEvent("tunti-lang", { detail: lang }));
  }

  function chooser(first) {
    var ov = document.getElementById("langPick");
    ov.classList.add("open");
    ov.setAttribute("aria-hidden", "false");
    ov.dataset.first = first ? "1" : "";
    setTimeout(function () { var b = ov.querySelector("button[data-lang]"); if (b) b.focus(); }, 60);
  }
  function close() {
    var ov = document.getElementById("langPick");
    ov.classList.remove("open");
    ov.setAttribute("aria-hidden", "true");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var ov = document.getElementById("langPick");
    ov.querySelectorAll("button[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () { var l = b.dataset.lang; store.set(l); apply(l); close(); });
    });
    ov.addEventListener("keydown", function (e) { if (e.key === "Escape" && !ov.dataset.first) close(); });
    ov.addEventListener("click", function (e) { if (e.target === ov && !ov.dataset.first) close(); });
    document.getElementById("langBtn").addEventListener("click", function () { chooser(false); });
    var q = (location.search.match(/[?&]lang=(it|en|es)/) || [])[1];
    var saved = q || store.get();
    if (saved) { if (q) store.set(q); apply(saved); }
    else {
      // The browser already says which language: use it and keep the first screen clear. Ask only when it is none of ours.
      var guess = (navigator.language || "it").slice(0, 2);
      if (guess === "it" || guess === "en" || guess === "es") apply(guess);
      else { apply("en"); chooser(true); }
    }
  });
})();





