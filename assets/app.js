(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,FINE=matchMedia('(pointer:fine)').matches;
let motion=!RM;

/* ---------- языки ---------- */
const LANGS=['ru','de','uk','en'];let LANG='';
try{LANG=new URLSearchParams(location.search).get('lang')||localStorage.getItem('ka-lang')||''}catch(_){}
if(!LANGS.includes(LANG)){const n=(navigator.language||'').slice(0,2).toLowerCase();LANG=n==='de'?'de':n==='uk'?'uk':n==='ru'?'ru':n==='en'?'en':'ru'}
document.documentElement.lang=LANG;
const I18N={
ru:{rot:['сайты','3D-модели','ботов','ИИ-агентов'],band:['Сайты','3D-модели','Telegram-боты','ИИ-агенты','Автоматизация','Дизайн'],cur:['Открыть','Крутить','Мешать'],back:'← На главную',allWorks:'← Все работы',all:'Все',sample:'Пример',sampleCase:'Пример кейса',task:'Задача',sol:'Решение',res:'Результат',stack:'Что входило в работу',sampleNote:'Это пример. Скоро здесь появятся настоящие скриншоты, ссылки и результаты.',next:'Следующий кейс',errName:'Укажите, как вас зовут.',errContact:'Оставьте контакт, чтобы я могла ответить.',greet:'Здравствуйте, Катерина!',me:'Меня зовут',svc:'Услуга',contact:'Контакт',subj:'Заявка с сайта',copied:'Скопировано',copyManual:'Выделите вручную',prod:['Флакон','Наушники','Колонка','Кружка']},
de:{title:'Kateryna Astra — Websites, 3D, Bots und KI-Agenten',pre:'Tinte wird verrührt',nav:['Leistungen','Arbeiten','Ablauf','Sandbox','Kontakt'],motion:'Bewegung',menu:'Menü',close:'Schließen',heroL1:['Eine','Person'],heroL2:['für','Ihre'],rot:['Websites','3D-Modelle','Bots','KI-Agenten'],aria:'Eine Person für Ihre Websites, 3D-Modelle, Bots und KI-Agenten',hf1:'Websites, 3D, Bots und KI-Agenten<br>aus einer Hand statt fünf Dienstleister',hf2:'Bewegen Sie die Maus, um die Tinte zu verrühren. Klicken Sie für einen neuen Tropfen.',hf3:'Projekt besprechen ↗',desc:'Websites, 3D-Produktmodelle, Telegram-Bots und KI-Agenten aus einer Hand. Kateryna Astra – Design und Entwicklung für kleine Unternehmen. Erste Beratung kostenlos.',ip:'Ich verbinde Design, Code und 3D zu einem Ganzen. Eine Website, die verkauft, ein Produktmodell, das man drehen möchte, und ein KI-Bot, der Ihren Kunden antwortet, während Sie sich um Ihr Geschäft kümmern.',dir:'Leistungen',drag:'Ziehen Sie das Modell, um es zu drehen',seeWorks:'Arbeiten ansehen ↗',grid:'Gitter',band:['Websites','3D-Modelle','Telegram-Bots','KI-Agenten','Automatisierung','Design'],procLbl:'Ablauf',procH:'So arbeite ich',procP:'Acht Schritte von der ersten Nachricht bis zum Support. Bei jedem Schritt steht, was ich mache, was ich von Ihnen brauche und was Sie bekommen. Klicken Sie auf einen Schritt, um ihn zu öffnen.',playLbl:'Sandbox',playH:'Probieren Sie es aus',botTag:'Demo eines Telegram-Bots',botTap:'Tippen Sie auf die Buttons',botOn:'Bot, online',botCan:'Was so ein Bot kann',feat:['Nimmt rund um die Uhr Termine und Anfragen an','Nimmt Zahlungen an und schickt die Quittung selbst','Beantwortet häufige Fragen und gibt schwierige an Sie weiter','Sammelt Anfragen in einer Tabelle oder im CRM'],featNote:'Links sehen Sie eine Live-Demo: Gehen Sie das Szenario mit den Buttons durch. Ihr Bot spricht Ihre Sprache und kennt Ihre Leistungen.',botTalk:'Über Ihren Bot sprechen ↗',aboutLbl:'Über mich',aboutH:['Hallo,','ich bin Kateryna'],aboutP:['Ich betreue Ihr Projekt allein, von der ersten Nachricht bis zum Launch. Sie müssen kein Team aus Designer, Entwickler, 3D-Artist und Bot-Spezialist zusammenstellen und dafür sorgen, dass sich alle verstehen.','Mir ist wichtig, dass das Ergebnis nicht nur schön ist, sondern Ihrem Geschäft hilft: Anfragen bringt, Zeit spart und Ihre Kunden begeistert. Deshalb beginne ich mit Fragen, nicht mit Entwürfen.'],faqH:'Häufige Fragen',reqLbl:'Anfrage',reqH:'Erzählen Sie von Ihrer Aufgabe',reqP:'Ich antworte innerhalb eines Tages. Die erste Beratung ist kostenlos, danach kennen Sie den Zeitrahmen und die ungefähren Kosten.',labels:['Ihr Name','Wie erreiche ich Sie','Was soll gemacht werden','Zum Projekt'],phContact:'WhatsApp, Telegram oder E-Mail',phMsg:'Was für ein Unternehmen, was Sie sich wünschen, ob es eine Frist gibt und Beispiele, die Ihnen gefallen',opts:['Website komplett','3D-Modell eines Produkts','Telegram-Bot','KI-Agent','Automatisierung','Mehrere Leistungen','Weiß ich noch nicht, ich brauche Beratung'],send:'Anfrage senden',doneCap:'Anfrage ist fertig',doneNote:'Wählen Sie, wohin Sie sie senden möchten: Chat oder E-Mail öffnen sich bereits mit dem Text.',copy:'Kopieren',toTg:'Telegram öffnen',toWa:'Per WhatsApp senden',toMail:'Per E-Mail senden',footH:['Lassen Sie','uns reden'],statB:'Frei für neue Projekte',statS:'Ich antworte innerhalb eines Tages. Die erste Beratung ist kostenlos',start:'Womit fangen wir an?',tps:['Website','3D-Modell','Telegram-Bot','KI-Agent','Weiß noch nicht'],mail:'E-Mail',write:'Schreiben ↗',inkHint:'Klicken Sie in die Tinte für einen neuen Tropfen',up:'Nach oben ↑',back:'← Zur Startseite',allWorks:'← Alle Arbeiten',all:'Alle',portf:'Portfolio',worksH:'Arbeiten',worksNote:'Das erste Projekt ist eine echte, live geschaltete Website. Die übrigen sind Beispiele, wie ein Projekt bei mir aussehen kann.',sample:'Beispiel',sampleCase:'Beispielprojekt',task:'Aufgabe',sol:'Lösung',res:'Ergebnis',stack:'Was dazugehörte',sampleNote:'Das ist ein Beispiel. Hier erscheinen bald echte Screenshots, Links und Ergebnisse.',next:'Nächstes Projekt',cur:['Öffnen','Drehen','Rühren'],errName:'Bitte geben Sie Ihren Namen an.',errContact:'Hinterlassen Sie einen Kontakt, damit ich antworten kann.',greet:'Hallo Kateryna!',me:'Ich heiße',svc:'Leistung',contact:'Kontakt',subj:'Anfrage über die Website',copied:'Kopiert',copyManual:'Bitte manuell markieren',prod:['Flakon','Kopfhörer','Lautsprecher','Tasse']},
uk:{title:'Kateryna Astra — сайти, 3D, боти та ШІ-агенти',pre:'Розмішую чорнило',nav:['Послуги','Роботи','Процес','Пісочниця','Контакти'],motion:'Рух',menu:'Меню',close:'Закрити',heroL1:['Одна','людина,'],heroL2:['яка','створює'],rot:['сайти','3D-моделі','ботів','ШІ-агентів'],aria:'Одна людина, яка створює сайти, 3D-моделі, ботів і ШІ-агентів',hf1:'Сайти, 3D, боти та ШІ-агенти<br>під ключ, без п’яти підрядників',hf2:'Ведіть мишею, щоб розмішати чорнило. Клікніть, щоб капнути ще.',hf3:'Обговорити проєкт ↗',desc:'Сайти, 3D-моделі товарів, Telegram-боти та ШІ-агенти під ключ від однієї людини. Kateryna Astra — дизайн і розробка для малого бізнесу. Перша консультація безкоштовна.',ip:'Я поєдную дизайн, код і 3D в одну річ. Сайт, який продає, модель товару, яку хочеться покрутити, і бот із ШІ, який відповідає вашим клієнтам, поки ви зайняті справою.',dir:'Напрями',drag:'Тягніть модель, щоб повернути',seeWorks:'Дивитися роботи ↗',grid:'Сітка',band:['Сайти','3D-моделі','Telegram-боти','ШІ-агенти','Автоматизація','Дизайн'],procLbl:'Процес',procH:'Як я працюю',procP:'Вісім кроків від першого повідомлення до підтримки. У кожному розписано, що роблю я, що потрібно від вас і що ви отримуєте. Натисніть на крок, щоб розкрити його.',playLbl:'Пісочниця',playH:'Спробуйте самі',botTag:'Демо Telegram-бота',botTap:'Натискайте кнопки',botOn:'бот, онлайн',botCan:'Що вміє такий бот',feat:['Записує на послуги й приймає заявки цілодобово','Приймає оплату й сам надсилає чек','Відповідає на часті питання, а складні передає вам','Складає заявки в таблицю або CRM'],featNote:'Ліворуч живе демо: пройдіть сценарій кнопками. Ваш бот говоритиме вашою мовою і знатиме ваші послуги.',botTalk:'Обговорити свого бота ↗',aboutLbl:'Про мене',aboutH:['Привіт,','я Катерина'],aboutP:['Я веду проєкт сама, від першого повідомлення до запуску. Вам не потрібно збирати команду з дизайнера, розробника, 3D-художника й спеціаліста з ботів і стежити, щоб вони розуміли одне одного.','Мені важливо, щоб річ була не лише гарною, а й працювала на бізнес: приводила заявки, економила час і тішила ваших клієнтів. Тому я починаю з питань, а не з макетів.'],faqH:'Часті питання',reqLbl:'Заявка',reqH:'Розкажіть про задачу',reqP:'Відповідаю протягом дня. Перша консультація безкоштовна, і після неї ви вже розумітимете терміни й порядок ціни.',labels:['Як вас звати','Як з вами зв’язатися','Що потрібно зробити','Про проєкт'],phContact:'WhatsApp, Telegram або пошта',phMsg:'Що за бізнес, що хочете отримати, чи є терміни й приклади, які подобаються',opts:['Сайт під ключ','3D-модель товару','Telegram-бот','ШІ-агент','Автоматизація','Кілька послуг одразу','Поки не знаю, потрібна консультація'],send:'Надіслати заявку',doneCap:'Заявка готова',doneNote:'Оберіть, куди надіслати: чат або лист відкриється вже з текстом заявки.',copy:'Скопіювати',toTg:'Відкрити Telegram',toWa:'Надіслати у WhatsApp',toMail:'Надіслати на пошту',footH:['Давайте','обговоримо'],statB:'Вільна для нових проєктів',statS:'Відповідаю протягом дня. Перша консультація безкоштовна',start:'З чого почнемо?',tps:['Потрібен сайт','3D-модель','Telegram-бот','ШІ-агент','Поки не знаю'],mail:'Пошта',write:'Написати ↗',inkHint:'Клікніть по чорнилу, щоб капнути ще',up:'Нагору ↑',back:'← На головну',allWorks:'← Усі роботи',all:'Усі',portf:'Портфоліо',worksH:'Роботи',worksNote:'Перший проєкт — справжній сайт, який уже працює. Решта — приклади того, як може виглядати робота зі мною.',sample:'Приклад',sampleCase:'Приклад кейсу',task:'Задача',sol:'Рішення',res:'Результат',stack:'Що входило в роботу',sampleNote:'Це приклад. Незабаром тут з’являться справжні скриншоти, посилання й результати.',next:'Наступний кейс',cur:['Відкрити','Крутити','Мішати'],errName:'Вкажіть, як вас звати.',errContact:'Залиште контакт, щоб я могла відповісти.',greet:'Вітаю, Катерино!',me:'Мене звати',svc:'Послуга',contact:'Контакт',subj:'Заявка з сайту',copied:'Скопійовано',copyManual:'Виділіть вручну',prod:['Флакон','Навушники','Колонка','Кружка']}};
Object.assign(I18N.ru,{"stMe": "Делаю я", "stYou": "Нужно от вас", "stRes": "Результат", "tex": {"site": "ВАШ САЙТ", "nav": "КАТАЛОГ    О НАС    КОНТАКТЫ", "brand": "КОМПАНИЯ", "cta": "ОСТАВИТЬ ЗАЯВКУ", "bot": "Бот студии"}, "color": "Цвет", "err3d": "3D не загрузилось, обновите страницу", "errGl": "Браузер не поддерживает 3D", "navAria": "Разделы", "langAria": "Язык", "model3d": "Интерактивная 3D-модель", "filterAria": "Фильтр работ"});
Object.assign(I18N.de,{"stMe": "Das mache ich", "stYou": "Das brauche ich von Ihnen", "stRes": "Ergebnis", "tex": {"site": "IHRE WEBSITE", "nav": "KATALOG    ÜBER UNS    KONTAKT", "brand": "FIRMA", "cta": "ANFRAGE SENDEN", "bot": "Studio-Bot"}, "color": "Farbe", "err3d": "3D konnte nicht geladen werden, bitte Seite neu laden", "errGl": "Ihr Browser unterstützt kein 3D", "navAria": "Bereiche", "langAria": "Sprache", "model3d": "Interaktives 3D-Modell", "filterAria": "Arbeiten filtern"});
Object.assign(I18N.uk,{"stMe": "Роблю я", "stYou": "Потрібно від вас", "stRes": "Результат", "tex": {"site": "ВАШ САЙТ", "nav": "КАТАЛОГ    ПРО НАС    КОНТАКТИ", "brand": "КОМПАНІЯ", "cta": "ЗАЛИШИТИ ЗАЯВКУ", "bot": "Бот студії"}, "color": "Колір", "err3d": "3D не завантажилось, оновіть сторінку", "errGl": "Браузер не підтримує 3D", "navAria": "Розділи", "langAria": "Мова", "model3d": "Інтерактивна 3D-модель", "filterAria": "Фільтр робіт"});
I18N.en={"title": "Kateryna Astra — websites, 3D, bots and AI agents", "pre": "Stirring the ink", "nav": ["Services", "Works", "Process", "Sandbox", "Contact"], "motion": "Motion", "menu": "Menu", "close": "Close", "heroL1": ["One", "person"], "heroL2": ["who", "creates"], "rot": ["websites", "3D models", "bots", "AI agents"], "aria": "One person who creates websites, 3D models, bots and AI agents", "hf1": "Websites, 3D, bots and AI agents<br>turnkey, instead of five contractors", "hf2": "Move the mouse to stir the ink. Click to add a drop.", "hf3": "Discuss a project ↗", "desc": "Websites, 3D product models, Telegram bots and AI agents, all from one person. Kateryna Astra — design and development for small businesses. First consultation is free.", "ip": "I bring design, code and 3D together into one thing. A website that sells, a product model people want to spin, and an AI bot that answers your clients while you focus on your business.", "dir": "Services", "drag": "Drag the model to rotate it", "seeWorks": "See works ↗", "grid": "Wireframe", "band": ["Websites", "3D models", "Telegram bots", "AI agents", "Automation", "Design"], "procLbl": "Process", "procH": "How I work", "procP": "Eight steps from the first message to ongoing support. Each step shows what I do, what I need from you and what you get. Tap a step to open it.", "playLbl": "Sandbox", "playH": "Try it yourself", "botTag": "Telegram bot demo", "botTap": "Tap the buttons", "botOn": "bot, online", "botCan": "What a bot like this can do", "feat": ["Takes bookings and requests around the clock", "Accepts payments and sends the receipt itself", "Answers common questions and passes tricky ones to you", "Collects requests in a spreadsheet or CRM"], "featNote": "On the left is a live demo: walk through the scenario with the buttons. Your bot will speak your language and know your services.", "botTalk": "Discuss your bot ↗", "aboutLbl": "About me", "aboutH": ["Hi,", "I'm Kateryna"], "aboutP": ["I run your project myself, from the first message to launch. You don’t need to assemble a team of a designer, a developer, a 3D artist and a bot specialist and make sure they understand each other.", "It matters to me that the result is not only beautiful but works for your business: brings requests, saves time and delights your clients. That’s why I start with questions, not mockups."], "faqH": "FAQ", "reqLbl": "Request", "reqH": "Tell me about your task", "reqP": "I reply within a day. The first consultation is free, and after it you will know the timeline and the price range.", "labels": ["Your name", "How can I reach you", "What needs to be done", "About the project"], "phContact": "WhatsApp, Telegram or email", "phMsg": "What your business is, what you want to get, any deadlines and examples you like", "opts": ["Turnkey website", "3D product model", "Telegram bot", "AI agent", "Automation", "Several services", "Not sure yet, I need advice"], "send": "Send request", "doneCap": "Your request is ready", "doneNote": "Choose where to send it: the chat or email opens with the text already filled in.", "copy": "Copy", "toTg": "Open Telegram", "toWa": "Send via WhatsApp", "toMail": "Send by email", "footH": ["Let’s", "talk"], "statB": "Available for new projects", "statS": "I reply within a day. The first consultation is free", "start": "Where do we start?", "tps": ["Need a website", "3D model", "Telegram bot", "AI agent", "Not sure yet"], "mail": "Email", "write": "Write ↗", "inkHint": "Click the ink to add a drop", "up": "Back to top ↑", "back": "← Home", "allWorks": "← All works", "all": "All", "portf": "Portfolio", "worksH": "Works", "worksNote": "The first project is a real, live website. The rest are examples of what working with me can look like.", "sample": "Example", "sampleCase": "Example project", "task": "Task", "sol": "Solution", "res": "Result", "stack": "What was included", "sampleNote": "This is an example. Real screenshots, links and results will appear here soon.", "next": "Next project", "cur": ["Open", "Spin", "Stir"], "errName": "Please enter your name.", "errContact": "Leave a contact so I can reply.", "greet": "Hello Kateryna!", "me": "My name is", "svc": "Service", "contact": "Contact", "subj": "Request from the website", "copied": "Copied", "copyManual": "Please select manually", "prod": ["Bottle", "Headphones", "Speaker", "Mug"], "stMe": "What I do", "stYou": "What I need from you", "stRes": "Result", "tex": {"site": "YOUR WEBSITE", "nav": "CATALOG    ABOUT    CONTACT", "brand": "COMPANY", "cta": "SEND REQUEST", "bot": "Studio bot"}, "color": "Color", "err3d": "3D failed to load, please refresh the page", "errGl": "Your browser does not support 3D", "navAria": "Sections", "langAria": "Language", "model3d": "Interactive 3D model", "filterAria": "Filter works"};
const U=Object.assign({},I18N.ru,I18N[LANG]);
const DATA={
en:{"SVC": [{"h": "Turnkey websites", "tags": ["Design", "Development", "Launch"], "p": "Landing pages, business-card sites, catalogs and online stores. I take care of everything: structure, design, copy, build, domain and hosting.", "l": ["Optimized for phones and tablets", "Requests to Telegram, CRM or email", "Basic SEO and analytics", "Admin panel to edit texts yourself"], "m": "laptop"}, {"h": "3D product models", "tags": ["Modeling", "Materials", "Configurator"], "p": "Models for online stores, marketplaces, ads and AR. The product can be rotated right on the website and recolored, like here.", "l": ["Modeling from photos or drawings", "Textures that match the real material", "Renders for marketplace listings", "3D showcase embedded in your site"], "m": "product"}, {"h": "Telegram bots", "tags": ["Scenarios", "Payments", "Broadcasts"], "p": "Bots for bookings, orders, payments and support. With an admin panel, statistics and export of requests wherever you need them.", "l": ["Catalog, cart and payment", "Bookings with reminders", "Messages to customer groups", "Export to a spreadsheet or CRM"], "m": "phone"}, {"h": "AI agents", "tags": ["Neural networks", "Knowledge base", "Integrations"], "p": "AI assistants that know your business and do the work: answer clients, sort requests, prepare texts.", "l": ["Consultant based on your knowledge base", "Processing emails and requests", "Product descriptions and content", "Built into your site, bot or CRM"], "m": "orb"}, {"h": "Automation", "tags": ["Integrations", "Reports", "Design"], "p": "I connect your services so routine tasks run themselves. Plus the visual side: logo, banners, presentations.", "l": ["Connecting CRM, spreadsheets and payments", "Automatic reports and notifications", "Collecting and parsing data", "Logo, icons and covers"], "m": "gears"}], "STEPS": [{"h": "Getting to know", "t": "Within a day", "p": "You write to me on WhatsApp or Telegram or leave a request on the site. I ask a few questions about your business, task and timeline and tell you right away whether I can help and which format fits. Everything happens in writing, reply whenever it suits you.", "me": "Reading, asking, suggesting options", "you": "Describe the task in your own words", "res": "Clarity on whether we are a good fit"}, {"h": "Brief and research", "t": "1–2 days", "p": "We fill in a short brief. I study your product, competitors and audience. For 3D I look at photos and dimensions, for bots and agents I find where time is lost today.", "me": "Research of niche, competitors and processes", "you": "Brief, examples, product materials", "res": "Clear goal and scope of work"}, {"h": "Quote and contract", "t": "1 day", "p": "You get an offer with stages, dates and price, no hidden items. We fix everything in a contract and you pay a deposit for the first stage.", "me": "Planning stages and price", "you": "Approve the scope, pay the deposit", "res": "Contract with a fixed price and schedule"}, {"h": "Prototype", "t": "2–5 days", "p": "For a website: structure and first screen in design; for 3D: a rough model without textures; for a bot or agent: a dialogue map. This is the easiest moment to change things.", "me": "Building the prototype and explaining decisions", "you": "Review and give feedback", "res": "Approved direction"}, {"h": "Development", "t": "1–4 weeks", "p": "The main work: design and build, modeling and textures, bot code, AI and integrations. Every few days I show the progress.", "me": "Design, code, 3D, integrations, check-ins", "you": "Answer questions, send texts and access", "res": "Working version on a test address"}, {"h": "Testing and edits", "t": "2–5 days", "p": "I test on phones and computers, run through bot scenarios and check the agent’s answers. You review it yourself and I make edits. Two rounds of edits are included.", "me": "Tests, fixes, edits", "you": "Go through the project and collect notes", "res": "Project ready for launch"}, {"h": "Launch", "t": "1 day", "p": "I move everything to your domain, launch the bot and set up analytics. You get all access, source files and 3D files, plus a video guide.", "me": "Launch, handing over access and files", "you": "Pay the final stage and accept the work", "res": "A live project with all files in your hands"}, {"h": "Support", "t": "As agreed", "p": "During the first month after launch I fix bugs for free. After that I can keep supporting the project: updates, new pages and models, bot features, agent training.", "me": "Monitoring and improving", "you": "Write when you need something", "res": "The project grows with your business"}], "FAQ": [["How much does a project cost?", "It depends on the scope: a landing page, a bot with a couple of scenarios and a store with a 3D showcase cost differently. After our first exchange I send a quote by stages, and the price in the contract doesn’t change."], ["How long does it take?", "A simple landing page or bot usually takes one to two weeks, a 3D model a few days, a large website or an agent with integrations from a month. The exact schedule will be in the contract."], ["How does payment work?", "In stages: a deposit before the start and the rest after acceptance. I work with a contract."], ["What if I don’t like the result?", "That’s why we approve the prototype before the main work. Two rounds of edits are included, and regular check-ins catch mismatches early."], ["Can I order just a 3D model?", "Yes. Each service can be ordered separately or as a bundle, for example a website with a 3D showcase and a bot for requests."], ["Who owns the files and code?", "You do. After payment I hand over the source files, access, 3D files and usage rights."]], "KINDS": {"site": "Websites", "3d": "3D models", "bot": "Telegram bots", "ai": "AI agents"}, "CASES": [{"h": "Landing page for a ceramics studio", "c": "Handmade tableware workshop", "d": "A showcase site with a catalog and requests to Telegram.", "task": "The workshop only had social media: orders got lost in chats and the catalog couldn’t be shown in full.", "sol": "A landing page with a catalog by collection, an order form and Telegram notifications. We put together the texts and photos together.", "res": "All orders arrive in one place, and the link is easy to share on social media and at fairs.", "st": ["Design", "Build", "Telegram notifications", "Analytics"]}, {"h": "3D showcase for cosmetics", "c": "Skincare brand", "d": "Bottle models with color selection right on the website.", "task": "A photoshoot for every new shade was slow and expensive.", "sol": "I modeled the bottles, set up glass and metal and embedded a 3D showcase with color selection. The same models gave renders for product cards.", "res": "New shades appear on the site without a new shoot.", "st": ["Modeling", "Materials", "Renders", "Web 3D"]}, {"h": "Booking bot for a salon", "c": "Beauty salon", "d": "Booking with a specialist, reminders and deposit.", "task": "The receptionist spent half the day messaging about free slots.", "sol": "A bot: choose a service and specialist, free slots from the schedule, deposit and a reminder the day before.", "res": "Bookings run around the clock, the receptionist takes care of guests.", "st": ["Scenarios", "Payments", "Schedule", "Admin panel"]}, {"h": "AI consultant for a store", "c": "Online clothing store", "d": "Answers about sizes and delivery, passes tricky questions to a manager.", "task": "Half of the chat questions repeated: sizes, delivery times, returns.", "sol": "An AI agent connected to the store’s knowledge base and size chart. It hands tricky questions to a manager with a short summary.", "res": "Typical questions are answered instantly, managers only see what needs a human.", "st": ["AI agent", "Knowledge base", "Website widget", "CRM"]}, {"h": "Furniture store with a configurator", "c": "Furniture workshop", "d": "Catalog, cart and a 3D armchair configurator.", "task": "Customers couldn’t picture the armchair in the fabric and color they wanted.", "sol": "A store with payments and a 3D configurator: fabric, leg color and size change in real time.", "res": "Customers see their armchair before ordering, fewer clarifying questions.", "st": ["Store", "3D configurator", "Payments", "SEO"]}, {"h": "Headphone renders for a marketplace", "c": "Audio brand", "d": "A series of renders on different backgrounds for product cards.", "task": "They needed consistent product images for the whole line.", "sol": "One model for the whole line, colors switched via materials. A scene template and export in all required sizes.", "res": "A consistent style, new colors ready in an evening.", "st": ["Modeling", "Lighting", "Renders", "Marketplaces"]}, {"h": "Agent for incoming requests", "c": "Renovation company", "d": "Sorts emails and requests, fills in the CRM.", "task": "Requests came via the website, email and messengers, and some got lost.", "sol": "An AI agent collects requests from all channels, extracts contact, address and task and creates a CRM card.", "res": "All requests in one place with the same fields.", "st": ["AI agent", "Integrations", "CRM", "Notifications"]}, {"h": "Catalog bot with payment", "c": "Flower workshop", "d": "Bouquet catalog, cart and delivery at a chosen time.", "task": "Orders via direct messages were hard to manage on holidays.", "sol": "A bot with a catalog, delivery time, greeting card and payment. Orders go into a spreadsheet for the courier.", "res": "No orders get lost even on peak days.", "st": ["Catalog", "Payments", "Order sheet", "Broadcasts"]}], "BOT": {"start": {"a": "Hi! I'm Kateryna's bot. I'll help you figure out what your project needs. Where do we start?", "q": [["I want a website", "site"], ["I need a 3D model", "m3d"], ["Bot or AI agent", "ai"]]}, "site": {"a": "Great. What kind of website?", "q": [["Landing page", "land"], ["Online store", "shop"], ["Not sure yet", "idk"]]}, "land": {"a": "A landing page usually takes one to two weeks: structure, design, texts, requests to Telegram. Would you like a free consultation?", "q": [["Yes, please", "book"], ["Start over", "start"]]}, "shop": {"a": "A store with a catalog, cart and payments. We can add a 3D showcase so the product can be rotated right on the site. Would you like a consultation?", "q": [["Yes, please", "book"], ["Start over", "start"]]}, "idk": {"a": "No problem! Describe your business in a couple of messages, and I'll tell you what will bring you the most requests.", "q": [["Write to Kateryna", "book"], ["Start over", "start"]]}, "m3d": {"a": "Send photos of the product from several sides and its dimensions. The model works for your website, ads and marketplaces.", "q": [["How do I send photos?", "photo"], ["Consultation", "book"]]}, "photo": {"a": "Right here in the chat. The bot saves the files and passes them to Kateryna together with your request.", "q": [["Consultation", "book"], ["Start over", "start"]]}, "ai": {"a": "A bot follows clear scenarios: booking, order, payment. An AI agent understands free text and answers based on your knowledge base. They are often combined.", "q": [["I want both", "book"], ["Start over", "start"]]}, "book": {"a": "Done! In a real bot, a calendar with free slots would appear here and the request would go to Kateryna. Thanks for trying it out.", "q": [["Try again", "start"]]}}},
de:{
SVC:[
{h:'Websites komplett',tags:['Design','Entwicklung','Launch'],p:'Landingpages, Visitenkarten-Websites, Kataloge und Onlineshops. Ich übernehme alles: Struktur, Design, Texte, Umsetzung, Domain und Hosting.',l:['Optimiert für Smartphone und Tablet','Anfragen per Telegram, CRM oder E-Mail','Basis-SEO und Analytics','Admin-Bereich, um Texte selbst zu ändern'],m:'laptop'},
{h:'3D-Modelle von Produkten',tags:['Modelling','Materialien','Konfigurator'],p:'Modelle für Onlineshops, Marktplätze, Werbung und AR. Das Produkt lässt sich direkt auf der Website drehen und umfärben, wie hier.',l:['Modelling nach Fotos oder Zeichnungen','Texturen wie das echte Material','Renderings für Marktplatz-Angebote','3D-Ansicht direkt in der Website'],m:'product'},
{h:'Telegram-Bots',tags:['Szenarien','Zahlung','Newsletter'],p:'Bots für Termine, Bestellungen, Zahlungen und Support. Mit Admin-Bereich, Statistik und Export der Anfragen, wohin Sie möchten.',l:['Katalog, Warenkorb und Zahlung','Terminbuchung mit Erinnerungen','Nachrichten an Kundengruppen','Export in Tabelle oder CRM'],m:'phone'},
{h:'KI-Agenten',tags:['KI','Wissensbasis','Integrationen'],p:'KI-Assistenten, die Ihr Unternehmen kennen und Arbeit abnehmen: Kunden antworten, Anfragen sortieren, Texte vorbereiten.',l:['Berater auf Basis Ihres Wissens','Bearbeitung von E-Mails und Anfragen','Produkttexte und Content','Einbindung in Website, Bot oder CRM'],m:'orb'},
{h:'Automatisierung',tags:['Integrationen','Berichte','Design'],p:'Ich verbinde Ihre Dienste, damit Routine von selbst läuft. Dazu das Visuelle: Logo, Banner, Präsentationen.',l:['CRM, Tabellen und Zahlungen verbinden','Automatische Berichte und Benachrichtigungen','Daten sammeln und auswerten','Logo, Icons und Cover'],m:'gears'}],
STEPS:[
{h:'Kennenlernen',t:'Innerhalb eines Tages',p:'Sie schreiben mir per WhatsApp oder Telegram oder hinterlassen eine Anfrage auf der Website. Ich stelle ein paar Fragen zu Unternehmen, Aufgabe und Zeitrahmen und sage sofort, ob ich helfen kann und welches Format passt. Alles läuft schriftlich, Sie antworten, wann es Ihnen passt.',me:'Lesen, nachfragen, Varianten vorschlagen',you:'Die Aufgabe in eigenen Worten beschreiben',res:'Klarheit, ob wir zueinander passen'},
{h:'Briefing und Analyse',t:'1–2 Tage',p:'Wir füllen ein kurzes Briefing aus. Ich schaue mir Produkt, Wettbewerb und Zielgruppe an. Für 3D brauche ich Fotos und Maße, bei Bots und Agenten prüfe ich, wo heute Zeit verloren geht.',me:'Analyse von Branche, Wettbewerb und Abläufen',you:'Briefing, Beispiele, Material zum Produkt',res:'Klares Ziel und Leistungsumfang'},
{h:'Angebot und Vertrag',t:'1 Tag',p:'Sie bekommen ein Angebot mit Etappen, Terminen und Preis ohne versteckte Posten. Wir halten alles im Vertrag fest, Sie zahlen eine Anzahlung für die erste Etappe.',me:'Etappen und Preis ausarbeiten',you:'Umfang bestätigen, Anzahlung leisten',res:'Vertrag mit Festpreis und Zeitplan'},
{h:'Prototyp',t:'2–5 Tage',p:'Für eine Website sind das Struktur und erster Bildschirm im Design, für 3D ein Rohmodell ohne Texturen, für Bot und Agent ein Dialogschema. In diesem Schritt lässt sich am leichtesten etwas ändern.',me:'Prototyp bauen und Entscheidungen erklären',you:'Ansehen und Feedback geben',res:'Bestätigte Richtung'},
{h:'Umsetzung',t:'1–4 Wochen',p:'Die Hauptarbeit: Design und Umsetzung, Modelling und Texturen, Bot-Code, KI und Integrationen. Alle paar Tage zeige ich den Zwischenstand.',me:'Design, Code, 3D, Integrationen, Zwischenstände',you:'Fragen beantworten, Texte und Zugänge schicken',res:'Funktionierende Version auf einer Testadresse'},
{h:'Tests und Korrekturen',t:'2–5 Tage',p:'Ich teste auf Smartphones und Computern, gehe die Bot-Szenarien durch und prüfe die Antworten des Agenten. Sie schauen selbst, ich setze Korrekturen um. Zwei Korrekturrunden sind im Preis enthalten.',me:'Tests, Fehlerbehebung, Korrekturen',you:'Projekt durchgehen und Anmerkungen sammeln',res:'Projekt bereit zum Launch'},
{h:'Launch',t:'1 Tag',p:'Ich ziehe alles auf Ihre Domain um, starte den Bot und richte Analytics ein. Sie bekommen Zugänge, Quelldateien und 3D-Dateien sowie eine Video-Anleitung.',me:'Launch, Übergabe von Zugängen und Dateien',you:'Letzte Etappe bezahlen und abnehmen',res:'Laufendes Projekt, alle Dateien bei Ihnen'},
{h:'Support',t:'Nach Absprache',p:'Im ersten Monat nach dem Launch behebe ich Fehler kostenlos. Danach kann ich das Projekt weiter betreuen: Updates, neue Seiten und Modelle, Bot-Funktionen, Training des Agenten.',me:'Betrieb überwachen und weiterentwickeln',you:'Schreiben, wenn etwas gebraucht wird',res:'Das Projekt wächst mit Ihrem Unternehmen'}],
FAQ:[
['Was kostet ein Projekt?','Das hängt vom Umfang ab: Eine Landingpage, ein Bot mit zwei Szenarien und ein Shop mit 3D-Ansicht kosten unterschiedlich. Nach dem ersten Austausch schicke ich ein Angebot nach Etappen, und der Preis im Vertrag ändert sich nicht mehr.'],
['Wie lange dauert es?','Eine einfache Landingpage oder ein Bot dauert meist ein bis zwei Wochen, ein 3D-Modell einige Tage, eine große Website oder ein Agent mit Integrationen ab einem Monat. Den genauen Zeitplan finden Sie im Vertrag.'],
['Wie wird bezahlt?','In Etappen: Anzahlung vor dem Start, der Rest nach der Abnahme. Ich arbeite mit Vertrag.'],
['Was, wenn mir das Ergebnis nicht gefällt?','Deshalb bestätigen wir den Prototyp vor der Hauptarbeit. Zwei Korrekturrunden sind inklusive, und Zwischenstände zeigen Abweichungen früh.'],
['Kann ich nur ein 3D-Modell bestellen?','Ja. Jede Leistung gibt es einzeln oder als Paket, zum Beispiel eine Website mit 3D-Ansicht und einem Bot für Anfragen.'],
['Wem gehören Dateien und Code?','Ihnen. Nach der Bezahlung übergebe ich Quelldateien, Zugänge, 3D-Dateien und Nutzungsrechte.']],
KINDS:{site:'Websites','3d':'3D-Modelle',bot:'Telegram-Bots',ai:'KI-Agenten'},
CASES:[
{h:'Landingpage für ein Keramikstudio',c:'Werkstatt für handgemachtes Geschirr',d:'Website mit Katalog und Anfragen per Telegram.',task:'Die Werkstatt hatte nur Social Media: Bestellungen gingen in Chats verloren, und den Katalog konnte man nicht komplett zeigen.',sol:'Eine Landingpage mit Katalog nach Kollektionen, Bestellformular und Benachrichtigungen per Telegram. Texte und Fotos haben wir gemeinsam zusammengestellt.',res:'Alle Bestellungen landen an einem Ort, und der Link lässt sich leicht in Social Media und auf Märkten teilen.',st:['Design','Umsetzung','Telegram-Benachrichtigungen','Analytics']},
{h:'3D-Ansicht für Kosmetik',c:'Marke für Pflegekosmetik',d:'Flakon-Modelle mit Farbwahl direkt auf der Website.',task:'Ein Fotoshooting für jeden neuen Farbton war langwierig und teuer.',sol:'Ich habe die Flakons modelliert, Glas und Metall eingestellt und eine 3D-Ansicht mit Farbwahl eingebunden. Aus denselben Modellen entstanden Renderings für die Produktseiten.',res:'Neue Farbtöne erscheinen ohne neues Shooting auf der Website.',st:['Modelling','Materialien','Renderings','Web-3D']},
{h:'Buchungsbot für einen Salon',c:'Kosmetiksalon',d:'Terminbuchung, Erinnerungen und Anzahlung.',task:'Die Rezeption verbrachte den halben Tag mit Nachrichten über freie Termine.',sol:'Ein Bot: Leistung und Mitarbeiterin wählen, freie Zeiten aus dem Kalender, Anzahlung und Erinnerung am Vortag.',res:'Buchungen laufen rund um die Uhr, die Rezeption kümmert sich um die Gäste.',st:['Szenarien','Zahlung','Kalender','Admin-Bereich']},
{h:'KI-Berater für einen Shop',c:'Online-Modegeschäft',d:'Beantwortet Fragen zu Größen und Versand, gibt Schwieriges an das Team weiter.',task:'Die Hälfte der Chatfragen wiederholte sich: Größen, Lieferzeiten, Rückgabe.',sol:'Ein KI-Agent mit Zugriff auf die Wissensbasis und die Größentabelle. Schwierige Fragen gibt er mit kurzer Zusammenfassung an das Team weiter.',res:'Standardfragen sind sofort beantwortet, das Team sieht nur, was einen Menschen braucht.',st:['KI-Agent','Wissensbasis','Website-Widget','CRM']},
{h:'Möbelshop mit Konfigurator',c:'Möbelwerkstatt',d:'Katalog, Warenkorb und 3D-Konfigurator für einen Sessel.',task:'Kundinnen und Kunden konnten sich den Sessel im gewünschten Stoff und in der gewünschten Farbe nicht vorstellen.',sol:'Ein Shop mit Zahlung und 3D-Konfigurator: Stoff, Beinfarbe und Größe ändern sich in Echtzeit.',res:'Man sieht den eigenen Sessel vor der Bestellung, es gibt weniger Rückfragen.',st:['Shop','3D-Konfigurator','Zahlung','SEO']},
{h:'Kopfhörer-Renderings für einen Marktplatz',c:'Marke für Audiotechnik',d:'Eine Serie von Renderings auf verschiedenen Hintergründen.',task:'Gebraucht wurden einheitliche Produktbilder für die ganze Produktlinie.',sol:'Ein Modell für die ganze Linie, die Farben wechseln über Materialien. Eine Szenenvorlage und Export in allen nötigen Größen.',res:'Einheitlicher Stil, neue Farben sind an einem Abend fertig.',st:['Modelling','Licht','Renderings','Marktplätze']},
{h:'Agent für eingehende Anfragen',c:'Renovierungsfirma',d:'Sortiert E-Mails und Anfragen, füllt das CRM.',task:'Anfragen kamen über Website, E-Mail und Messenger, ein Teil ging verloren.',sol:'Ein KI-Agent sammelt Anfragen aus allen Kanälen, erkennt Kontakt, Adresse und Aufgabe und legt eine Karte im CRM an.',res:'Alle Anfragen an einem Ort und mit denselben Feldern.',st:['KI-Agent','Integrationen','CRM','Benachrichtigungen']},
{h:'Katalog-Bot mit Zahlung',c:'Blumenwerkstatt',d:'Straußkatalog, Warenkorb und Lieferung zur Wunschzeit.',task:'Bestellungen über Direktnachrichten waren an Feiertagen kaum zu überblicken.',sol:'Ein Bot mit Katalog, Lieferzeit, Grußkarte und Zahlung. Bestellungen landen in einer Tabelle für den Kurier.',res:'Auch an Spitzentagen geht keine Bestellung verloren.',st:['Katalog','Zahlung','Bestelltabelle','Newsletter']}],
BOT:{
start:{a:'Hallo! Ich bin Katerynas Bot. Ich helfe Ihnen herauszufinden, was Ihr Projekt braucht. Womit fangen wir an?',q:[['Ich will eine Website','site'],['Ich brauche ein 3D-Modell','m3d'],['Bot oder KI-Agent','ai']]},
site:{a:'Super. Was für eine Website?',q:[['Landingpage','land'],['Onlineshop','shop'],['Weiß ich noch nicht','idk']]},
land:{a:'Eine Landingpage ist meist in ein bis zwei Wochen fertig: Struktur, Design, Texte, Anfragen per Telegram. Möchten Sie eine kostenlose Beratung?',q:[['Ja, gern','book'],['Zum Anfang','start']]},
shop:{a:'Ein Shop mit Katalog, Warenkorb und Zahlung. Dazu kann eine 3D-Ansicht kommen, damit man das Produkt direkt auf der Website drehen kann. Möchten Sie eine Beratung?',q:[['Ja, gern','book'],['Zum Anfang','start']]},
idk:{a:'Kein Problem! Beschreiben Sie Ihr Unternehmen in ein paar Nachrichten, und ich sage Ihnen, was Ihnen die meisten Anfragen bringt.',q:[['Kateryna schreiben','book'],['Zum Anfang','start']]},
m3d:{a:'Schicken Sie Fotos des Produkts von mehreren Seiten und die Maße. Das Modell passt für Website, Werbung und Marktplätze.',q:[['Wie schicke ich Fotos?','photo'],['Beratung','book']]},
photo:{a:'Direkt hier in den Chat. Der Bot speichert die Dateien und gibt sie mit Ihrer Anfrage an Kateryna weiter.',q:[['Beratung','book'],['Zum Anfang','start']]},
ai:{a:'Ein Bot folgt klaren Szenarien: Termin, Bestellung, Zahlung. Ein KI-Agent versteht freien Text und antwortet auf Basis Ihres Wissens. Oft werden beide kombiniert.',q:[['Ich will beides','book'],['Zum Anfang','start']]},
book:{a:'Fertig! In einem echten Bot erscheint hier ein Kalender mit freien Zeiten, und die Anfrage geht an Kateryna. Danke fürs Ausprobieren.',q:[['Nochmal','start']]}}},
uk:{
SVC:[
{h:'Сайти під ключ',tags:['Дизайн','Розробка','Запуск'],p:'Лендинги, сайти-візитки, каталоги та інтернет-магазини. Беру на себе все: структуру, дизайн, тексти, верстку, домен і хостинг.',l:['Адаптив під телефони й планшети','Заявки в Telegram, CRM або на пошту','Базове SEO та аналітика','Адмінка, щоб редагувати тексти самим'],m:'laptop'},
{h:'3D-моделі товарів',tags:['Моделінг','Матеріали','Конфігуратор'],p:'Моделі для вітрин, маркетплейсів, реклами та AR. Товар можна обертати просто на сайті й змінювати йому колір, як тут.',l:['Моделінг за фото чи кресленнями','Текстури під реальний матеріал','Рендери для карток маркетплейсів','Вбудована 3D-вітрина на сайті'],m:'product'},
{h:'Telegram-боти',tags:['Сценарії','Оплата','Розсилки'],p:'Боти для запису, замовлень, оплати й підтримки. З адмінкою, статистикою і вивантаженням заявок туди, де вам зручно.',l:['Каталог, кошик і оплата','Запис із нагадуваннями','Розсилки за сегментами','Вивантаження в таблицю або CRM'],m:'phone'},
{h:'ШІ-агенти',tags:['Нейромережі','База знань','Інтеграції'],p:'Помічники на нейромережах, які знають ваш бізнес і виконують роботу: відповідають клієнтам, розбирають заявки, готують тексти.',l:['Консультант за вашою базою знань','Обробка листів і заявок','Генерація описів і контенту','Вбудовування в сайт, бот або CRM'],m:'orb'},
{h:'Автоматизація',tags:['Інтеграції','Звіти','Дизайн'],p:'Поєдную сервіси між собою, щоб рутина робилася сама. І роблю візуальну частину: логотип, банери, презентації.',l:['Інтеграції CRM, таблиць і оплати','Автозвіти та сповіщення','Парсинг і збір даних','Логотип, іконки й обкладинки'],m:'gears'}],
STEPS:[
{h:'Знайомство',t:'Протягом дня',p:'Ви пишете у WhatsApp чи Telegram або залишаєте заявку на сайті. Я ставлю кілька питань про бізнес, задачу й терміни і одразу кажу, чи зможу допомогти і який формат підійде. Усе обговорюємо в листуванні, відповідайте, коли вам зручно.',me:'Читаю, ставлю питання, пропоную варіанти',you:'Розповісти про задачу своїми словами',res:'Розуміння, чи підходимо ми одне одному'},
{h:'Бриф і розбір',t:'1–2 дні',p:'Заповнюємо короткий бриф. Вивчаю продукт, конкурентів і аудиторію. Для 3D дивлюся фото й розміри товару, для ботів і агентів розбираю, де зараз іде час.',me:'Аналіз ніші, конкурентів і процесів',you:'Бриф, приклади, матеріали про товар',res:'Чітка мета й склад робіт'},
{h:'Кошторис і договір',t:'1 день',p:'Надсилаю пропозицію: етапи, терміни й вартість без прихованих пунктів. Фіксуємо все в договорі, ви вносите передоплату за перший етап.',me:'Розписую етапи й ціну',you:'Погодити обсяг, внести передоплату',res:'Договір із фіксованою ціною та календарем'},
{h:'Прототип',t:'2–5 днів',p:'Для сайту це структура й перший екран у дизайні, для 3D чорнова модель без текстур, для бота й агента схема діалогів. На цьому кроці найпростіше щось змінити.',me:'Збираю прототип і пояснюю рішення',you:'Подивитися й дати зворотний зв’язок',res:'Затверджений напрям'},
{h:'Розробка',t:'1–4 тижні',p:'Основна робота: дизайн і верстка, моделінг і текстури, код бота, підключення ШІ та інтеграцій. Раз на кілька днів показую проміжний результат.',me:'Дизайн, код, 3D, інтеграції, покази',you:'Відповідати на питання, надсилати тексти й доступи',res:'Робоча версія на тестовій адресі'},
{h:'Тести й правки',t:'2–5 днів',p:'Перевіряю на телефонах і комп’ютерах, проганяю сценарії бота, тестую відповіді агента. Ви дивитеся самі, я вношу правки. Два кола правок входять у вартість.',me:'Тести, виправлення, правки',you:'Пройтися проєктом і зібрати зауваження',res:'Проєкт, готовий до запуску'},
{h:'Запуск',t:'1 день',p:'Переношу на ваш домен, запускаю бота, підключаю аналітику. Передаю доступи, вихідні файли й 3D-файли та записую відеоінструкцію.',me:'Запуск, передача доступів і файлів',you:'Оплатити фінальний етап і прийняти роботу',res:'Працюючий проєкт і всі файли у вас'},
{h:'Підтримка',t:'За домовленістю',p:'Перший місяць після запуску виправляю помилки безкоштовно. Далі можна залишити мене на підтримці: оновлення, нові сторінки й моделі, функції бота, донавчання агента.',me:'Стежу за роботою й розвиваю',you:'Писати, якщо щось потрібно',res:'Проєкт росте разом із бізнесом'}],
FAQ:[
['Скільки коштує проєкт?','Залежить від обсягу: лендинг, бот на кілька сценаріїв і магазин із 3D-вітриною коштують по-різному. Після першої розмови надсилаю кошторис за етапами, і ціна в договорі далі не змінюється.'],
['Скільки часу триває робота?','Простий лендинг або бот зазвичай займає один-два тижні, 3D-модель від кількох днів, великий сайт або агент з інтеграціями від місяця. Точний календар буде в договорі.'],
['Як відбувається оплата?','Поетапно: передоплата перед стартом і решта після приймання. Працюю за договором.'],
['Що, як результат не сподобається?','Тому ми затверджуємо прототип до основної роботи. Два кола правок входять у вартість, а проміжні покази виявляють невідповідності заздалегідь.'],
['Можна замовити лише 3D-модель?','Так. Кожен напрям можна замовити окремо або зібрати зв’язку: сайт із 3D-вітриною і ботом для заявок.'],
['Кому належать файли й код?','Вам. Після оплати передаю вихідні файли, доступи, 3D-файли та права на використання.']],
KINDS:{site:'Сайти','3d':'3D-моделі',bot:'Telegram-боти',ai:'ШІ-агенти'},
CASES:[
{h:'Лендинг студії кераміки',c:'Майстерня авторського посуду',d:'Сайт-вітрина з каталогом і заявками в Telegram.',task:'У майстерні були лише соцмережі: замовлення губилися в листуванні, а каталог не можна було показати цілком.',sol:'Зробила лендинг із каталогом за колекціями, формою замовлення й сповіщеннями в Telegram. Тексти й фото зібрали разом.',res:'Усі замовлення приходять в одне місце, а посилання на сайт зручно давати в соцмережах і на ярмарках.',st:['Дизайн','Верстка','Telegram-сповіщення','Аналітика']},
{h:'3D-вітрина для косметики',c:'Бренд доглядової косметики',d:'Моделі флаконів із вибором кольору просто на сайті.',task:'Фотозйомка кожного нового відтінку виходила довгою й дорогою.',sol:'Змоделювала флакони, налаштувала скло й метал і вбудувала 3D-вітрину з вибором кольору. З тих самих моделей зробила рендери для карток.',res:'Нові відтінки з’являються на сайті без нової зйомки.',st:['Моделінг','Матеріали','Рендери','Веб-3D']},
{h:'Бот запису для салону',c:'Салон краси',d:'Запис до майстра, нагадування й передоплата.',task:'Адміністратор витрачав пів дня на листування про вільний час.',sol:'Зібрала бота: вибір послуги й майстра, вільні вікна з розкладу, передоплата й нагадування за день.',res:'Запис іде цілодобово, адміністратор займається гостями.',st:['Сценарії','Оплата','Розклад','Адмінка']},
{h:'ШІ-консультант магазину',c:'Інтернет-магазин одягу',d:'Відповідає про розміри й доставку, складне передає менеджеру.',task:'Половина питань у чаті повторювалася: розміри, терміни, повернення.',sol:'Підключила ШІ-агента до бази знань магазину й таблиці розмірів. Складні питання він передає менеджеру з коротким переказом.',res:'Типові питання закриваються одразу, менеджери бачать лише те, що потребує людини.',st:['ШІ-агент','База знань','Віджет на сайт','CRM']},
{h:'Магазин меблів із конфігуратором',c:'Меблева майстерня',d:'Каталог, кошик і 3D-конфігуратор крісла.',task:'Покупці не могли уявити крісло в потрібній тканині й кольорі.',sol:'Зробила магазин з оплатою і 3D-конфігуратором: тканина, колір ніжок і розмір змінюються в реальному часі.',res:'Покупець бачить своє крісло до замовлення, менше уточнень у листуванні.',st:['Магазин','3D-конфігуратор','Оплата','SEO']},
{h:'Рендери навушників для маркетплейсу',c:'Бренд аудіотехніки',d:'Серія рендерів на різних фонах для карток.',task:'Потрібні були однакові за стилем картки для всієї лінійки.',sol:'Одна модель на всю лінійку, кольори змінюються матеріалами. Зібрала шаблон сцени й вивантажила серії в потрібних розмірах.',res:'Єдиний стиль карток, нові кольори додаються за вечір.',st:['Моделінг','Світло','Рендери','Маркетплейси']},
{h:'Агент для вхідних заявок',c:'Студія ремонту',d:'Розбирає листи й заявки, заповнює CRM.',task:'Заявки приходили із сайту, пошти й месенджерів, частина губилася.',sol:'ШІ-агент збирає заявки з усіх каналів, витягує контакт, адресу й задачу і створює картку в CRM.',res:'Усі заявки в одному місці й з однаковими полями.',st:['ШІ-агент','Інтеграції','CRM','Сповіщення']},
{h:'Бот-каталог з оплатою',c:'Квіткова майстерня',d:'Каталог букетів, кошик і доставка на певний час.',task:'Замовлення через особисті повідомлення було складно вести у свята.',sol:'Бот із каталогом, вибором часу доставки, листівкою й оплатою. Замовлення потрапляють у таблицю для кур’єра.',res:'У пікові дні замовлення не губляться й не плутаються.',st:['Каталог','Оплата','Таблиця замовлень','Розсилки']}],
BOT:{
start:{a:'Вітаю! Я бот Катерини. Допоможу зрозуміти, що потрібно вашому проєкту. З чого почнемо?',q:[['Хочу сайт','site'],['Потрібна 3D-модель','m3d'],['Бот або ШІ-агент','ai']]},
site:{a:'Чудово. Який сайт потрібен?',q:[['Лендинг','land'],['Магазин','shop'],['Поки не знаю','idk']]},
land:{a:'Лендинг зазвичай збирається за один-два тижні: структура, дизайн, тексти, заявки в Telegram. Записати вас на безкоштовну консультацію?',q:[['Так, запишіть','book'],['На початок','start']]},
shop:{a:'Магазин із каталогом, кошиком і оплатою. Можна додати 3D-вітрину, щоб товар крутили просто на сайті. Записати на консультацію?',q:[['Так, запишіть','book'],['На початок','start']]},
idk:{a:'Це нормально! Опишіть бізнес у кількох повідомленнях, і я підкажу, що дасть більше заявок саме вам.',q:[['Написати Катерині','book'],['На початок','start']]},
m3d:{a:'Надішліть фото товару з кількох боків і розміри. Модель знадобиться для сайту, реклами й маркетплейсів.',q:[['Як надіслати фото?','photo'],['Записатися','book']]},
photo:{a:'Просто сюди, в чат. Бот збереже файли й передасть Катерині разом із заявкою.',q:[['Записатися','book'],['На початок','start']]},
ai:{a:'Бот веде за зрозумілими сценаріями: запис, замовлення, оплата. ШІ-агент розуміє вільний текст і відповідає за вашою базою знань. Часто їх поєднують.',q:[['Хочу обидва','book'],['На початок','start']]},
book:{a:'Готово! У справжньому боті тут з’явиться календар із вільним часом, а заявка піде Катерині. Дякую, що спробували.',q:[['Пройти знову','start']]}}}};
if(LANG!=='ru'){const d=U,set=(s,v,i=0)=>{const el=$$(s)[i];if(el&&v!=null)el.innerHTML=v};
  document.title=d.title;$('meta[name=description]').content=d.desc;set('#pre .cap',d.pre);
  $$('.nav a.nl').forEach((a,i)=>{const s=a.querySelector('.roll span');s.textContent=d.nav[i];s.dataset.t=d.nav[i]});
  $('#motion').firstChild.nodeValue=d.motion+' ';set('#burger',d.menu);set('#mclose',d.close);$$('#menu a').forEach((a,i)=>a.textContent=d.nav[i]);
  const h1=$('.hero h1'),wd=a=>a.map(x=>`<i class="w"><b>${x}</b></i>`).join(' ');h1.setAttribute('aria-label',d.aria);
  h1.innerHTML=`<span aria-hidden="true">${wd(d.heroL1)}</span><span aria-hidden="true" class="l2">${wd(d.heroL2)}</span><span aria-hidden="true"><i class="w"><b><span class="rot" id="rot">${d.rot[0]}</span></b></i></span>`;
  set('.hfoot .cap',d.hf1);set('.hfoot .c',d.hf2);set('.hfoot .r',d.hf3);$('#ip').textContent=d.ip;
  set('.work .top .lbl',d.dir);set('.work .bot span.cap',d.drag);set('.work .bot .allw',d.seeWorks);set('#xbtn',d.grid);
  set('#process .lbl',d.procLbl);set('#process h2',d.procH);set('#process .sub p',d.procP);
  set('#play .lbl',d.playLbl);set('#play h2',d.playH);set('.t-bot .tl span',d.botTag);set('.t-bot .tl span',d.botTap,1);set('.sbar small',d.botOn);set('.t-info>.cap',d.botCan);
  $$('.feat li').forEach((li,i)=>li.lastChild.nodeValue=d.feat[i]);set('.t-info .note',d.featNote);set('.t-info .allw',d.botTalk);
  set('#about .inner>.lbl',d.aboutLbl);set('.about h2',`<span>${d.aboutH[0]}</span><span>${d.aboutH[1]}</span>`);$$('.about .txt p').forEach((p,i)=>p.textContent=d.aboutP[i]);set('.faq h3',d.faqH);{const R={de:['Kundenstimmen','„Sehr zufrieden mit der Website für mein Unternehmen! Alles wurde genau nach meinen Wünschen gemacht, sehr praktisch und schön ☺️ Ich empfehle es!“','THE MASSAGE, Lwiw','Projekt ansehen ↗'],uk:['Відгуки клієнтів','','THE MASSAGE, Львів','Дивитися проєкт ↗'],en:['Client reviews','“Very happy with the website for my business! Everything was done exactly as I asked, very convenient and beautiful ☺️ I recommend!”','THE MASSAGE, Lviv','See the project ↗']}[LANG];if(R){set('#revH',R[0]);$('#revTr').textContent=R[1];set('#revWho',R[2]);set('#revLink',R[3])}}
  set('#request .lbl',d.reqLbl);set('#request h2',d.reqH);set('.req>div>p',d.reqP);
  $$('#form label').forEach((l,i)=>l.firstChild.nodeValue=d.labels[i]);$('#f-contact').placeholder=d.phContact;$('#f-msg').placeholder=d.phMsg;
  $$('#f-svc option').forEach((o,i)=>o.textContent=d.opts[i]);
  set('.send',d.send);set('#done .cap',d.doneCap);set('#done p',d.doneNote);set('#copy',d.copy);set('#tgo',d.toTg);set('#wa',d.toWa);set('#ml',d.toMail);
  set('.foot h2',`<span>${d.footH[0]}</span><span>${d.footH[1]}</span>`);set('.stat b',d.statB);set('.stat small',d.statS);set('.topics>.cap',d.start);
  const om=[0,1,2,3,6];$$('#tp button').forEach((b,i)=>{b.textContent=d.tps[i];b.dataset.s=d.opts[om[i]]});
  set('.ct .cap',d.mail,2);$$('.ct a.go').forEach(a=>a.textContent=d.write);$$('[data-copy]').forEach(b=>b.textContent=d.copy);
  set('.fb span',d.inkHint,1);set('.fb a[href="#hero"]',d.up);set('#wpGrid .lbl',d.portf);set('#wpGrid h2',d.worksH);set('#wpGrid .note',d.worksNote);}
$('.nav').setAttribute('aria-label',U.navAria);$('.lng').setAttribute('aria-label',U.langAria);$('#solid').setAttribute('aria-label',U.model3d);$('#flt').setAttribute('aria-label',U.filterAria);$('#wpBack').textContent=U.back;
$$('.lng button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.l===LANG);b.addEventListener('click',()=>{const l=b.dataset.l;if(l===LANG)return;
  try{localStorage.setItem('ka-lang',l)}catch(_){}
  try{const u=new URL(location.href);u.searchParams.set('lang',l);location.href=u.href}catch(_){location.reload()}})});

