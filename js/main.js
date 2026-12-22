/* Fumble website: menu, trade example, merch slider and language switch. */
(function () {
  'use strict';

  // English is in the HTML. This is the Dutch version of every data-i18n key.
  const NL = {
    skip: "Naar de inhoud",
    nav1: "Over ons",
    nav2: "Zo werkt het",
    nav3: "Lid worden",
    nav4: "Merch",
    nav5: "Vragen",
    menu: "Menu",
    app: "Open de app",
    h1: "Minder struikelen, meer leren",
    intro: "Fumble is een studentenclub waar leden elkaar helpen bij het leren. We delen notities of ruilen studietaken in een eenvoudig systeem. Zo wordt studeren makkelijker en blijft het eerlijk.",
    see: "Bekijk hoe ruilen werkt",
    about: "Zo helpt Fumble studenten vooruit",
    aboutp: "Met Fumble ruilen studenten hulp: notities, bijles of studietaken. Leden bieden aan wat ze kunnen en stellen voorwaarden, anderen aanvaarden een ruil die bij hen past. Zo leer je samen, deel je wat je kan en steun je elkaar het hele semester.",
    s1: "Tevreden gebruikers",
    s2: "Sneller hulp",
    s3: "Actieve studenten",
    how: "Zo werkt de Fumble-app",
    howp: "Zet online wat je kan aanbieden of wat je nodig hebt, stel je voorwaarden en ruil met medestudenten. Elke geslaagde ruil levert reputatiepunten op, zodat anderen je vertrouwen.",
    try: "Probeer het: stel je eigen ruil samen",
    offer: "Ik kan helpen met",
    need: "Ik heb hulp nodig bij",
    o1: "Lesnotities",
    o2: "Statistiek",
    o3: "Nalezen",
    n1: "Webdesign",
    n2: "Frans",
    n3: "Examenplanning",
    youoffer: "Jij biedt",
    youget: "Jij krijgt",
    accept: "Aanvaard de ruil",
    done: "Ruil aanvaard: +10 reputatie",
    example: "Een voorbeeld van het idee, geen echte studenten of punten.",
    merch: "Ontdek de merch van Fumble",
    merchp: "Met onze merch toon je bij welke club je hoort. Elk stuk is ontworpen voor studenten die graag samen leren.",
    m1: "Notitieboek",
    m1p: "Een lege plek voor notities, ideeën en je volgende ruil.",
    m2: "Pen",
    m2p: "Schrijft vlot, ziet er strak uit en is er altijd bij in de les.",
    m3: "Squishy",
    m3p: "Knijp de stress weg en blijf scherp tijdens lange studiedagen.",
    m4: "T-shirt",
    m4p: "100% katoen met het clublogo op de voorkant.",
    prev: "Vorige items",
    next: "Volgende items",
    shop: "Naar de shop",
    join: "Begin bij Fumble",
    joinp: "Lid worden van Fumble is eenvoudig en gratis. Meld je aan met je schoolaccount, maak je profiel en begin met hulp delen of vragen.",
    events: "Kom naar een studie-event",
    faq: "Antwoord op je vragen",
    q1: "Wat is Fumble en hoe werkt het?",
    a1: "Een studentenclub met een app. Je zet online wat je kan aanbieden of nodig hebt, stelt je voorwaarden en ruilt met andere leden.",
    q2: "Welke taken of hulp kan je ruilen op Fumble?",
    a2: "Notities, bijles en studietaken. Leden bepalen zelf wat ze aanbieden en onder welke voorwaarden.",
    q3: "Hoe houdt Fumble het eerlijk?",
    a3: "Bij Fumble leer je van elkaar, je dient geen werk van iemand anders in. Reputatiepunten tonen wie eerlijk ruilt.",
    q4: "Moet ik betalen voor het platform?",
    a4: "Nee, lid worden is gratis.",
    q5: "Kan ik meedoen als ik niet op de school zit?",
    a5: "Voorlopig niet. Je hebt een schoolaccount nodig om je aan te melden.",
    foot: "Studentenproject van Pixel & Code, groep 4 (Lab 1). Fumble is een fictieve club.",
    explore: "Ontdek",
    lang: "Taal"
  };
  const EN = {};
  document.querySelectorAll('[data-i18n]').forEach((el) => { EN[el.dataset.i18n] = el.textContent; });
  document.querySelectorAll('[data-i18n-label]').forEach((el) => { EN[el.dataset.i18nLabel] = el.getAttribute('aria-label'); });
  EN.done = 'Trade accepted: +10 reputation';

  let texts = EN;
  let accepted = false;

  function store(value) {
    try {
      if (value) localStorage.setItem('fumble-lang', value);
      return localStorage.getItem('fumble-lang');
    } catch (e) { return value || null; }
  }

  // Trade example
  const trade = document.querySelector('[data-trade]');
  const result = document.querySelector('[data-result]');
  function drawTrade() {
    const data = new FormData(trade);
    ['offer', 'need'].forEach((name) => {
      trade.querySelector('[data-out="' + name + '"]').textContent = texts[data.get(name)];
    });
    result.textContent = accepted ? texts.done : '';
    trade.classList.toggle('accepted', accepted);
  }
  trade.addEventListener('change', () => { accepted = false; drawTrade(); });
  trade.addEventListener('submit', (e) => { e.preventDefault(); accepted = true; drawTrade(); });

  // Language
  function setLanguage(lang) {
    texts = lang === 'nl' ? NL : EN;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = texts[el.dataset.i18n]; });
    document.querySelectorAll('[data-i18n-label]').forEach((el) => { el.setAttribute('aria-label', texts[el.dataset.i18nLabel]); });
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    drawTrade();
  }
  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => {
    store(b.dataset.lang);
    setLanguage(b.dataset.lang);
  }));
  setLanguage(store() === 'nl' ? 'nl' : 'en');

  // Menu on small screens
  const button = document.querySelector('[data-menu]');
  const menu = document.getElementById('menu');
  function toggleMenu(open) {
    button.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('open', open);
  }
  button.addEventListener('click', () => toggleMenu(button.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) toggleMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') { toggleMenu(false); button.focus(); }
  });

  // Merch slider
  const rail = document.querySelector('[data-rail]');
  const steps = document.querySelectorAll('[data-step]');
  function drawSteps() {
    steps.forEach((b) => {
      b.disabled = b.dataset.step === '-1' ? rail.scrollLeft < 4 : rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 4;
    });
  }
  steps.forEach((b) => b.addEventListener('click', () => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    rail.scrollBy({ left: Number(b.dataset.step) * rail.firstElementChild.offsetWidth, behavior: calm ? 'auto' : 'smooth' });
  }));
  rail.addEventListener('scroll', drawSteps, { passive: true });
  addEventListener('resize', drawSteps);
  drawSteps();
})();
