/* Tunti site: language chooser (English, Italiano, EspaÃ±ol) on the first visit, remembered afterwards.
   Italian is the text written in index.html; every translated element has data-i18n="key" and T[key] = [English, EspaÃ±ol].
   The release script replaces the version (1.9.59) in this file too. */
(function () {
  var IG = '<a href="https://www.instagram.com/masterbudz_real/" rel="noopener">@masterbudz_real</a> Â· <a href="https://www.instagram.com/thenyxqueen/" rel="noopener">@thenyxqueen</a>';
  var T = {
    "nav.diff": ["Why Tunti", "Por quÃ© Tunti"],
    "nav.uses": ["What it does", "QuÃ© hace"],
    "nav.start": ["Get started", "CÃ³mo empezar"],
    "nav.price": ["Pricing", "Precios"],
    "nav.news": ["What's new", "Novedades"],
    "nav.login": ["Sign in", "Entrar"],
    "nav.profile": ["Profile", "Perfil"],
    "nav.dl": ["Download", "Descargar"],

    "hero.pill": ["For Windows 10/11 and Raspberry Pi 5", "Para Windows 10/11 y Raspberry Pi 5"],
    "hero.l1": ["You ask.", "TÃº lo pides."],
    "hero.l2": ["Tunti does it.", "Tunti lo hace."],
    "hero.lead": ["Tunti is an artificial intelligence that <b>works on your computer for you</b>. It doesn't explain how to do things: it opens the programs, creates, fixes and hands you the finished work.",
                  "Tunti es una inteligencia artificial que <b>trabaja en tu ordenador por ti</b>. No te explica cÃ³mo se hace: abre los programas, crea, ordena y te entrega el trabajo terminado."],
    "hero.cta1": ["Download Tunti free", "Descarga Tunti gratis"],
    "hero.cta2": ["Why it's different", "Por quÃ© es diferente"],
    "hero.n1": ["7 days free", "7 dÃ­as gratis"],
    "hero.n2": ["Then from â‚¬4.99/month", "Luego desde 4,99&nbsp;â‚¬/mes"],
    "hero.n3": ["No API keys", "Sin claves API"],
    "demo.live": ["working", "trabajando"],
    "strip": ["Picks by itself among more than 20 free AI models", "Elige solo entre mÃ¡s de 20 modelos de IA gratuitos"],

    "diff.k": ["Why Tunti", "Por quÃ© Tunti"],
    "diff.t1": ["Other AIs tell you what to do.", "Las otras IA te dicen quÃ© hacer."],
    "diff.t2": ["Tunti does it.", "Tunti lo hace."],
    "diff.them": ["Any AI chat", "Un chat de IA cualquiera"],
    "diff.them.b": ["Talks", "Habla"],
    "diff.us.b": ["Does", "Hace"],
    "diff.a1": ["Writes you the steps to follow", "Te escribe los pasos a seguir"],
    "diff.a2": ["You copy, paste and open the programs", "TÃº copias, pegas y abres los programas"],
    "diff.a3": ["If something goes wrong, you start over", "Si algo sale mal, empiezas tÃº de nuevo"],
    "diff.a4": ["In the next chat it remembers nothing", "En el siguiente chat no recuerda nada"],
    "diff.b1": ["Opens the programs and does the steps itself", "Abre los programas y hace los pasos solo"],
    "diff.b2": ["Uses mouse, keyboard, files and web like you", "Usa ratÃ³n, teclado, archivos y web como tÃº"],
    "diff.b3": ["Checks the result and fixes the mistakes", "Comprueba el resultado y corrige los errores"],
    "diff.b4": ["Remembers you, your tastes and your projects", "Recuerda quiÃ©n eres, tus gustos y tus proyectos"],

    "uses.k": ["What you can ask", "QuÃ© puedes pedirle"],
    "uses.t1": ["One assistant.", "Un solo asistente."],
    "uses.t2": ["A thousand jobs.", "Mil trabajos."],
    "uses.hint": ["Keep scrolling", "Sigue bajando"],
    "u1.tag": ["Sites, apps and games", "Webs, apps y juegos"],
    "u1.t": ["It codes for you, even if you can't.", "Programa por ti, aunque tÃº no sepas."],
    "u1.q": ["â€œBuild a website for my pizzeriaâ€", "Â«Hazme una web para mi pizzerÃ­aÂ»"],
    "u1.a": ["It writes it, tests it in the browser and leaves you the folder ready.", "La escribe, la prueba en el navegador y te deja la carpeta lista."],
    "u2.tag": ["Your PC, tidy", "Tu PC en orden"],
    "u2.t": ["It uses the computer the way you would.", "Usa el ordenador como lo usarÃ­as tÃº."],
    "u2.q": ["â€œTidy up my Downloads folderâ€", "Â«Ordena la carpeta DescargasÂ»"],
    "u2.a": ["It sorts the files by type and tells you what it moved.", "Separa los archivos por tipo y te dice quÃ© ha movido."],
    "u3.tag": ["Images, video and 3D", "ImÃ¡genes, vÃ­deo y 3D"],
    "u3.t": ["It makes what you have in mind.", "Crea lo que tienes en la cabeza."],
    "u3.q": ["â€œMake a 3D model from this photoâ€", "Â«Hazme un modelo 3D de esta fotoÂ»"],
    "u3.a": ["It makes the model, ready to open or to print.", "Crea el modelo, listo para abrir o imprimir."],
    "u4.tag": ["Hears and makes sounds", "Escucha y crea sonidos"],
    "u4.t": ["It hears audio and makes the effects.", "Oye el audio y crea los efectos."],
    "u4.q": ["â€œPut the sounds in my gameâ€", "Â«Ponle los sonidos a mi juegoÂ»"],
    "u4.a": ["It makes jumps, coins and explosions and wires them into the code.", "Crea saltos, monedas y explosiones y los conecta al cÃ³digo."],
    "u5.tag": ["Clients and research", "Clientes e investigaciÃ³n"],
    "u5.t": ["It searches for you, with real data.", "Busca por ti, con datos reales."],
    "u5.q": ["â€œFind florists in GrÃ cia with no websiteâ€", "Â«EncuÃ©ntrame floristerÃ­as en GrÃ cia sin webÂ»"],
    "u5.a": ["It searches public maps and makes you the list.", "Busca en los mapas pÃºblicos y te prepara la lista."],
    "u6.tag": ["AI Office", "Oficina IA"],
    "u6.t": ["A team of agents working together.", "Un equipo de agentes que trabaja junto."],
    "u6.q": ["â€œMake me a social media strategyâ€", "Â«PrepÃ¡rame una estrategia para redesÂ»"],
    "u6.a": ["The agents split the work in a 3D office and hand you the report.", "Los agentes se reparten el trabajo en una oficina 3D y te entregan el informe."],
    "u7.tag": ["From your phone", "Desde el mÃ³vil"],
    "u7.t": ["Your PC answers you from any room.", "Tu PC te responde desde cualquier habitaciÃ³n."],
    "u7.q": ["â€œLook at this photo: what do you see?â€", "Â«Mira esta foto: Â¿quÃ© ves?Â»"],
    "u7.a": ["It really looks at it and answers, by voice or in writing.", "La mira de verdad y te responde, por voz o por escrito."],

    "nav.all": ["Features", "Funciones"],
    "u8.tag": ["Games in Unreal Engine", "Juegos en Unreal Engine"],
    "u8.t": ["It makes real games to give to your friends.", "Crea juegos de verdad para dÃ¡rselos a tus amigos."],
    "u8.q": ["â€œMake me a horror game in a mazeâ€", "Â«Hazme un juego de terror en un laberintoÂ»"],
    "u8.a": ["It builds the maze with the monster, tests it and gives you the finished game.", "Construye el laberinto con el monstruo, lo prueba y te da el juego terminado."],

    "ue.k": ["Games in Unreal Engine", "Juegos en Unreal Engine"],
    "ue.t1": ["Describe the game.", "Describe el juego."],
    "ue.t2": ["Tunti builds it in Unreal.", "Tunti lo construye en Unreal."],
    "ue.sub": ["Tunti uses Unreal Engine on your PC like a developer: it creates the project, downloads free models and materials, builds the levels, writes the logic, tests the game and prepares the finished version to share.", "Tunti usa Unreal Engine en tu PC como un desarrollador: crea el proyecto, descarga modelos y materiales gratuitos, construye los niveles, escribe la lÃ³gica, prueba el juego y te prepara la versiÃ³n terminada para compartir."],
    "ue1.t": ["Project", "Proyecto"],
    "ue1.p": ["First person, third person, VR, top-down or vehicles: Epic's official templates, already playable.", "Primera persona, tercera persona, VR, vista cenital o vehÃ­culos: las plantillas oficiales de Epic, ya jugables."],
    "ue2.t": ["World", "Mundo"],
    "ue2.p": ["It downloads free 3D models, textures and skies, imports and places them, with lights and ground.", "Descarga modelos 3D, texturas y cielos gratuitos, los importa y los coloca, con luces y terreno."],
    "ue3.t": ["Logic", "LÃ³gica"],
    "ue3.p": ["It writes editor scripts and uses the editor's own tools: Blueprints, materials, enemy AI, effects.", "Escribe scripts del editor y usa sus herramientas: Blueprints, materiales, IA de los enemigos, efectos."],
    "ue4.t": ["Test", "Prueba"],
    "ue4.p": ["It starts the game and checks it works, also in multiplayer with up to 4 players.", "Arranca el juego y comprueba que funciona, tambiÃ©n en multijugador hasta 4 jugadores."],
    "ue5.t": ["Finished game", "Juego terminado"],
    "ue5.p": ["It makes the .exe that runs without Unreal and zips it, ready to send.", "Crea el .exe que funciona sin Unreal y lo comprime en un zip listo para enviar."],
    "ue.x1": ["<b>Mazes in one minute.</b> Backrooms, dungeon, hospital or spaceship: things to collect, a monster hunting you through the corridors, the exit and the rules to win or lose.", "<b>Laberintos en un minuto.</b> Backrooms, mazmorra, hospital o nave espacial: objetos que recoger, un monstruo que te busca por los pasillos, la salida y las reglas para ganar o perder."],
    "ue.x2": ["<b>It repairs projects.</b> It reads a project that doesn't work, lists the problems (things tilted, under the ground, no light, no start point) and fixes them, making a copy first.", "<b>Repara los proyectos.</b> Lee un proyecto que no va, enumera los problemas (objetos torcidos, bajo tierra, sin luz, sin punto de inicio) y los arregla, haciendo antes una copia."],
    "ue.x3": ["<b>Animated characters.</b> It finds animated characters and monsters on FAB, Epic's store, and imports them into the project after you download them with your account.", "<b>Personajes animados.</b> Te encuentra personajes y monstruos animados en FAB, la tienda de Epic, y los importa al proyecto despuÃ©s de que los descargues con tu cuenta."],
    "ue.pro": ["Unreal Engine is included in the Pro plan. Unreal must be installed on the PC (it's free).", "Unreal Engine estÃ¡ incluido en el plan Pro. Hace falta tener Unreal instalado en el PC (es gratis)."],

    "all.k": ["Everything it can do", "Todo lo que sabe hacer"],
    "all.t1": ["More than 50 tools.", "MÃ¡s de 50 herramientas."],
    "all.t2": ["One for every job.", "Una para cada trabajo."],
    "all.sub": ["You don't pick them: ask for what you need and Tunti uses the right tools by itself, one after another, until the job is done.", "No tienes que elegirlas: pide lo que necesitas y Tunti usa solo las herramientas adecuadas, una tras otra, hasta terminar el trabajo."],
    "c1.t": ["Uses the PC like you", "Usa el PC como tÃº"],
    "c1.l": ["<li>Looks at the screen and knows where it is</li><li>Real mouse and keyboard, in any program</li><li>Opens apps by name, manages windows</li><li>Reads, writes, searches and edits files and folders</li><li>PowerShell commands, also as administrator</li><li>Draws any figure in Paint</li><li>Leaves you only the steps that are yours (CAPTCHAs, SMS codes)</li>",
             "<li>Mira la pantalla y entiende dÃ³nde estÃ¡</li><li>RatÃ³n y teclado de verdad, en cualquier programa</li><li>Abre las apps por su nombre, gestiona las ventanas</li><li>Lee, escribe, busca y edita archivos y carpetas</li><li>Comandos PowerShell, tambiÃ©n como administrador</li><li>Dibuja cualquier figura en Paint</li><li>Te deja solo los pasos que te tocan (CAPTCHA, cÃ³digos SMS)</li>"],
    "c2.t": ["Codes for you", "Programa por ti"],
    "c2.l": ["<li>Complete, professional websites, with photos and animations</li><li>Ready-to-play web games: snake, pong, tetris, memory, breakout, a zombie shooter</li><li>Apps, programs and scripts from scratch</li><li>A background helper for long jobs</li><li>Tests the pages in a hidden browser and fixes the errors</li><li>Interactive 3D pages to turn and take apart</li>",
             "<li>Webs completas y profesionales, con fotos y animaciones</li><li>Juegos web listos: snake, pong, tetris, memory, breakout, un shooter de zombis</li><li>Apps, programas y scripts desde cero</li><li>Un ayudante en segundo plano para los trabajos largos</li><li>Prueba las pÃ¡ginas en un navegador oculto y corrige los errores</li><li>PÃ¡ginas 3D interactivas para girar y desmontar</li>"],
    "c3.t": ["Games in Unreal Engine", "Juegos en Unreal Engine"],
    "c3.l": ["<li>Real projects: first and third person, VR, top-down, vehicles</li><li>Free models, textures and skies for every scene</li><li>Levels built with editor scripts</li><li>Complete mazes with a monster that hunts you</li><li>Game tests, also in multiplayer</li><li>Finished game as .exe and zip to share</li>",
             "<li>Proyectos de verdad: primera y tercera persona, VR, vista cenital, vehÃ­culos</li><li>Modelos, texturas y cielos gratuitos para cada escena</li><li>Niveles construidos con scripts del editor</li><li>Laberintos completos con un monstruo que te persigue</li><li>Prueba del juego, tambiÃ©n en multijugador</li><li>Juego terminado en .exe y zip para compartir</li>"],
    "c4.t": ["Images, video and 3D", "ImÃ¡genes, vÃ­deo y 3D"],
    "c4.l": ["<li>Original images made with AI</li><li>Freely licensed photos found for you</li><li>Short video clips from a description <span class=\"pro\">Pro</span></li><li>3D model from a photo, ready to print <span class=\"pro\">Pro</span></li><li>STL files for 3D printing from a description</li><li>Images ready for social media</li>",
             "<li>ImÃ¡genes originales creadas con IA</li><li>Fotos con licencia libre encontradas para ti</li><li>Clips de vÃ­deo cortos a partir de una descripciÃ³n <span class=\"pro\">Pro</span></li><li>Modelo 3D a partir de una foto, listo para imprimir <span class=\"pro\">Pro</span></li><li>Archivos STL para impresiÃ³n 3D a partir de una descripciÃ³n</li><li>ImÃ¡genes listas para redes sociales</li>"],
    "c5.t": ["Voice and sound", "Voz y sonido"],
    "c5.l": ["<li>Live: you talk and it answers aloud, with a natural voice</li><li>Dictation and choice of microphone and speakers</li><li>Listens to audio and video files and says what it hears</li><li>Makes sound effects and whole sets for games, sites and videos</li><li>Measures loudness, tempo and key</li><li>Reads a text aloud, even in the voice of a recording <span class=\"pro\">Pro</span></li>",
             "<li>Live: hablas y te responde en voz alta, con una voz natural</li><li>Dictado y elecciÃ³n de micrÃ³fono y altavoces</li><li>Escucha archivos de audio y vÃ­deo y dice quÃ© se oye</li><li>Crea efectos de sonido y sets completos para juegos, webs y vÃ­deos</li><li>Mide volumen, ritmo y tonalidad</li><li>Lee un texto en voz alta, incluso con la voz de una grabaciÃ³n <span class=\"pro\">Pro</span></li>"],
    "c6.t": ["Watches with you", "Mira contigo"],
    "c6.l": ["<li>Watches a video or a live stream with you</li><li>Hears the audio and reads the screen as it plays</li><li>Takes notes while you watch</li><li>At the end it suggests what to learn and applies it</li><li>Finds what was said and at what minute</li>",
             "<li>Mira contigo un vÃ­deo o un directo</li><li>Oye el audio y lee la pantalla mientras avanza</li><li>Toma apuntes mientras mirÃ¡is</li><li>Al final te propone quÃ© aprender y lo aplica</li><li>Encuentra quÃ© se dijo y en quÃ© minuto</li>"],
    "c7.t": ["Web and research", "Web e investigaciÃ³n"],
    "c7.l": ["<li>Searches the web and reads the best pages</li><li>Opens videos on YouTube</li><li>Finds real businesses in a city with phone, website and e-mail</li><li>Tells you who lacks a website or social media, and gives you the CSV file</li><li>It doesn't make things up: addresses and numbers only from real sources</li>",
             "<li>Busca en la web y lee las mejores pÃ¡ginas</li><li>Abre vÃ­deos en YouTube</li><li>Encuentra negocios reales en una ciudad con telÃ©fono, web y correo</li><li>Te dice a quiÃ©n le falta una web o redes, y te da el archivo CSV</li><li>No se inventa nada: direcciones y nÃºmeros solo de fuentes reales</li>"],
    "c8.t": ["AI Office", "Oficina IA"],
    "c8.l": ["<li>A CEO, Vera, leading 16 specialised agents</li><li>4 departments: sales, content, campaigns, web</li><li>A 3D office where you watch the agents work</li><li>Every agent hands in its work as a file</li><li>A checked final report, with no invented data</li>",
             "<li>Una CEO, Vera, que dirige 16 agentes especializados</li><li>4 departamentos: ventas, contenidos, campaÃ±as, web</li><li>Una oficina 3D donde ves trabajar a los agentes</li><li>Cada agente entrega su trabajo en un archivo</li><li>Informe final comprobado, sin datos inventados</li>"],
    "c9.t": ["Your phone", "Tu mÃ³vil"],
    "c9.l": ["<li>Controls iPhone and Android connected by cable</li><li>Reads the screen, opens apps, taps and types</li><li>Sends a chat message in a single step</li><li>Publishes posts and updates the profile on Instagram (Android)</li><li>From the phone you talk to your PC's Tunti: photos, files, voice and Live call</li>",
             "<li>Controla iPhone y Android conectados por cable</li><li>Lee la pantalla, abre apps, toca y escribe</li><li>EnvÃ­a un mensaje de chat en un solo paso</li><li>Publica posts y actualiza el perfil en Instagram (Android)</li><li>Desde el mÃ³vil hablas con el Tunti del PC: fotos, archivos, voz y llamada Live</li>"],
    "c10.t": ["Memory and skills", "Memoria y habilidades"],
    "c10.l": ["<li>Permanent memory: it remembers you and your projects</li><li>Finds anything said in any chat</li><li>Chats with no limit: it summarises the old parts by itself</li><li>Learns the techniques that work and reuses them</li><li>Follows the lessons you teach it, your way</li><li>A library of hundreds of expert guides: coding, testing, security, databases, design, Unreal</li><li>Installs new guides from GitHub</li>",
             "<li>Memoria permanente: recuerda quiÃ©n eres y tus proyectos</li><li>Encuentra cualquier cosa dicha en cualquier chat</li><li>Chats sin lÃ­mite: resume solo las partes antiguas</li><li>Aprende las tÃ©cnicas que funcionan y las reutiliza</li><li>Sigue las lecciones que le enseÃ±as, como tÃº quieres</li><li>Biblioteca de cientos de guÃ­as expertas: programaciÃ³n, tests, seguridad, bases de datos, diseÃ±o, Unreal</li><li>Instala nuevas guÃ­as desde GitHub</li>"],
    "c11.t": ["Vault and accounts", "Caja fuerte y cuentas"],
    "c11.l": ["<li>Encrypted vault for passwords and personal details</li><li>The AI never sees the values: only the keyboard types them</li><li>Strong passwords made for every new account</li><li>Creates new e-mail addresses and reads the confirmation mails</li><li>Works only after your explicit consent</li>",
             "<li>Caja fuerte cifrada para contraseÃ±as y datos personales</li><li>La IA nunca ve los valores: solo los escribe el teclado</li><li>ContraseÃ±as fuertes creadas para cada cuenta nueva</li><li>Crea direcciones de correo nuevas y lee los correos de confirmaciÃ³n</li><li>Funciona solo despuÃ©s de tu consentimiento explÃ­cito</li>"],
    "c12.t": ["The brain", "El cerebro"],
    "c12.l": ["<li>Picks by itself among more than 20 free AI models</li><li>If one is busy it moves to the next in an instant</li><li>No API keys, no credits to buy</li><li>A backup engine that works even without internet</li><li>Connect your own services from the + button if you like</li><li>Answers in your language: Italian, English, Spanish</li>",
             "<li>Elige solo entre mÃ¡s de 20 modelos de IA gratuitos</li><li>Si uno estÃ¡ ocupado pasa al siguiente en un instante</li><li>Sin claves API, sin crÃ©ditos que comprar</li><li>Un motor de reserva que funciona incluso sin internet</li><li>Conecta tus servicios desde el botÃ³n + si quieres</li><li>Responde en tu idioma: italiano, inglÃ©s, espaÃ±ol</li>"],
    "c13.t": ["Tunti at home", "Tunti en casa"],
    "c13.l": ["<li>Tunti Brain: an always-on Raspberry Pi 5 that listens and answers you</li><li>Call it by name: it answers with a natural voice and sees with its camera</li><li>Connects to a Bluetooth speaker by itself</li><li>Your PC prepares the SD card with everything already installed</li><li>Tunti Face: a touch screen on your desk with Tunti's face and the STOP button</li>",
             "<li>Tunti Brain: una Raspberry Pi 5 siempre encendida que te escucha y te responde</li><li>Lo llamas por su nombre: te responde con una voz natural y ve con su cÃ¡mara</li><li>Se conecta solo a un altavoz Bluetooth</li><li>El PC prepara la tarjeta SD con todo ya instalado</li><li>Tunti Face: una pantalla tÃ¡ctil en el escritorio con la cara de Tunti y el botÃ³n STOP</li>"],
    "c14.t": ["Works in an orderly way", "Trabaja con orden"],
    "c14.l": ["<li>Makes a plan and shows you every step live</li><li>Checks the result before telling you it's done</li><li>If something goes wrong it tells you, instead of making things up</li><li>Stop it whenever you like: mouse to the top-left corner</li><li>Updates itself, with signed updates</li>",
             "<li>Prepara un plan y te enseÃ±a cada paso en directo</li><li>Comprueba el resultado antes de decirte que estÃ¡ hecho</li><li>Si algo sale mal te lo dice, en lugar de inventar</li><li>Lo paras cuando quieras: ratÃ³n a la esquina superior izquierda</li><li>Se actualiza solo, con actualizaciones firmadas</li>"],

    "start.k": ["Get started", "CÃ³mo empezar"],
    "start.t1": ["Ready in two minutes.", "Listo en dos minutos."],
    "start.t2": ["Nothing to set up.", "Sin nada que configurar."],
    "s1.t": ["Download", "Descarga"],
    "s1.p": ["Install Tunti on Windows like any other program. It updates itself.", "Instalas Tunti en Windows como cualquier programa. Se actualiza solo."],
    "s2.t": ["Sign in", "Entra"],
    "s2.p": ["Sign in with Google and pick a plan: Tunti activates by itself and the first 7 days are free.", "Entras con Google y eliges un plan: Tunti se activa solo y los primeros 7 dÃ­as son gratis."],
    "s3.t": ["Ask", "Pide"],
    "s3.p": ["Type or speak. Tunti does the work and shows you every step as it goes.", "Escribe o habla. Tunti hace el trabajo y te enseÃ±a cada paso mientras lo hace."],
    "n1": ["free AI models, picked by itself", "modelos de IA gratuitos, elegidos solo"],
    "n2": ["API keys or credits to buy", "claves API o crÃ©ditos que comprar"],
    "n3": ["memory and conversations with no limit", "memoria y conversaciones sin lÃ­mite"],
    "n4": ["steps for a single task", "pasos para una sola tarea"],

    "dev.k": ["Wherever you need it", "Donde lo necesites"],
    "dev.t1": ["On your PC, on your phone,", "En el PC, en el mÃ³vil,"],
    "dev.t2": ["at home.", "en casa."],
    "d1.t": ["Windows PC", "PC Windows"],
    "d1.p": ["The complete agent: it uses the computer, codes, creates and remembers everything.", "El agente completo: usa el ordenador, programa, crea y lo recuerda todo."],
    "d2.t": ["Phone", "MÃ³vil"],
    "d2.p": ["Talk to your PC's Tunti from any room: photos, files and voice.", "Hablas con el Tunti de tu PC desde cualquier habitaciÃ³n: fotos, archivos y voz."],
    "d3.t": ["Raspberry Pi 5", "Raspberry Pi 5"],
    "d3.p": ["An always-on home assistant: call it by name and it answers with a natural voice.", "Un asistente de casa siempre encendido: lo llamas por su nombre y te responde con una voz natural."],

    "tr.k": ["Security", "Seguridad"],
    "tr.t1": ["It works for you.", "Trabaja para ti."],
    "tr.t2": ["You always decide.", "Siempre decides tÃº."],
    "t1.t": ["It asks first", "Te pide permiso"],
    "t1.p": ["It asks before controlling the screen, and you can stop it at any moment.", "Te lo pregunta antes de controlar la pantalla, y puedes pararlo en cualquier momento."],
    "t2.t": ["Signed updates", "Actualizaciones firmadas"],
    "t2.p": ["Every new version is signed and checked before it installs, and it asks you first.", "Cada versiÃ³n nueva estÃ¡ firmada y se comprueba antes de instalarse, y te lo pregunta antes."],
    "t3.t": ["Protected payments", "Pagos protegidos"],
    "t3.p": ["You pay with Paddle or Gumroad: card details never go through us. <a href=\"sicurezza.html\" style=\"color:var(--green)\">â†’</a>", "Pagas con Paddle o Gumroad: los datos de la tarjeta nunca pasan por nosotros. <a href=\"sicurezza.html\" style=\"color:var(--green)\">â†’</a>"],

    "pr.k": ["Pricing", "Precios"],
    "pr.t1": ["7 days free.", "7 dÃ­as gratis."],
    "pr.t2": ["Then you choose.", "Luego eliges tÃº."],
    "pr.sub": ["Sign in with Google, pick the plan and add your card: you pay â‚¬0 for 7 days. Cancel whenever you like in two clicks.", "Entra con Google, elige el plan y aÃ±ade la tarjeta: durante 7 dÃ­as pagas 0&nbsp;â‚¬. Cancela cuando quieras con dos clics."],
    "p1.tag": ["To start", "Para empezar"],
    "p2.tag": ["Recommended", "Recomendado"],
    "p.per": ["/ month", "/ mes"],
    "p1.a": ["Complete Tunti on 1 PC", "Tunti completo en 1 PC"],
    "p1.b": ["All free AI models included", "Todos los modelos de IA gratuitos incluidos"],
    "p1.c": ["Infinite memory and automatic updates", "Memoria infinita y actualizaciones automÃ¡ticas"],
    "p2.a": ["Up to 3 devices (PC and Tunti Brain)", "Hasta 3 dispositivos (PC y Tunti Brain)"],
    "p2.b": ["Phone control, Unreal Engine, video and 3D", "Control del mÃ³vil, Unreal Engine, vÃ­deo y 3D"],
    "p2.c": ["Everything in Base", "Todo lo de Base"],
    "p.free": ["The first 7 days are free", "Los primeros 7 dÃ­as son gratis"],
    "p.cta": ["Start the free trial", "Empieza la prueba gratis"],
    "pr.foot": ["Secure payment by card or PayPal, VAT included. After paying, sign in to Tunti with the same account: it activates by itself, with no code to copy.", "Pago seguro con tarjeta o PayPal, IVA incluido. Tras pagar, inicia sesiÃ³n en Tunti con la misma cuenta: se activa solo, sin cÃ³digos que copiar."],

    "dl.k": ["Download", "Descargar"],
    "dl.t": ["Start now.", "Empieza ahora."],
    "dl.sub": ["Version 1.9.59 Beta. Install it, sign in with your account and pick a plan: the first 7 days are free.", "VersiÃ³n 1.9.59 Beta. InstÃ¡lala, entra con tu cuenta y elige un plan: los primeros 7 dÃ­as son gratis."],
    "dl.pc": ["Tunti for PC", "Tunti para PC"],
    "dl.pcp": ["Tunti-Setup-1.9.59.exe Â· Windows 10/11 Â· 1.24 GB (includes the offline backup engine)", "Tunti-Setup-1.9.59.exe Â· Windows 10/11 Â· 1,69 GB (incluye el motor offline de reserva)"],
    "dl.pcb": ["Download for PC", "Descargar para PC"],
    "dl.pi": ["Tunti for Raspberry Pi 5", "Tunti para Raspberry Pi 5"],
    "dl.pip": ["Tunti-Raspberry-1.9.59.tar.gz Â· Raspberry Pi OS 64-bit Â· the installer downloads the rest", "Tunti-Raspberry-1.9.59.tar.gz Â· Raspberry Pi OS 64 bits Â· la instalaciÃ³n descarga el resto"],
    "dl.pib": ["Download for Raspberry", "Descargar para Raspberry"],
    "dl.n1": ["On the Raspberry: <code>tar -xzf Tunti-Raspberry-1.9.59.tar.gz &amp;&amp; cd tunti-raspberry &amp;&amp; bash install.sh</code>. Without a screen, over ssh: <code>curl -LO https://huggingface.co/datasets/masterbudz01/tunti/resolve/main/Tunti-Raspberry-1.9.59.tar.gz</code>",
              "En la Raspberry: <code>tar -xzf Tunti-Raspberry-1.9.59.tar.gz &amp;&amp; cd tunti-raspberry &amp;&amp; bash install.sh</code>. Sin pantalla, por ssh: <code>curl -LO https://huggingface.co/datasets/masterbudz01/tunti/resolve/main/Tunti-Raspberry-1.9.59.tar.gz</code>"],
    "dl.n2": ["Windows may show a warning because the program is not signed yet: click \"More info\" and then \"Run anyway\". If the download stops, it resumes where it left off.", "Windows puede mostrar un aviso porque el programa aÃºn no estÃ¡ firmado: pulsa \"MÃ¡s informaciÃ³n\" y luego \"Ejecutar de todas formas\". Si la descarga se corta, continÃºa donde se quedÃ³."],

    "faq.k": ["Questions", "Preguntas"],
    "faq.t": ["The answers, in short.", "Las respuestas, en breve."],
    "f1.q": ["How is it different from an AI chat?", "Â¿En quÃ© se diferencia de un chat de IA?"],
    "f1.a": ["A chat writes what you should do. Tunti does it: it opens the programs, uses mouse and keyboard, creates the files and checks the result is right. And it remembers you from one conversation to the next.", "Un chat te escribe quÃ© hacer. Tunti lo hace: abre los programas, usa ratÃ³n y teclado, crea los archivos y comprueba que el resultado sea correcto. Y te recuerda de una conversaciÃ³n a otra."],
    "f2.q": ["Do I need an account or an API key?", "Â¿Hace falta una cuenta o una clave API?"],
    "f2.a": ["You only need your account (Google, or e-mail and password) with an active plan: Tunti activates by itself, with no code to copy. No API keys: Tunti uses free AI models, and if you like you can connect your own services from the + button.", "Solo necesitas tu cuenta (Google, o correo y contraseÃ±a) con un plan activo: Tunti se activa solo, sin cÃ³digos que copiar. Claves API no: Tunti usa modelos de IA gratuitos, y si quieres puedes conectar tus servicios desde el botÃ³n +."],
    "f3.q": ["How does the free trial work?", "Â¿CÃ³mo funciona la prueba gratis?"],
    "f3.a": ["Sign in with Google on the account page, choose Base or Pro and add your card: you pay â‚¬0 for 7 days. Two days before the end you get a reminder. If you cancel before, you pay nothing; otherwise the monthly subscription starts.", "Entra con Google en la pÃ¡gina de cuenta, elige Base o Pro y aÃ±ade la tarjeta: durante 7 dÃ­as pagas 0&nbsp;â‚¬. Dos dÃ­as antes del final recibes un recordatorio. Si cancelas antes, no pagas nada; si no, empieza la suscripciÃ³n mensual."],
    "f4.q": ["Is there a message limit?", "Â¿Hay un lÃ­mite de mensajes?"],
    "f4.a": ["No. Conversations have no limit: Tunti summarises the old parts by itself and keeps the important things in its permanent memory.", "No. Las conversaciones no tienen lÃ­mite: Tunti resume solo las partes antiguas y guarda lo importante en su memoria permanente."],
    "f5.q": ["Does it work without internet?", "Â¿Funciona sin internet?"],
    "f5.a": ["Yes, with a simpler built-in backup engine. When online it uses the online models, much more capable and faster.", "SÃ­, con un motor de reserva interno mÃ¡s sencillo. Con conexiÃ³n usa los modelos en lÃ­nea, mucho mÃ¡s capaces y rÃ¡pidos."],
    "f6.q": ["How does it update?", "Â¿CÃ³mo se actualiza?"],
    "f6.a": ["By itself: when a new version comes out Tunti tells you and asks whether to install it. Every update is signed and checked before it installs.", "Solo: cuando sale una versiÃ³n nueva Tunti te avisa y te pregunta si instalarla. Cada actualizaciÃ³n estÃ¡ firmada y se comprueba antes de instalarse."],

    "fin.t1": ["Your next task", "Tu prÃ³xima tarea"],
    "fin.t2": ["Tunti does it.", "la hace Tunti."],
    "fin.sub": ["7 days free, then from â‚¬4.99 a month. Cancel whenever you like.", "7 dÃ­as gratis, luego desde 4,99&nbsp;â‚¬ al mes. Cancela cuando quieras."],
    "foot": ["Â© 2026 VOLTALUNA Â· Developed in Barcelona Â· Instagram " + IG + ". All rights reserved.", "Â© 2026 VOLTALUNA Â· Desarrollado en Barcelona Â· Instagram " + IG + ". Todos los derechos reservados."],
    "foot.sec": ["Security", "Seguridad"],
    "foot.terms": ["Terms", "TÃ©rminos"],
    "foot.lic": ["Licence", "Licencia"]
  };
  var META = {
    it: "Tunti â€” l'agente AI che lavora sul tuo PC",
    en: "Tunti â€” the AI agent that works on your PC",
    es: "Tunti â€” el agente de IA que trabaja en tu PC"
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