/* ---------- данные ---------- */
const SVC=[
{h:'Сайты под ключ',tags:['Дизайн','Разработка','Запуск'],p:'Лендинги, сайты-визитки, каталоги и интернет-магазины. Беру на себя всё: структуру, дизайн, тексты, вёрстку, домен и хостинг.',l:['Адаптив под телефоны и планшеты','Заявки в Telegram, CRM или на почту','Базовое SEO и аналитика','Админка, чтобы править тексты самим'],m:'laptop'},
{h:'3D-модели товаров',tags:['Моделинг','Материалы','Конфигуратор'],p:'Модели для витрин, маркетплейсов, рекламы и AR. Товар можно вращать прямо на сайте и менять ему цвет, как здесь.',l:['Моделинг по фото или чертежам','Текстуры под реальный материал','Рендеры для карточек маркетплейсов','Встраивание 3D-витрины в сайт'],m:'product'},
{h:'Telegram-боты',tags:['Сценарии','Оплата','Рассылки'],p:'Боты для записи, заказов, оплаты и поддержки. С админкой, статистикой и выгрузкой заявок туда, где вам удобно.',l:['Каталог, корзина и оплата','Запись с напоминаниями','Рассылки по сегментам','Выгрузка в таблицу или CRM'],m:'phone'},
{h:'ИИ-агенты',tags:['Нейросети','База знаний','Интеграции'],p:'Помощники на нейросетях, которые знают ваш бизнес и выполняют работу: отвечают клиентам, разбирают заявки, готовят тексты.',l:['Консультант по вашей базе знаний','Обработка писем и заявок','Генерация описаний и контента','Встраивание в сайт, бот или CRM'],m:'orb'},
{h:'Автоматизация',tags:['Интеграции','Отчёты','Дизайн'],p:'Связываю сервисы между собой, чтобы рутина делалась сама. И делаю визуальную часть: логотип, баннеры, презентации.',l:['Интеграции CRM, таблиц и оплаты','Автоотчёты и уведомления','Парсинг и сбор данных','Логотип, иконки и обложки'],m:'gears'}];

const STEPS=[
{h:'Знакомство',t:'В течение дня',p:'Вы пишете в WhatsApp или Telegram либо оставляете заявку на сайте. Я задаю пару вопросов о бизнесе, задаче и сроках и сразу говорю, смогу ли помочь и какой формат подойдёт. Всё обсуждаем в переписке, отвечайте, когда вам удобно.',me:'Читаю, задаю вопросы, предлагаю варианты',you:'Рассказать о задаче своими словами',res:'Понимание, подходим ли мы друг другу'},
{h:'Бриф и разбор',t:'1–2 дня',p:'Заполняем короткий бриф. Изучаю продукт, конкурентов и аудиторию. Для 3D смотрю фото и размеры товара, для ботов и агентов разбираю, где сейчас уходит время.',me:'Анализ ниши, конкурентов и процессов',you:'Бриф, примеры, материалы о товаре',res:'Ясная цель и состав работ'},
{h:'Смета и договор',t:'1 день',p:'Присылаю предложение: этапы, сроки и стоимость без скрытых пунктов. Фиксируем всё в договоре, вы вносите предоплату за первый этап.',me:'Расписываю этапы и цену',you:'Согласовать объём, внести предоплату',res:'Договор с фиксированной ценой и календарём'},
{h:'Прототип',t:'2–5 дней',p:'Для сайта это структура и первый экран в дизайне, для 3D черновая модель без текстур, для бота и агента схема диалогов. На этом шаге проще всего что-то поменять.',me:'Собираю прототип и объясняю решения',you:'Посмотреть и дать обратную связь',res:'Утверждённое направление'},
{h:'Разработка',t:'1–4 недели',p:'Основная работа: дизайн и вёрстка, моделинг и текстуры, код бота, подключение ИИ и интеграций. Раз в несколько дней показываю промежуточный результат.',me:'Дизайн, код, 3D, интеграции, показы',you:'Отвечать на вопросы, присылать тексты и доступы',res:'Рабочая версия на тестовом адресе'},
{h:'Тесты и правки',t:'2–5 дней',p:'Проверяю на телефонах и компьютерах, прогоняю сценарии бота, тестирую ответы агента. Вы смотрите сами, я вношу правки. Два круга правок входят в стоимость.',me:'Тесты, исправления, правки',you:'Пройтись по проекту и собрать замечания',res:'Проект, готовый к запуску'},
{h:'Запуск',t:'1 день',p:'Переношу на ваш домен, запускаю бота, подключаю аналитику. Передаю доступы, исходники и 3D-файлы, провожу обучение и записываю видеоинструкцию.',me:'Запуск, передача доступов и исходников',you:'Оплатить финальный этап и принять работу',res:'Работающий проект и все файлы у вас'},
{h:'Поддержка',t:'По договорённости',p:'Первый месяц после запуска исправляю ошибки бесплатно. Дальше можно оставить меня на поддержке: обновления, новые страницы и модели, функции бота, дообучение агента.',me:'Слежу за работой и развиваю',you:'Писать, если что-то нужно',res:'Проект растёт вместе с бизнесом'}];

const FAQ=[
['Сколько стоит проект?','Зависит от объёма: лендинг, бот на пару сценариев и магазин с 3D-витриной стоят по-разному. После первого разговора присылаю смету по этапам, и цена в договоре дальше не меняется.'],
['Сколько времени занимает работа?','Простой лендинг или бот обычно занимает одну-две недели, 3D-модель от нескольких дней, крупный сайт или агент с интеграциями от месяца. Точный календарь будет в договоре.'],
['Как проходит оплата?','Поэтапно: предоплата перед стартом и остаток после приёмки. Работаю по договору.'],
['Что если результат не понравится?','Поэтому мы утверждаем прототип до основной работы. Два круга правок входят в стоимость, а промежуточные показы ловят несоответствия заранее.'],
['Можно заказать только 3D-модель?','Да. Каждое направление можно заказать отдельно или собрать связку: сайт с 3D-витриной и ботом для заявок.'],
['Кому принадлежат файлы и код?','Вам. После оплаты передаю исходники, доступы, 3D-файлы и права на использование.']];

if(LANG!=='ru'){const D=DATA[LANG];SVC.splice(0,SVC.length,...D.SVC);STEPS.splice(0,STEPS.length,...D.STEPS);FAQ.splice(0,FAQ.length,...D.FAQ)}
/* ---------- рендер ---------- */
$('#items').innerHTML=SVC.map((s,i)=>`<article class="item${i?'':' on'}"><h2>${s.h}</h2><div class="tags cap">${s.tags.map(t=>`<span>${t}</span>`).join('')}</div><p>${s.p}</p><ul>${s.l.map(x=>`<li>${x}</li>`).join('')}</ul></article>`).join('');
$('#idx').innerHTML=SVC.map((s,i)=>`<li><button type="button" data-i="${i}" class="${i?'':'on'}"><b>0${i+1}</b>${s.h}</button></li>`).join('');
const mqTxt=U.band.map(t=>`<span>${t}<i></i></span>`).join('');
$('#mq').innerHTML=mqTxt+mqTxt;
$('#rows').innerHTML=STEPS.map((s,i)=>`<li class="row${i?'':' open'}"><button type="button" aria-expanded="${!i}"><span class="n">0${i+1}</span><span class="h">${s.h}</span><span class="t">${s.t}</span><span class="pl"></span></button><div class="bd"><div><div class="bx"><p>${s.p}</p><div><b>${U.stMe}</b>${s.me}</div><div><b>${U.stYou}</b>${s.you}</div><div><b>${U.stRes}</b>${s.res}</div></div></div></div></li>`).join('');
$('#fq').innerHTML=FAQ.map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');
$('#rows').addEventListener('click',e=>{const b=e.target.closest('.row>button');if(!b)return;const r=b.parentElement,o=!r.classList.contains('open');r.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});

/* ---------- прелоадер ---------- */
{const pn=$('#pnum'),t0=performance.now(),dur=RM?100:1500;
 const fin=()=>{$('#pre').classList.add('out');document.body.classList.add('ready')};
 (function tick(t){const k=Math.max(0,Math.min(1,(t-t0)/dur));pn.textContent=Math.round(k*k*(3-2*k)*100);if(k<1)requestAnimationFrame(tick);else fin()})(t0);
 setTimeout(fin,3000);}

/* ---------- плавный скролл и меню ---------- */
let lenis=null;
if(window.Lenis&&!RM){try{lenis=new Lenis({lerp:.09,smoothWheel:true});(function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(0)}catch(_){lenis=null}}
const menu=$('#menu'),burger=$('#burger');
function closeMenu(){menu.classList.remove('open');menu.setAttribute('aria-hidden','true');burger.setAttribute('aria-expanded','false')}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const h=a.getAttribute('href');closeMenu();
  if(/^#(works|case-\d+)$/.test(h))return;
  const el=h.length>1&&document.querySelector(h);if(!el)return;e.preventDefault();
  const wasOpen=!$('#wp').hidden;if(wasOpen){location.hash='';route()}
  setTimeout(()=>{if(lenis)lenis.scrollTo(el,{offset:0,duration:wasOpen?0:1.4,immediate:wasOpen});else el.scrollIntoView({behavior:RM||wasOpen?'auto':'smooth'})},wasOpen?60:0)});
burger.addEventListener('click',()=>{menu.classList.add('open');menu.setAttribute('aria-hidden','false');burger.setAttribute('aria-expanded','true')});
$('#mclose').addEventListener('click',closeMenu);
$('#motion').addEventListener('click',e=>{motion=!motion;e.currentTarget.setAttribute('aria-pressed',motion)});


/* ---------- меняющееся слово ---------- */
{const rot=$('#rot'),W=U.rot;let wi=0;
 if(!RM)setInterval(()=>{if(!motion)return;rot.classList.add('out');
   setTimeout(()=>{wi=(wi+1)%W.length;rot.textContent=W[wi];rot.classList.remove('out');rot.classList.add('pre');void rot.offsetWidth;rot.classList.remove('pre')},450)},2400);}

/* ---------- страница работ ---------- */
const KINDS={site:'Сайты','3d':'3D-модели',bot:'Telegram-боты',ai:'ИИ-агенты'};
const CASES=[
{k:'site',h:'Лендинг студии керамики',c:'Мастерская авторской посуды',d:'Сайт-витрина с каталогом и заявками в Telegram.',task:'У мастерской были только соцсети: заказы терялись в переписке, а каталог было не показать целиком.',sol:'Сделала лендинг с каталогом по коллекциям, формой заказа и уведомлениями в Telegram. Тексты и фото собрали вместе.',res:'Все заказы приходят в одно место, а ссылку на сайт удобно давать в соцсетях и на ярмарках.',st:['Дизайн','Вёрстка','Telegram-уведомления','Аналитика'],v:0},
{k:'3d',h:'3D-витрина для косметики',c:'Бренд уходовой косметики',d:'Модели флаконов с выбором цвета прямо на сайте.',task:'Фотосъёмка каждого нового оттенка выходила долгой и дорогой.',sol:'Смоделировала флаконы, настроила стекло и металл и встроила 3D-витрину с выбором цвета. Из тех же моделей сделала рендеры для карточек.',res:'Новые оттенки появляются на сайте без новой съёмки.',st:['Моделинг','Материалы','Рендеры','Веб-3D'],v:1},
{k:'bot',h:'Бот записи для салона',c:'Салон красоты',d:'Запись к мастеру, напоминания и предоплата.',task:'Администратор тратил полдня на переписку о свободном времени.',sol:'Собрала бота: выбор услуги и мастера, свободные окна из расписания, предоплата и напоминания за день.',res:'Запись идёт круглосуточно, администратор занимается гостями.',st:['Сценарии','Оплата','Расписание','Админка'],v:2},
{k:'ai',h:'ИИ-консультант магазина',c:'Интернет-магазин одежды',d:'Отвечает про размеры и доставку, передаёт сложное менеджеру.',task:'Половина вопросов в чате повторялась: размеры, сроки, возврат.',sol:'Подключила ИИ-агента к базе знаний магазина и таблице размеров. Сложные вопросы он передаёт менеджеру с кратким пересказом.',res:'Типовые вопросы закрываются сразу, менеджеры видят только то, что требует человека.',st:['ИИ-агент','База знаний','Виджет на сайт','CRM'],v:3},
{k:'site',h:'Магазин мебели с конфигуратором',c:'Мебельная мастерская',d:'Каталог, корзина и 3D-конфигуратор кресла.',task:'Покупатели не могли представить кресло в нужной ткани и цвете.',sol:'Сделала магазин с оплатой и 3D-конфигуратором: ткань, цвет ножек и размер меняются в реальном времени.',res:'Покупатель видит своё кресло до заказа, меньше уточнений в переписке.',st:['Магазин','3D-конфигуратор','Оплата','SEO'],v:4},
{k:'3d',h:'Рендеры наушников для маркетплейса',c:'Бренд аудиотехники',d:'Серия рендеров на разных фонах для карточек.',task:'Нужны были одинаковые по стилю карточки для всей линейки.',sol:'Одна модель на всю линейку, цвета меняются материалами. Собрала шаблон сцены и выгрузила серии в нужных размерах.',res:'Единый стиль карточек, новые цвета добавляются за вечер.',st:['Моделинг','Свет','Рендеры','Маркетплейсы'],v:5},
{k:'ai',h:'Агент для входящих заявок',c:'Студия ремонта',d:'Разбирает письма и заявки, заполняет CRM.',task:'Заявки приходили с сайта, почты и мессенджеров, часть терялась.',sol:'ИИ-агент собирает заявки из всех каналов, вытаскивает контакт, адрес и задачу и создаёт карточку в CRM.',res:'Все заявки в одном месте и с одинаковыми полями.',st:['ИИ-агент','Интеграции','CRM','Уведомления'],v:6},
{k:'bot',h:'Бот-каталог с оплатой',c:'Цветочная мастерская',d:'Каталог букетов, корзина и доставка ко времени.',task:'Заказы через личные сообщения было сложно вести в праздники.',sol:'Бот с каталогом, выбором времени доставки, открыткой и оплатой. Заказы падают в таблицу для курьера.',res:'В пиковые дни заказы не теряются и не путаются.',st:['Каталог','Оплата','Таблица заказов','Рассылки'],v:7}];
if(LANG!=='ru'){Object.assign(KINDS,DATA[LANG].KINDS);DATA[LANG].CASES.forEach((c,i)=>CASES[i]&&Object.assign(CASES[i],c))}
/* настоящий кейс: THE MASSAGE (Львів) */
const REAL={k:'site',real:true,url:'https://themassage.lviv.ua',img:['assets/cases/massage-mobile.webp','assets/cases/massage-desk.webp','assets/cases/massage-about.webp'],
ru:{h:'Сайт массажного центра THE MASSAGE',c:'Терапевтический массаж и физическая терапия, Львов',d:'Многостраничный сайт для 2 филиалов с онлайн-записью прямо на сайте.',task:'У центра два филиала во Львове, запись шла через Instagram, Telegram и Bookon. Не было одного места, где клиент видит услуги, цены, специалистов и сразу записывается.',sol:'Сделала сайт с выбором филиала, услугами и ценами, карточками специалистов, абонементами, отзывами из Google, FAQ и картами. Подключила онлайн-запись Bookon прямо на странице, добавила видео на первом экране и акцию недели, которая меняется автоматически. Перенесла сайт на домен клиента и его аккаунты.',res:'Сайт работает на themassage.lviv.ua. Клиент записывается в пару нажатий с телефона, а владелец сам управляет доменом и хостингом.',st:['Дизайн','Вёрстка','Онлайн-запись','Отзывы Google','SEO','Домен и запуск'],tag:'Реальный проект',kind:'Реальный проект',open:'Открыть сайт ↗'},
de:{h:'Website für das Massagezentrum THE MASSAGE',c:'Therapeutische Massage und Physiotherapie, Lwiw',d:'Mehrseitige Website für 2 Standorte mit Online-Terminbuchung direkt auf der Seite.',task:'Das Zentrum hat zwei Standorte in Lwiw, Termine liefen über Instagram, Telegram und Bookon. Es gab keinen Ort, an dem Kunden Leistungen, Preise und Therapeuten sehen und sofort buchen konnten.',sol:'Ich habe eine Website mit Standortwahl, Leistungen und Preisen, Therapeutenprofilen, Abos, Google-Bewertungen, FAQ und Karten gebaut. Die Bookon-Buchung ist direkt eingebunden, dazu ein Video im ersten Bildschirm und ein Wochenangebot, das automatisch wechselt. Die Website läuft auf der Domain und den Konten des Kunden.',res:'Die Website ist unter themassage.lviv.ua online. Kunden buchen mit wenigen Tipps am Handy, der Inhaber verwaltet Domain und Hosting selbst.',st:['Design','Umsetzung','Online-Buchung','Google-Bewertungen','SEO','Domain und Launch'],tag:'Echtes Projekt',kind:'Echtes Projekt',open:'Website öffnen ↗'},
uk:{h:'Сайт масажного центру THE MASSAGE',c:'Терапевтичний масаж і фізична терапія, Львів',d:'Багатосторінковий сайт для 2 філій з онлайн-записом просто на сайті.',task:'У центру дві філії у Львові, запис ішов через Instagram, Telegram і Bookon. Не було одного місця, де клієнт бачить послуги, ціни, фахівців і одразу записується.',sol:'Зробила сайт із вибором філії, послугами й цінами, картками фахівців, абонементами, відгуками з Google, FAQ і картами. Підключила онлайн-запис Bookon просто на сторінці, додала відео на першому екрані й акцію тижня, яка змінюється автоматично. Перенесла сайт на домен клієнта та його акаунти.',res:'Сайт працює на themassage.lviv.ua. Клієнт записується в кілька натискань із телефона, а власник сам керує доменом і хостингом.',st:['Дизайн','Верстка','Онлайн-запис','Відгуки Google','SEO','Домен і запуск'],tag:'Реальний проєкт',kind:'Реальний проєкт',open:'Відкрити сайт ↗'},
en:{h:'Website for THE MASSAGE studio',c:'Therapeutic massage and physical therapy, Lviv',d:'A multi-page website for 2 locations with online booking right on the site.',task:'The studio has two locations in Lviv, and bookings came through Instagram, Telegram and Bookon. There was no single place where clients could see services, prices and therapists and book right away.',sol:'I built a site with location choice, services and prices, therapist profiles, packages, Google reviews, FAQ and maps. Bookon booking is embedded right on the page, plus a video on the first screen and a weekly offer that changes automatically. The site runs on the client’s own domain and accounts.',res:'The site is live at themassage.lviv.ua. Clients book in a few taps from their phone, and the owner manages the domain and hosting himself.',st:['Design','Build','Online booking','Google reviews','SEO','Domain and launch'],tag:'Real project',kind:'Real project',open:'Open the website ↗'}};
CASES.unshift(Object.assign({k:REAL.k,real:true,url:REAL.url,img:REAL.img,v:0},REAL[LANG]||REAL.ru));
const pic=(src,alt)=>`<img src="${src}" alt="${alt}" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover;object-position:top;display:block">`;
const BG=['#5b5bd6','#1b1d22','#c9cbf5','#e0e2e7','#34358c','#b9bccb','#2a2c33','#9a9cf5'];
function cover(k,v,wide){const bg=BG[v%BG.length],dark=['#5b5bd6','#1b1d22','#34358c','#2a2c33'].includes(bg),fg=dark?'#eceef1':'#1b1d22',ac=dark?'#9a9cf5':'#5b5bd6',W=wide?800:400,H=wide?400:300,cx=W/2,cy=H/2;
  let g='';
  if(k==='site')g=`<rect x="${cx-150}" y="${cy-100}" width="300" height="200" rx="8" fill="${dark?'#eceef1':'#fff'}"/><rect x="${cx-150}" y="${cy-100}" width="300" height="22" rx="8" fill="${dark?'#d5d7df':'#e8e9ef'}"/><circle cx="${cx-136}" cy="${cy-89}" r="4" fill="${ac}"/><rect x="${cx-128}" y="${cy-56}" width="140" height="18" rx="3" fill="#1b1d22"/><rect x="${cx-128}" y="${cy-30}" width="110" height="8" rx="4" fill="#b9bccb"/><rect x="${cx-128}" y="${cy-16}" width="90" height="8" rx="4" fill="#b9bccb"/><rect x="${cx-128}" y="${cy+8}" width="70" height="22" rx="11" fill="${ac}"/><ellipse cx="${cx+80}" cy="${cy+10}" rx="48" ry="56" fill="${ac}" opacity=".85"/>${[0,1,2].map(i=>`<rect x="${cx-128+i*88}" y="${cy+50}" width="80" height="34" rx="4" fill="#e0e2e7"/>`).join('')}`;
  if(k==='3d')g=`<defs><linearGradient id="b${v}${W}" x1="0" x2="1"><stop offset="0" stop-color="${ac}"/><stop offset=".55" stop-color="${dark?'#eceef1':'#fff'}" stop-opacity=".9"/><stop offset="1" stop-color="${ac}"/></linearGradient></defs><ellipse cx="${cx}" cy="${cy+104}" rx="90" ry="12" fill="#000" opacity=".18"/><rect x="${cx-58}" y="${cy-40}" width="116" height="142" rx="20" fill="url(#b${v}${W})"/><rect x="${cx-22}" y="${cy-78}" width="44" height="42" rx="6" fill="${fg}"/><rect x="${cx-40}" y="${cy+10}" width="80" height="34" rx="3" fill="${fg}" opacity=".85"/><circle cx="${cx+120}" cy="${cy-60}" r="26" fill="none" stroke="${fg}" stroke-opacity=".35" stroke-dasharray="3 6"/>`;
  if(k==='bot')g=`<rect x="${cx-70}" y="${cy-125}" width="140" height="250" rx="24" fill="#15171c"/><rect x="${cx-60}" y="${cy-112}" width="120" height="224" rx="16" fill="#eceef1"/><rect x="${cx-52}" y="${cy-96}" width="80" height="24" rx="10" fill="#fff"/><rect x="${cx-24}" y="${cy-64}" width="76" height="22" rx="10" fill="#dcdcfb"/><rect x="${cx-52}" y="${cy-34}" width="92" height="40" rx="10" fill="#fff"/><rect x="${cx-8}" y="${cy+14}" width="60" height="22" rx="10" fill="#dcdcfb"/>${[0,1].map(i=>`<rect x="${cx-52+i*54}" y="${cy+64}" width="50" height="30" rx="8" fill="${ac}"/>`).join('')}`;
  if(k==='ai')g=`<circle cx="${cx}" cy="${cy}" r="70" fill="${ac}"/><circle cx="${cx}" cy="${cy}" r="104" fill="none" stroke="${fg}" stroke-opacity=".45" stroke-dasharray="2 8"/><ellipse cx="${cx}" cy="${cy}" rx="140" ry="40" fill="none" stroke="${fg}" stroke-opacity=".5" transform="rotate(-18 ${cx} ${cy})"/><circle cx="${cx-24}" cy="${cy-6}" r="8" fill="${fg}"/><circle cx="${cx+24}" cy="${cy-6}" r="8" fill="${fg}"/><circle cx="${cx+128}" cy="${cy-48}" r="7" fill="${fg}"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><rect width="${W}" height="${H}" fill="${bg}"/>${g}</svg>`}
const flt=$('#flt'),cards=$('#cards');
const counts=k=>CASES.filter(c=>k==='all'||c.k===k).length;
flt.innerHTML=[['all',U.all],...Object.entries(KINDS)].map(([k,n],i)=>`<button type="button" role="tab" data-f="${k}" aria-selected="${!i}">${n}<span>${counts(k)}</span></button>`).join('');
cards.innerHTML=CASES.map((c,i)=>`<a class="card" href="#case-${i+1}" data-k="${c.k}"><div class="cv">${c.img?pic(c.img[0],c.h):cover(c.k,c.v)}</div><div class="meta cap"><span>${KINDS[c.k]}</span><span${c.real?' style="color:var(--acc,#5b5bd6)"':''}>${c.real?c.tag:U.sample}</span></div><h3>${c.h}</h3><p>${c.d}</p></a>`).join('');
flt.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const f=b.dataset.f;
  $$('#flt button').forEach(x=>x.setAttribute('aria-selected',x===b));$$('#cards .card').forEach(c=>c.classList.toggle('hide',f!=='all'&&c.dataset.k!==f))});
function renderCase(n){const c=CASES[n-1];if(!c){location.hash='works';return}const nx=n%CASES.length+1;
  $('#wpCase').innerHTML=`<div class="cap lbl">${KINDS[c.k]}. ${c.real?c.kind:U.sampleCase}</div><h2 style="margin-top:22px">${c.h}</h2><p class="lead2">${c.c}. ${c.d}</p>
  <div class="big">${c.img?pic(c.img[1],c.h):cover(c.k,c.v,true)}</div>${c.url?`<p style="margin:-12px 0 36px"><a class="btn" href="${c.url}" target="_blank" rel="noopener" style="display:inline-block;padding:14px 26px;border-radius:999px;background:#1b1d22;color:#eceef1;text-decoration:none">${c.open}</a></p>`:''}
  <div class="cols"><div><b>${U.task}</b><p>${c.task}</p></div><div><b>${U.sol}</b><p>${c.sol}</p></div><div><b>${U.res}</b><p>${c.res}</p></div></div>
  ${c.real?`<figure style="margin:56px 0 0;border-left:2px solid currentColor;padding-left:22px"><blockquote lang="uk" style="margin:0;font-size:clamp(20px,2vw,28px);line-height:1.35">«Дуже задоволений розробкою сайту для свого бізнесу! Все зробили під мій запит, дуже зручно і гарно ☺️ Рекомендую!»</blockquote><figcaption style="margin-top:12px;color:var(--mute)">Юрій Пилипчук, THE MASSAGE</figcaption></figure>`:""}<div class="gal"><div class="cv">${c.img?pic(c.img[0],c.h):cover(c.k,c.v+3)}</div><div class="cv">${c.img?pic(c.img[2],c.h):cover(c.k,c.v+5)}</div></div>
  <div class="cap" style="color:var(--mute)">${U.stack}</div><div class="stack">${c.st.map(x=>`<span>${x}</span>`).join('')}</div>
  ${c.real?'':`<p class="note" style="margin-top:28px">${U.sampleNote}</p>`}
  <a class="nxt" href="#case-${nx}"><span class="cap" style="color:var(--mute)">${U.next}</span><b>${CASES[nx-1].h}</b></a>`}
const wp=$('#wp'),wpGrid=$('#wpGrid'),wpCase=$('#wpCase'),wpBack=$('#wpBack');
function route(){const h=location.hash.slice(1);
  if(h==='works'||/^case-\d+$/.test(h)){
    if(wp.hidden){wp.hidden=false;document.body.style.overflow='hidden';lenis&&lenis.stop()}
    if(h==='works'){wpCase.hidden=true;wpGrid.hidden=false;wpBack.textContent=U.back}
    else{renderCase(+h.slice(5));wpGrid.hidden=true;wpCase.hidden=false;wpBack.textContent=U.allWorks}
    wp.scrollTop=0}
  else if(!wp.hidden){wp.hidden=true;document.body.style.overflow='';lenis&&lenis.start()}}
wpBack.addEventListener('click',()=>{location.hash=wpCase.hidden?'':'works'});
addEventListener('hashchange',route);route();
addEventListener('keydown',e=>{if(e.key==='Escape'&&!wp.hidden)wpBack.click()});

/* ---------- появления ---------- */
const ioRv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ioRv.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.rv').forEach(el=>ioRv.observe(el));

/* ---------- проявляющийся абзац и витрина ---------- */
const ip=$('#ip');ip.innerHTML=ip.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');
const words=[...ip.children],intro=$('.intro'),irule=$('#irule');
const work=$('#work');work.style.height=(SVC.length*85+100)+'svh';
let active=0,showSvc=null;
function setActive(i){if(i===active)return;active=i;
  $$('.item').forEach((el,j)=>el.classList.toggle('on',j===i));
  $$('#idx button').forEach((b,j)=>b.classList.toggle('on',j===i));
  $('#cnt').textContent=`0${i+1} / 0${SVC.length}`;showSvc&&showSvc(i)}
$('#idx').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,
  y=work.offsetTop+(work.offsetHeight-innerHeight)*((i+.5)/SVC.length);lenis?lenis.scrollTo(y,{duration:1.2}):scrollTo({top:y,behavior:'smooth'})});
function onScroll(){
  $('.head').classList.toggle('solid',scrollY>innerHeight*.85);$('.head').classList.toggle('dk',$('#contact').getBoundingClientRect().top<70);
  {const ab=$('#about').getBoundingClientRect(),ap=Math.max(0,Math.min(1,(innerHeight-ab.top)/(ab.height+innerHeight)));$('#ghost').style.transform=`translateX(${(0.05-ap*0.3)*100}%)`}
  const ir=intro.getBoundingClientRect(),ipr=Math.max(0,Math.min(1,-ir.top/(ir.height-innerHeight)));
  const n=Math.floor(ipr*1.2*words.length);words.forEach((w,j)=>w.classList.toggle('on',j<n));irule.style.setProperty('--p',Math.max(0,Math.min(1,(ipr-.8)*5)));
  const wr=work.getBoundingClientRect(),wp=Math.max(0,Math.min(.9999,-wr.top/(wr.height-innerHeight)));
  $('#wprog').style.setProperty('--p',wp);setActive(Math.floor(wp*SVC.length));
}
addEventListener('scroll',onScroll,{passive:true});
{const fab=$('#fab');addEventListener('scroll',()=>fab.classList.toggle('on',scrollY>innerHeight*.6&&$('#contact').getBoundingClientRect().top>innerHeight*.8),{passive:true})}onScroll();

/* ---------- курсор ---------- */
let mx=-999,my=-999;
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY},{passive:true});
if(FINE){document.body.classList.add('cc');const cur=$('#cur'),cl=$('#curl');let cx=mx,cy=my;
  document.addEventListener('pointerover',e=>{const t=e.target,card=t.closest('.card,.nxt'),btn=!card&&t.closest('a,button,summary,select,input,textarea,label');
    const lab=card?U.cur[0]:btn?'':t.closest('#media')?U.cur[1]:t.closest('.pool')?U.cur[2]:'';
    cl.textContent=lab;cur.classList.toggle('lab',!!lab);cur.classList.toggle('big',!!btn)});
  (function loop(){cx+=(mx-cx)*.2;cy+=(my-cy)*.2;cur.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loop)})();}

/* ---------- чернила: сеточная жидкость на 2D-канвасе ---------- */
function Pool(cv,o){
  const ctx=cv.getContext('2d');let gw=0,gh=0,S=0,N=0,u,v,u0,v0,a,b,a0,b0,cu,img,vis=false,last=null;
  const bg=o.bg,c1=o.c1,c2=o.c2;
  const IX=(i,j)=>i+S*j;
  function init(){const r=cv.getBoundingClientRect();if(!r.width)return;gw=o.res;gh=Math.max(40,Math.min(150,Math.round(gw*r.height/r.width)));
    S=gw+2;N=S*(gh+2);[u,v,u0,v0,a,b,a0,b0,cu]=Array.from({length:9},()=>new Float32Array(N));cv.width=gw;cv.height=gh;img=ctx.createImageData(gw,gh);
    splat(gw/2,gh/2,0,0,gh*.12,0,o.seed*1.6);splat(gw/2+2,gh/2-1,1.2,-.8,gh*.08,1,o.seed)}
  function bnd(t,x){for(let i=1;i<=gw;i++){x[IX(i,0)]=t===2?-x[IX(i,1)]:x[IX(i,1)];x[IX(i,gh+1)]=t===2?-x[IX(i,gh)]:x[IX(i,gh)]}
    for(let j=1;j<=gh;j++){x[IX(0,j)]=t===1?-x[IX(1,j)]:x[IX(1,j)];x[IX(gw+1,j)]=t===1?-x[IX(gw,j)]:x[IX(gw,j)]}}
  function adv(t,d,d0,uu,vv){for(let j=1;j<=gh;j++)for(let i=1;i<=gw;i++){const k=IX(i,j);
      let x=i-uu[k],y=j-vv[k];x=x<.5?.5:x>gw+.5?gw+.5:x;y=y<.5?.5:y>gh+.5?gh+.5:y;
      const i0=x|0,j0=y|0,s1=x-i0,s0=1-s1,t1=y-j0,t0=1-t1,k0=IX(i0,j0);
      d[k]=s0*(t0*d0[k0]+t1*d0[k0+S])+s1*(t0*d0[k0+1]+t1*d0[k0+S+1])}bnd(t,d)}
  function project(){const p=u0,dv=v0;for(let j=1;j<=gh;j++)for(let i=1;i<=gw;i++){const k=IX(i,j);dv[k]=-.5*(u[k+1]-u[k-1]+v[k+S]-v[k-S]);p[k]=0}
    bnd(0,dv);bnd(0,p);for(let it=0;it<14;it++){for(let j=1;j<=gh;j++)for(let i=1;i<=gw;i++){const k=IX(i,j);p[k]=(dv[k]+p[k-1]+p[k+1]+p[k-S]+p[k+S])*.25}bnd(0,p)}
    for(let j=1;j<=gh;j++)for(let i=1;i<=gw;i++){const k=IX(i,j);u[k]-=.5*(p[k+1]-p[k-1]);v[k]-=.5*(p[k+S]-p[k-S])}bnd(1,u);bnd(2,v)}
  function vort(eps){for(let j=1;j<=gh;j++)for(let i=1;i<=gw;i++){const k=IX(i,j);cu[k]=.5*(v[k+1]-v[k-1]-u[k+S]+u[k-S])}
    for(let j=2;j<gh;j++)for(let i=2;i<gw;i++){const k=IX(i,j);let nx=.5*(Math.abs(cu[k+1])-Math.abs(cu[k-1])),ny=.5*(Math.abs(cu[k+S])-Math.abs(cu[k-S]));
      const l=Math.hypot(nx,ny)+1e-5;nx/=l;ny/=l;u[k]+=eps*ny*cu[k];v[k]-=eps*nx*cu[k]}}
  function splat(x,y,dx,dy,r,which,amt){const r2=r*r,R=Math.ceil(r*2);
    for(let j=Math.max(1,(y-R)|0);j<=Math.min(gh,(y+R)|0);j++)for(let i=Math.max(1,(x-R)|0);i<=Math.min(gw,(x+R)|0);i++){
      const w=Math.exp(-((i-x)**2+(j-y)**2)/r2),k=IX(i,j);u[k]+=dx*w;v[k]+=dy*w;if(which===0)a[k]+=amt*w;else b[k]+=amt*w}}
  function step(){vort(o.vort);u0.set(u);v0.set(v);adv(1,u,u0,u0,v0);adv(2,v,v0,u0,v0);project();
    a0.set(a);b0.set(b);adv(0,a,a0,u,v);adv(0,b,b0,u,v);
    for(let k=0;k<N;k++){a[k]*=o.fade;b[k]*=o.fade;u[k]*=.995;v[k]*=.995}}
  function draw(){const d=img.data;let p=0;
    for(let j=1;j<=gh;j++)for(let i=1;i<=gw;i++){const k=IX(i,j);let A=a[k],B=b[k];A=A>1?1:A<0?0:A;B=B>1?1:B<0?0:B;
      const sA=A*(2-A),sB=B*(2-B)*.85;
      for(let c=0;c<3;c++){let col=bg[c]+(c1[c]-bg[c])*sA;col+=(c2[c]-col)*sB;d[p+c]=col}d[p+3]=255;p+=4}
    ctx.putImageData(img,0,0)}
  const host=cv.parentElement;
  host.addEventListener('pointermove',e=>{if(!gw)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*gw,y=(e.clientY-r.top)/r.height*gh;
    if(last){const dx=x-last.x,dy=y-last.y,sp=Math.hypot(dx,dy);if(sp>0&&sp<30)splat(x,y,dx*.9,dy*.9,2.6,Math.random()<o.mix?1:0,Math.min(1.1,sp*.13))}last={x,y}});
  host.addEventListener('pointerleave',()=>last=null);
  host.addEventListener('click',e=>{if(!gw||e.target.closest('a,button'))return;const r=cv.getBoundingClientRect();splat((e.clientX-r.left)/r.width*gw,(e.clientY-r.top)/r.height*gh,0,0,4.2,Math.random()<.5?0:1,2.4)});
  new ResizeObserver(()=>init()).observe(cv);
  new IntersectionObserver(es=>vis=es[0].isIntersecting).observe(cv);
  let tk=0;
  (function loop(){requestAnimationFrame(loop);if(!vis||!gw)return;
    if(motion){tk++;if(tk%90===0){const x=gw*(.2+Math.random()*.6),y=gh*(.25+Math.random()*.5),ang=Math.random()*6.28;splat(x,y,Math.cos(ang)*1.6,Math.sin(ang)*1.6,3,Math.random()<.5?0:1,0)}step()}
    draw()})();
}
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
Pool($('#ink1'),{res:170,bg:hex('#eceef1'),c1:hex('#1b1d22'),c2:hex('#5b5bd6'),fade:.974,vort:.22,mix:.35,seed:2.6});
Pool($('#ink2'),{res:150,bg:hex('#15171c'),c1:hex('#8486f5'),c2:hex('#b9bccb'),fade:.974,vort:.25,mix:.5,seed:1.4});

/* ---------- точечное поле под процессом ---------- */
{const cv=$('#dots'),ctx=cv.getContext('2d'),sec=$('#process');let W=0,H=0,pts=[],vis=false,dpr=1;
 function init(){dpr=Math.min(devicePixelRatio,2);W=sec.clientWidth;H=sec.clientHeight;cv.width=W*dpr;cv.height=H*dpr;pts=[];
   const g=28;for(let y=g/2;y<H;y+=g)for(let x=g/2;x<W;x+=g)pts.push({x,y,ox:0,oy:0})}
 new ResizeObserver(init).observe(sec);new IntersectionObserver(es=>vis=es[0].isIntersecting).observe(sec);
 (function loop(){requestAnimationFrame(loop);if(!vis)return;const r=sec.getBoundingClientRect(),px=mx-r.left,py=my-r.top;
   ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
   for(const p of pts){const dx=p.x-px,dy=p.y-py,d=Math.hypot(dx,dy),R=170;let tx=0,ty=0,k=0;
     if(d<R&&motion){k=1-d/R;tx=dx/(d+.1)*k*k*30;ty=dy/(d+.1)*k*k*30}
     p.ox+=(tx-p.ox)*.12;p.oy+=(ty-p.oy)*.12;
     ctx.fillStyle=k>0?`rgba(${Math.round(27+64*k)},${Math.round(29+62*k)},${Math.round(34+180*k)},${.22+k*.6})`:'rgba(27,29,34,.2)';
     ctx.beginPath();ctx.arc(p.x+p.ox,p.y+p.oy,1.3+k*2.2,0,6.283);ctx.fill()}})();}

/* ---------- созвездие под «обо мне» ---------- */
{const sec=$('#about'),cv=$('#stars'),ctx=cv.getContext('2d');let W=0,H=0,dpr=1,st=[],vis=false;
 function init(){let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
   dpr=Math.min(devicePixelRatio,2);W=sec.clientWidth;H=sec.clientHeight;cv.width=W*dpr;cv.height=H*dpr;
   const n=Math.max(24,Math.round(W*H/24000));st=[];for(let i=0;i<n;i++)st.push({x:rnd()*W,y:rnd()*H,r:.7+rnd()*1.3,p:rnd()*6.28,k:0})}
 new ResizeObserver(init).observe(sec);new IntersectionObserver(es=>vis=es[0].isIntersecting).observe(sec);
 (function loop(t){requestAnimationFrame(loop);if(!vis||!W)return;const r=sec.getBoundingClientRect(),px=mx-r.left,py=my-r.top,tt=motion?t:0;
   ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
   for(const s of st){s.X=s.x+Math.sin(tt*.00025+s.p)*8;s.Y=s.y+Math.cos(tt*.0002+s.p)*6;const d=Math.hypot(s.X-px,s.Y-py),k=Math.max(0,1-d/240);s.k+=(k-s.k)*.1}
   ctx.lineWidth=1;
   for(let i=0;i<st.length;i++)for(let j=i+1;j<st.length;j++){const a=st[i],b=st[j],d=Math.hypot(a.X-b.X,a.Y-b.Y);if(d>150)continue;
     const k=Math.max(a.k,b.k),al=(1-d/150)*(.07+.55*k);ctx.strokeStyle=k>.02?`rgba(91,91,214,${al})`:`rgba(27,29,34,${al})`;ctx.beginPath();ctx.moveTo(a.X,a.Y);ctx.lineTo(b.X,b.Y);ctx.stroke()}
   for(const s of st){ctx.fillStyle=s.k>.02?`rgba(91,91,214,${.35+s.k*.65})`:'rgba(27,29,34,.3)';ctx.beginPath();ctx.arc(s.X,s.Y,s.r+s.k*2.2,0,6.283);ctx.fill()}})(0);}

/* ---------- демо бота ---------- */
const BOT={
start:{a:'Здравствуйте! Я бот Катерины. Помогу понять, что нужно вашему проекту. С чего начнём?',q:[['Хочу сайт','site'],['Нужна 3D-модель','m3d'],['Бот или ИИ-агент','ai']]},
site:{a:'Отлично. Какой сайт нужен?',q:[['Лендинг','land'],['Магазин','shop'],['Пока не знаю','idk']]},
land:{a:'Лендинг обычно собирается за одну-две недели: структура, дизайн, тексты, заявки в Telegram. Записать вас на бесплатную консультацию?',q:[['Да, запишите','book'],['В начало','start']]},
shop:{a:'Магазин с каталогом, корзиной и оплатой. Можно добавить 3D-витрину, чтобы товар крутили прямо на сайте. Записать на консультацию?',q:[['Да, запишите','book'],['В начало','start']]},
idk:{a:'Это нормально! Опишите бизнес в паре сообщений, и я подскажу, что даст больше заявок именно вам.',q:[['Написать Катерине','book'],['В начало','start']]},
m3d:{a:'Пришлите фото товара с нескольких сторон и размеры. Модель пригодится для сайта, рекламы и маркетплейсов.',q:[['Как отправить фото?','photo'],['Записаться','book']]},
photo:{a:'Прямо сюда, в чат. Бот сохранит файлы и передаст Катерине вместе с заявкой.',q:[['Записаться','book'],['В начало','start']]},
ai:{a:'Бот ведёт по понятным сценариям: запись, заказ, оплата. ИИ-агент понимает свободный текст и отвечает по вашей базе знаний. Часто их соединяют.',q:[['Хочу оба','book'],['В начало','start']]},
book:{a:'Готово! В настоящем боте здесь появится календарь со свободным временем, а заявка уйдёт Катерине. Спасибо, что попробовали.',q:[['Пройти заново','start']]}};
if(LANG!=='ru')Object.assign(BOT,DATA[LANG].BOT);
const msgs=$('#msgs'),quick=$('#quick');
function say(t,me){const d=document.createElement('div');d.className='m'+(me?' me':'');d.textContent=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d}
function go(k,label){if(k==='start'&&label)msgs.innerHTML='';else if(label)say(label,true);quick.innerHTML='';
  const ty=say('печатает…');ty.classList.add('typing');
  setTimeout(()=>{ty.remove();const n=BOT[k];say(n.a);quick.innerHTML=n.q.map(([l,v])=>`<button type="button" data-k="${v}">${l}</button>`).join('')},RM?50:650)}
quick.addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(b.dataset.k,b.textContent)});
{let started=false;const io=new IntersectionObserver(es=>{if(es[0].isIntersecting&&!started){started=true;go('start');io.disconnect()}});io.observe(msgs)}

/* ---------- форма и копирование ---------- */
async function copy(txt,btn){try{await navigator.clipboard.writeText(txt);btn.textContent=U.copied}catch(_){btn.textContent=U.copyManual}}
$('#form').addEventListener('submit',e=>{e.preventDefault();const n=$('#f-name').value.trim(),c=$('#f-contact').value.trim();
  if(!n||!c){$('#err').textContent=!n?U.errName:U.errContact;(!n?$('#f-name'):$('#f-contact')).focus();return}
  const txt=`${U.greet}\n${U.me} ${n}.\n${U.svc}: ${$('#f-svc').value}\n${U.contact}: ${c}\n${$('#f-msg').value.trim()}`.trim();
  $('#err').textContent='';$('#out').textContent=txt;
  $('#wa').href='https://wa.me/4917675906606?text='+encodeURIComponent(txt);
  $('#ml').href='mailto:oderikgama@gmail.com?subject='+encodeURIComponent(U.subj)+'&body='+encodeURIComponent(txt);
  $('#done').classList.add('show')});
$('#copy').addEventListener('click',e=>copy($('#out').textContent,e.currentTarget,'Скопировано'));
$('#tp').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$('#f-svc').value=b.dataset.s;const el=$('#request');
  if(lenis)lenis.scrollTo(el,{duration:1.4,onComplete:()=>$('#f-name').focus({preventScroll:true})});else{el.scrollIntoView({behavior:RM?'auto':'smooth'});setTimeout(()=>$('#f-name').focus({preventScroll:true}),700)}});
$$('[data-copy]').forEach(b=>b.addEventListener('click',()=>copy(b.dataset.copy,b,'Скопировано')));

/* ---------- 3D ---------- */
if(!window.THREE){$('#chips').innerHTML=`<span class="cap">${U.err3d}</span>`;return}
const T=THREE;
const ctex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t};
const shadowTex=ctex(256,256,g=>{const r=g.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,'rgba(8,9,14,.6)');r.addColorStop(1,'rgba(8,9,14,0)');g.fillStyle=r;g.fillRect(0,0,256,256)});
const fabric=ctex(256,256,g=>{g.fillStyle='#fff';g.fillRect(0,0,256,256);g.fillStyle='#000';for(let y=0;y<256;y+=8)for(let x=(y/8)%2*4;x<256;x+=8){g.beginPath();g.arc(x,y,2.2,0,7);g.fill()}});
fabric.wrapS=fabric.wrapT=T.RepeatWrapping;fabric.repeat.set(6,4);
const noise=ctex(256,256,g=>{const d=g.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){const v=128+(Math.random()-.5)*90;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0)});
noise.wrapS=noise.wrapT=T.RepeatWrapping;noise.repeat.set(3,3);
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();g.fill()};
const siteTex=ctex(512,320,g=>{g.fillStyle='#eceef1';g.fillRect(0,0,512,320);g.fillStyle='#1b1d22';g.font='300 54px Onest, sans-serif';g.fillText(U.tex.site,28,150);
  g.font='500 13px Onest, sans-serif';g.fillText(U.tex.nav,270,34);g.fillText(U.tex.brand,28,34);
  g.fillStyle='#34358c';g.beginPath();g.ellipse(410,190,70,80,.3,0,7);g.fill();g.fillStyle='#5b5bd6';rr(g,28,186,170,40,20);g.fillStyle='#eceef1';g.fillText(U.tex.cta,50,211);
  g.fillStyle='rgba(27,29,34,.18)';for(let i=0;i<3;i++)g.fillRect(28+i*160,262,140,40)});
const chatTex=ctex(256,512,g=>{g.fillStyle='#eceef1';g.fillRect(0,0,256,512);g.fillStyle='#fff';g.fillRect(0,0,256,56);g.fillStyle='#5b5bd6';g.beginPath();g.arc(30,28,16,0,7);g.fill();
  g.fillStyle='#1b1d22';g.font='600 16px Onest, sans-serif';g.fillText(U.tex.bot,56,34);
  g.fillStyle='#fff';rr(g,14,76,170,54,12);rr(g,14,198,190,72,12);rr(g,14,338,160,54,12);
  g.fillStyle='#dcdcfb';rr(g,90,146,152,36,12);rr(g,120,286,122,36,12);
  g.fillStyle='#ecebfb';[0,1,2].forEach(i=>rr(g,14+i*79,446,72,44,10))});

const V=(x,y)=>new T.Vector2(x,y);
const std=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.45,metalness:0},o));
const phys=(c,o={})=>new T.MeshPhysicalMaterial(Object.assign({color:c,roughness:.25,clearcoat:1,clearcoatRoughness:.15},o));
const brass=()=>std('#c5c9d4',{metalness:1,roughness:.3});
const M=(geo,mat,f)=>{const m=new T.Mesh(geo,mat);f&&f(m);return m};
const PAL=['#5b5bd6','#b9bccb','#eceef1','#2a2c33','#9a9cf5'];

const PRODUCTS=[
{n:'Флакон',b(c){const g=new T.Group(),body=phys(c,{transparent:true,opacity:.9,roughness:.08});
  g.add(M(new T.LatheGeometry([V(0,0),V(.62,0),V(.72,.06),V(.76,.3),V(.76,1.25),V(.7,1.42),V(.4,1.56),V(.24,1.62),V(.24,1.8),V(0,1.8)],96),body));
  g.add(M(new T.CylinderGeometry(.34,.36,.62,64),brass(),m=>m.position.y=2.1));
  g.add(M(new T.BoxGeometry(.9,.42,.02),std('#1b1d22',{roughness:.6}),m=>m.position.set(0,.78,.77)));return [g,[body]]}},
{n:'Наушники',b(c){const g=new T.Group(),sh=phys(c,{roughness:.35}),pad=std('#26272d',{roughness:.95,bumpMap:noise,bumpScale:.02});
  g.add(M(new T.TorusGeometry(1.08,.09,20,96,Math.PI),sh,m=>m.position.y=1.15));
  for(const s of [-1,1]){g.add(M(new T.CylinderGeometry(.5,.5,.34,64),sh,m=>{m.rotation.z=Math.PI/2;m.position.set(s*1.12,.55,0)}));
    g.add(M(new T.TorusGeometry(.36,.13,24,64),pad,m=>{m.rotation.y=Math.PI/2;m.position.set(s*.93,.55,0)}));
    g.add(M(new T.CylinderGeometry(.04,.04,.6,16),brass(),m=>m.position.set(s*1.12,1.0,0)))}return [g,[sh]]}},
{n:'Колонка',b(c){const g=new T.Group(),f=std(c,{roughness:.9,bumpMap:fabric,bumpScale:.05});
  g.add(M(new T.CylinderGeometry(.78,.78,2,96,1,true),f,m=>m.position.y=1));
  g.add(M(new T.CylinderGeometry(.8,.8,.12,96),std('#1b1d22',{roughness:.3}),m=>m.position.y=2.04));
  g.add(M(new T.CylinderGeometry(.8,.76,.1,96),std('#1b1d22',{roughness:.3}),m=>m.position.y=.02));
  g.add(M(new T.TorusGeometry(.52,.035,16,96),std('#8486f5',{emissive:'#8486f5',emissiveIntensity:.9}),m=>{m.rotation.x=Math.PI/2;m.position.y=2.11}));return [g,[f]]}},
{n:'Кружка',b(c){const g=new T.Group(),cer=phys(c,{roughness:.3});
  g.add(M(new T.LatheGeometry([V(0,0),V(.66,0),V(.72,.05),V(.78,1.55),V(.72,1.58),V(.68,.14),V(0,.14)],96),cer));
  g.add(M(new T.TorusGeometry(.4,.09,20,48,Math.PI),cer,m=>{m.rotation.z=-Math.PI/2;m.position.set(.74,.8,0)}));
  g.add(M(new T.CircleGeometry(.68,64),std('#4a3121',{roughness:.15}),m=>{m.rotation.x=-Math.PI/2;m.position.y=1.32}));return [g,[cer]]}}];

const BUILD={
laptop(c){const g=new T.Group(),al=std(c,{metalness:.55,roughness:.35});
  g.add(M(new T.BoxGeometry(2.6,.09,1.7),al,m=>m.position.y=.045));
  g.add(M(new T.PlaneGeometry(2.2,.9),std('#1b1d22',{roughness:.8}),m=>{m.rotation.x=-Math.PI/2;m.position.set(0,.092,-.2)}));
  const lid=new T.Group();lid.position.set(0,.09,-.85);lid.rotation.x=-.18;
  lid.add(M(new T.BoxGeometry(2.6,1.65,.06),al,m=>m.position.set(0,.825,0)));
  lid.add(M(new T.PlaneGeometry(2.42,1.5),new T.MeshBasicMaterial({map:siteTex}),m=>m.position.set(0,.84,.032)));
  g.add(lid);return [g,[al]]},
phone(c){const g=new T.Group(),body=phys(c,{roughness:.3});
  g.add(M(new T.BoxGeometry(1.15,2.3,.13),body,m=>m.position.y=1.15));
  g.add(M(new T.PlaneGeometry(1.03,2.12),new T.MeshBasicMaterial({map:chatTex}),m=>m.position.set(0,1.15,.066)));
  g.add(M(new T.CylinderGeometry(.11,.11,.03,32),std('#1b1d22'),m=>{m.rotation.x=Math.PI/2;m.position.set(-.3,1.95,-.075)}));
  return [g,[body]]},
orb(c){const g=new T.Group(),geo=new T.IcosahedronGeometry(1,4),base=geo.attributes.position.array.slice(),mat=std(c,{roughness:.35,flatShading:true});
  g.add(M(geo,mat,m=>m.position.y=1.2));
  g.add(M(new T.TorusGeometry(1.45,.012,8,160),brass(),m=>{m.position.y=1.2;m.rotation.x=1.2}));
  const sats=[0,1,2].map(()=>{const s=M(new T.SphereGeometry(.08,24,16),brass());g.add(s);return s});
  const tk=t=>{const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=base[i*3],y=base[i*3+1],z=base[i*3+2],
      k=1+.08*Math.sin(x*3+t*1.6)*Math.cos(y*3+t*1.1)+.05*Math.sin(z*4+t*2);p.array[i*3]=x*k;p.array[i*3+1]=y*k;p.array[i*3+2]=z*k}
    p.needsUpdate=true;geo.computeVertexNormals();
    sats.forEach((s,i)=>{const a=t*.7+i*2.09;s.position.set(Math.cos(a)*1.45,1.2+Math.sin(a)*1.45*Math.cos(1.2),Math.sin(a)*1.45*Math.sin(1.2))})};
  return [g,[mat],tk]},
gears(c){const g=new T.Group(),m1=std(c,{metalness:.7,roughness:.3}),hub=std('#1b1d22');
  const gear=(r,n,th)=>{const gg=new T.Group();gg.add(M(new T.CylinderGeometry(r,r,th,64),m1));
    gg.add(M(new T.CylinderGeometry(r*.3,r*.3,th+.04,32),hub));
    for(let i=0;i<n;i++){const a=i/n*6.283;gg.add(M(new T.BoxGeometry(.18,th,.22),m1,m=>{m.position.set(Math.cos(a)*(r+.08),0,Math.sin(a)*(r+.08));m.rotation.y=-a}))}
    const w=new T.Group();gg.rotation.x=Math.PI/2;w.add(gg);return [w,gg]};
  const [a,ai]=gear(.8,14,.25),[b,bi]=gear(.5,9,.25);a.position.set(-.45,1.3,0);b.position.set(.88,.62,0);g.add(a,b);
  const tk=t=>{ai.rotation.y=t*.5;bi.rotation.y=-t*.5*14/9+.2};return [g,[m1],tk]}};

const media=$('#media'),cvS=$('#solid'),cvW=$('#wire'),lens=$('#lens');
let rS,rW;try{rS=new T.WebGLRenderer({canvas:cvS,antialias:true,alpha:true});rW=new T.WebGLRenderer({canvas:cvW,antialias:true})}catch(_){$('#chips').innerHTML=`<span class="cap">${U.errGl}</span>`;return}
[rS,rW].forEach(r=>{r.setPixelRatio(Math.min(devicePixelRatio,2));r.outputEncoding=T.sRGBEncoding});
rS.toneMapping=T.ACESFilmicToneMapping;rS.toneMappingExposure=1.1;rW.setClearColor('#101118',1);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,100);
scene.add(new T.HemisphereLight('#f4f5ff','#5b5bd6',.85));
const key=new T.DirectionalLight('#f4f5ff',1.5);key.position.set(3,5,4);scene.add(key);
const rim=new T.DirectionalLight('#9a9cf5',1.3);rim.position.set(-4,2,-3);scene.add(rim);
const shadow=M(new T.PlaneGeometry(4.4,4.4),new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false}),m=>m.rotation.x=-Math.PI/2);scene.add(shadow);
const grid=new T.GridHelper(8,24,'#c5c9d4','#5b5bd6');grid.visible=false;scene.add(grid);
const wireMat=new T.MeshBasicMaterial({color:'#c9cbf5',wireframe:true,transparent:true,opacity:.7});
const pivot=new T.Group();scene.add(pivot);
let mats=[],tick=null,prod=0,colIdx=0,appear=1;
function build(i){
  const kind=SVC[i].m,c=PAL[colIdx];
  const [g,m,tk]=kind==='product'?PRODUCTS[prod].b(c):BUILD[kind](c);mats=m;tick=tk||null;pivot.clear();
  if(tick)tick(0);
  const box=new T.Box3().setFromObject(g),sz=box.getSize(new T.Vector3()),s=2.5/Math.max(sz.y,sz.x*.85,sz.z*.85);
  g.scale.setScalar(s);g.position.y=-box.min.y*s;pivot.add(g);appear=0;
  $('#chips').innerHTML=kind==='product'?PRODUCTS.map((p,j)=>`<button type="button" data-p="${j}" aria-pressed="${j===prod}">${p.n}</button>`).join(''):'';
  $('#sw').innerHTML=PAL.map((c,j)=>`<button type="button" style="--c:${c}" aria-label="${U.color} ${j+1}" aria-pressed="${j===colIdx}" data-c="${j}"></button>`).join('');
}
showSvc=build;
$('#chips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;prod=+b.dataset.p;build(active)});
$('#sw').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;colIdx=+b.dataset.c;mats.forEach(m=>m.color.set(PAL[colIdx]));
  $$('#sw button').forEach(x=>x.setAttribute('aria-pressed',x===b))});

function size(){const W=media.clientWidth,H=media.clientHeight;if(!W||!H)return;[rS,rW].forEach(r=>r.setSize(W,H,false));cam.aspect=W/H;
  cam.fov=W/H<1?42:30;cam.position.set(0,2.1,7.6);cam.lookAt(0,1.15,0);cam.updateProjectionMatrix()}
new ResizeObserver(size).observe(media);

let rotY=.5,vel=.004,drag=null,lensOn=false,xray=false;
media.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;drag={x:e.clientX}});
addEventListener('pointerup',()=>drag=null);
media.addEventListener('pointermove',e=>{const r=media.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  if(e.pointerType==='mouse'){media.style.setProperty('--lx',x+'px');media.style.setProperty('--ly',y+'px');media.style.setProperty('--lr','105px');
    lens.style.left=x+'px';lens.style.top=y+'px';lens.style.width=lens.style.height='210px';lensOn=true}
  if(drag){const dx=e.clientX-drag.x;rotY+=dx*.01;vel=dx*.002;drag.x=e.clientX}});
media.addEventListener('pointerleave',()=>{media.style.setProperty('--lr','0px');lens.style.width=lens.style.height='0px';lensOn=false});
$('#xbtn').addEventListener('click',()=>{xray=!xray;media.classList.toggle('xray',xray);$('#xbtn').setAttribute('aria-pressed',xray)});

let mVis=false;new IntersectionObserver(es=>mVis=es[0].isIntersecting).observe(media);
function frame(t){requestAnimationFrame(frame);if(!mVis)return;const s=t/1000;
  if(!drag){rotY+=vel;vel+=((motion?.004:0)-vel)*.03}
  appear+=(1-appear)*.08;pivot.scale.setScalar(.85+.15*appear);pivot.rotation.y=rotY-(1-appear)*.8;
  pivot.position.y=motion?Math.sin(s*1.2)*.05:0;if(tick&&motion)tick(s);
  rS.render(scene,cam);
  if(lensOn||xray){scene.overrideMaterial=wireMat;shadow.visible=false;grid.visible=true;rW.render(scene,cam);scene.overrideMaterial=null;shadow.visible=true;grid.visible=false}}
PRODUCTS.forEach((p,i)=>p.n=U.prod[i]);
build(0);requestAnimationFrame(frame);

})();
