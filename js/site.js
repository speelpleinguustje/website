// Vanilla JavaScript: original site data and decision logic, no frameworks.
const inschrijvingenOpen = false;

class Component {
  props = { status: "afgerond", formVrijwilligers: "", formJobstudenten: "https://docs.google.com/forms/d/e/1FAIpQLSdb01nwvJUAFi8FPJzooMYMgLxGKt-Q92pD0YsfhHsfatEQzw/viewform?usp=header", formMonitorstatuut: "https://docs.google.com/forms/d/e/1FAIpQLSeWSXdzpwoJvf00DYk-O71hROn1I_KKhr6JSfR6aOarOjxOCw/viewform?usp=header", formHoofdanimatoren: "" };
  setState(update) { Object.assign(this.state, typeof update === "function" ? update(this.state) : update); window.renderSite(); }
  state = { open: 0, role: 'vrij', showAll: false, node: 'q1', hist: [] };
  qNodes = {
    q1: { seg: [['Word of ben je '], ['minstens 16 jaar', 1], [' in het jaar van de vakantie waarin je wilt staan?']], ja: 'q2', nee: 'deelnemer' },
    q2: { seg: [['Werk je al als '], ['reguliere werknemer', 1], [' (dus niet als jobstudent), ben je '], ['minstens 18 jaar', 1], [' en heb je '], ['relevante ervaring', 1], [' met kinderen (door je job, attest, ervaring, ...)?']], ja: 'mon', nee: 'q3' },
    q3: { seg: [['Word of ben je '], ['minstens 18 jaar', 1], [' in het jaar van de vakantie waarin je wilt staan en ben je nog '], ['leerling/student', 1], ['?']], ja: 'q4', nee: 'vrij' },
    q4: { seg: [['Heb je een '], ['attest', 1], [' van animator, hoofdanimator of instructor? (Volledige cursus + stage afgerond)']], ja: 'job', nee: 'q5' },
    q5: { seg: [['Zit je in een '], ['jeugdbeweging', 1], [' of heb je '], ['aanzienlijke (en aantoonbare) ervaring', 1], [' in het jeugdwerk?']], ja: 'job', nee: 'q6' },
    q6: { seg: [['Volg je een '], ['didactische of pedagogische opleiding', 1], [' (leerkracht, ortho, sociaal werk, ...)?']], ja: 'job', nee: 'vrij' }
  };
  qResults = {
    deelnemer: { title: 'Je bent nog welkom op het speelplein als deelnemer!', text: 'Animator worden kan vanaf het jaar waarin je 16 jaar wordt.', role: '' },
    mon: { title: 'Monitorstatuut (18+)', text: 'Je kan als (hoofd)animator staan via het monitorstatuut. Je krijgt +/-90% van het jobstudentenloon.', role: 'mon' },
    vrij: { title: 'Vrijwilliger (16+)', text: 'Je kan aan de slag als animator (vrijwilliger). Er is geen ervaring vereist.', role: 'vrij' },
    job: { title: 'Jobstudent (18+)', text: 'Je kan solliciteren als animator (jobstudent). Of je deze rol kan opnemen, komt ter sprake in het sollicitatiegesprek.', role: 'job' }
  };
  answer(k) { this.setState(s => ({ hist: [...s.hist, s.node], node: this.qNodes[s.node][k] })); }
  docs = [
    { letter: 'A', title: 'Motivatiebrief', body: 'Gevraagde staat in de jobstudentenfiche.' },
    { letter: 'B', title: 'CV', body: 'Nog geen CV? Maak er eentje via deze site bijvoorbeeld.', href: 'https://app.flowcv.io', linkLabel: 'flowcv.io' },
    { letter: 'C', title: 'De voorwaarde + bewijs', body: 'Toon aan dat je aan 1 van de beschreven voorwaarden voldoet. In het geval van een animatorencursus kan je gewoon je KAVO-ID doorgeven. Bjarne kan je traject dan opvragen.', href: 'https://kavo.vlaanderen.be/', linkLabel: 'KAVO' },
    { letter: 'D', title: 'Uittreksel strafregister (contact met minderjarigen en jongeren)', body: 'Log in met Itsme of ID-kaart, zoek naar "uittreksel uit het strafregister" en selecteer jezelf. Duid je stad aan en kies bij Stad Geraardsbergen het type "contact met minderjarigen en jongeren" (Artikel 596.2). Check of je een bevestigingsmail krijgt.', href: 'https://www.burgerprofiel.be/attesten', linkLabel: 'Burgerprofiel' },
    { letter: 'E', title: 'Student@work-attest', body: 'Download hier je attest.', href: 'https://studentatwork.socialsecurity.be/StudentHome.do', linkLabel: 'Student@work' }
  ];
  tasks = ['Activiteiten spelen met de kinderen', 'Meespelen met de kinderen', 'Oogje in het zeil houden', 'Kinderen verzorgen', 'Ruzies tussen kinderen oplossen', 'Activiteiten voorbereiden', 'Opruimen', 'Evaluatie van de dag'];
  faqData = [
    ['Ik vind bepaalde documenten niet.', 'Alle documenten staan in de checklist hierboven: motivatiebrief, CV, de voorwaarde + bewijs, uittreksel uit het strafregister en je Student@work-attest.'],
    ['Wie moet ik contacteren bij problemen?', 'Contacteer de jeugddienst (gegevens onderaan de pagina). Tip: Stel een vraag met een vraagteken, anders denkt Bjarne dat hij niet moet antwoorden 🙃.'],
    ['Ik word pas na de zomer 16 jaar, is dit een probleem?', 'Dit is geen probleem zolang je dit jaar 16 jaar wordt (voor 31 december).'],
    ['Hoe join ik de Discord?', 'Via de knop "Join de Discord" bovenaan de pagina. Hier verspreiden we alle concrete informatie. We geven je zo snel mogelijk toegang na het joinen.'],
    ['Waar vind ik alle officiële info?', 'Op de website van Stad Geraardsbergen. Je kan dit vinden via de link bij "Info & contact" onderaan de pagina.'],
    ['Ik heb alles ingediend, wanneer krijg ik bevestiging?', 'Join zeker onze Discord om up-to-date te blijven van alles. Het kan soms even duren voordat je bevestiging via mail krijgt. Bij twijfel kan je langsgaan bij de Jeugddienst. Tip: Stel een vraag met een vraagteken, anders denkt Bjarne dat hij niet moet antwoorden 🙃.'],
    ["Wanneer krijg ik m'n loon?", 'Jobstudenten krijgen dit meestal op de 16e van de volgende maand. Bij vrijwilligers kan het soms wat langer duren...'],
    ['Sta ik alle weken die ik doorgaf?', 'Bjarne probeert ieder jaar de moeilijke puzzel te maken. De ene keer sta je vaker dan de andere keer.'],
    ['Doen we enkel dingen in de zomer?', 'Nee, doorheen het jaar doen we ook verschillende activiteiten. Probeer hierbij zoveel mogelijk aanwezig te zijn! Meer info vind je in de Discord.'],
    ['Ik heb nog geen antwoord gekregen.', 'Ga eens langs bij de Jeugddienst en zij zullen je verderhelpen! Tip: Stel een vraag met een vraagteken, anders denkt Bjarne dat hij niet moet antwoorden 🙃.'],
    ['Kan ik mijn stage hier doen?', 'Ja! Vermeld dit zeker in je mails!'],
    ['Is er plaats voor co-animatoren?', 'Jazeker! Ook co-animatoren zijn welkom op ons inclusief speelplein. Vermeld dit zeker in je mail en vraag eventueel een gesprek aan bij de Jeugddienst. Zij zullen je met alle plezier begeleiden.'],
    ['Krijg ik sowieso mijn opgegeven pleinen?', 'We houden zoveel mogelijk rekening met je pleinvoorkeur. Probeer ze zeker eens allemaal! Hoe kan je iets niet leuk vinden als je het niet hebt geprobeerd 🙃?'],
    ['Wat type ik in de mails?', 'Type een tekst die samenhangt met je doel. Solliciteer je bij de personeelsdienst, type dan een mail die aan deze stijl voldoet. Weet je niet hoe dit moet? Zoek hier dan over op. Tip: Stel een vraag met een vraagteken, anders denkt Bjarne dat hij niet moet antwoorden 🙃.'],
    ['Zijn het moniweekend en de opbouw verplicht?', 'Nee, maar we kijken wel wie inzet toont door mee te gaan op externe activiteiten. Laat zeker weten of je er wel/niet bij kan zijn.'],
    ['Ik ben niet zeker wanneer ik kan in de paas/zomer.', 'Dat is niet erg. Je kunt na de paasvakantie je zomerweken doorsturen. Probeer wel enkel de weken met zekerheid aan te duiden. Dit is makkelijker voor ons. Als je plots niet meer kan, laat dit dan zo snel mogelijk weten aan de Jeugddienst.'],
    ['Ik heb geen ervaring met kinderen. Kan ik alsnog solliciteren?', 'Voor de rol van vrijwilliger is er geen ervaring vereist. Je kan je levenservaring gebruiken als argument. Jobstudenten moeten wel degelijk voldoen aan enkele voorwaarden.'],
    ['Ik voldoe aan geen enkele voorwaarde, kan ik alsnog jobstudent zijn?', 'Als je 18 bent en denkt dat jouw skills genoeg zijn om de rol van jobstudent op te nemen, dan mag je zeker proberen te solliciteren! Vermeld duidelijk welke kwaliteiten jij beschikt en hoe deze gelijkaardig zijn aan die van de jobstudentenrol.'],
    ['Ik werk al. Kan ik alsnog staan als (hoofd)animator?', 'Dat kan zeker! Hiervoor hanteren we het monitorstatuut. Via dit statuut zal je +/-90% van het jobstudentenloon krijgen, omdat een deel naar de RSZ gaat. Ideaal voor een werkende leerkracht bijvoorbeeld!'],
    ['Hoe kan ik Bjarne (beroepskracht) het beste bereiken?', 'Is het niet zo dringend: via mail. Is het dringend: langsgaan of bellen naar de jeugddienst (niet zijn privé-nummer). Je kan de contactgegevens onderaan de pagina vinden. Tip: Stel een vraag met een vraagteken, anders denkt hij dat hij niet moet antwoorden 🙃.'],
    ['Kan ik als jobstudent en vrijwilliger in dezelfde maand staan?', 'Neem hiervoor contact op met de jeugddienst. Zij helpen je hiermee verder.'],
    ["Kan ik in eenzelfde jaar jobstudent worden na het slagen voor m'n cursus?", 'Als je je stage doet in de paasvakantie en in de zomervakantie als jobstudent wilt staan, dan kan dit. Als je je stage in de 1e week van de zomer doet en in de 2e week als jobstudent wilt staan, dan kan dit niet. Voor specialere situaties kan je altijd bij de jeugddienst terecht met je vragen.'],
    ['Ik moet vroeger door tijdens de speelpleinweek.', 'Een speelpleindag duurt normaal gesproken tot wanneer alles gedaan is. Overleg dit met je hoofdanimatoren.'],
    ['Wat is Give A Day?', 'Een systeem om vrijwilligers te managen in Geraardsbergen. Je kan de link vinden via de Discord om een profiel aan te maken. Zowel jobstudenten als vrijwilligers moeten hierop ingelogd worden.'],
    ['Ik sta helemaal niet op de verdeling, wat nu?', 'Neem contact op met de jeugddienst. De kans is groot dat een bepaald document niet in orde was.'],
    ['Mijn vraag stond er niet tussen, wat nu?', 'Neem contact op met de jeugddienst (gegevens onderaan de pagina). Zij zullen je met alle plezier verderhelpen!']
  ];
  roles() {
    const p = this.props;
    const steps = a => a.map((text, i) => ({ n: i + 1, text }));
    return {
      vrij: {
        tag: 'Vrijwilligers (16+)', title: 'Animator als vrijwilliger', intro: 'Ben jij minstens 16 jaar oud of word je dit schooljaar 16 jaar en droom je ervan de paas- en zomervakantie door te brengen met een groep enthousiaste kinderen en leuke mensen? Word dan animator (vrijwilliger) bij Speelplein Guustje!',
        hasReq: true, req: ['Je moet dit jaar (het jaar dat je staat op het speelplein) minstens 16 jaar worden.', 'Er is geen ervaring vereist. Je kan je levenservaring gebruiken als argument.'], hasTasks: true,
        steps: steps(['Vul het inschrijvingsformulier in.', 'Maak een profiel aan op Give A Day. De link vind je in de Discord.', 'Join de Discord: hier verspreiden we alle concrete informatie.']),
        note: 'Ondersteboven is er in de paasvakantie enkel in week 1! In de zomer gaan alle pleinen door.',
        showDates: true,
        form: 'https://docs.google.com/forms/d/e/1FAIpQLSfm5ns3P98yWkpVSVM2PdPUifRUfeaelJ7-wnjZzeuZmYHe4g/viewform'
      },
      job: {
        tag: 'Jobstudenten (18+)', title: 'Animator als jobstudent', intro: 'Als animator (jobstudent) heb je dezelfde verantwoordelijkheden als een animator (vrijwilliger), maar voor deze functie hebben we hogere verwachtingen van jou.',
        hasReq: true, req: ['Je wordt of bent dit jaar minimum 18 jaar.', 'Je hebt een animatorcursus gevolgd, of', 'je bent of wordt leiding in een jeugdbeweging (of je was het), of', 'je studeert voor een pedagogisch diploma (hoger onderwijs) of hebt deze al behaald, of', 'je hebt aanzienlijke en aantoonbare ervaring met de doelgroep.'], hasTasks: true,
        steps: steps(['Verzamel alle documenten uit de checklist hieronder.', 'Vul het inschrijvingsformulier in en dien alle gevraagde documenten in.', 'Daarna krijg je al dan niet een uitnodiging om op gesprek te komen.']),
        note: '',
        showDates: false,
        form: 'https://docs.google.com/forms/d/e/1FAIpQLSccIjAy9wRMy0ZHh_bGUJakLu_PEZEAvrKstZmC40fdU7iicQ/viewform'
      },
      mon: {
        tag: 'Monitorstatuut (18+)', title: 'Werk je al? Kom toch spelen!', intro: 'Werk je al, dan kan je alsnog staan als (hoofd)animator. Hiervoor hanteren we het monitorstatuut (artikel 17). Via dit statuut zal je +/-90% van het jobstudentenloon krijgen, omdat een deel naar de RSZ gaat. Ideaal voor een werkende leerkracht bijvoorbeeld!',
        hasReq: false, req: [], hasTasks: false,
        steps: steps(['Vul het formulier voor het monitorstatuut in.', 'Bij vragen over je situatie kan je terecht bij de jeugddienst.']),
        note: '',
        showDates: false,
        form: 'https://docs.google.com/forms/d/e/1FAIpQLSev65eeQeAOz7nT5RYW6aMLweH29nwL_5em0qepAXUzEJY6fg/viewform'
      },
      hoofd: {
        tag: 'Hoofdanimatoren', title: 'Hoofdanimator worden', intro: 'Hoofdanimatoren begeleiden een animatorenteam doorheen de week. Per plein sta je per week met ongeveer 11 animatoren en 2 hoofdanimatoren. De hoofdanimatoren worden uitgekozen door de hoofdanimatoren van de stuurgroep. Cursisten van de hoofdanimatorenstage kunnen contact opnemen met Bjarne via speelplein@geraardsbergen.be',
        hasReq: true, req: ['Je wordt of bent dit jaar minimum 18 jaar.', 'Je hebt een animatorcursus gevolgd, of', 'je bent of wordt leiding in een jeugdbeweging (of je was het), of', 'je studeert voor een pedagogisch diploma (hoger onderwijs) of hebt deze al behaald, of', 'je hebt aanzienlijke en aantoonbare ervaring met de doelgroep.'], hasTasks: false,
        steps: steps(['Maak een profiel aan op Give A Day. De link vind je in de Discord.', 'Vul de fiche voor hoofdanimatoren in, die je van Bjarne ontvangen hebt.', 'E-mail je fiche naar speelplein@geraardsbergen.be']),
        note: '', showDates: false, form: p.formHoofdanimatoren ?? ''
      }
    };
  }
  pick(r) {
    this.setState({ role: r });
    const allContainers = document.querySelectorAll(".rollen-container-2>.hover-div")
    const activeContainer = document.getElementById(`${r}Container`)
    allContainers.forEach((container) => {
      container.classList.remove("active")
    })
    activeContainer.classList.add("active")
    if (window.innerWidth < 900) setTimeout(() => { const el = document.getElementById('rol-info'); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - ((document.querySelector('header') || {}).offsetHeight || 70) - 16, behavior: 'smooth' }); }, 30);
  }
  renderVals() {
    const status = this.props.status ?? 'afgerond';
    const isOpen = status === 'open';
    const role = this.roles()[this.state.role];
    const lbl = k => this.state.role === k ? 'Info hieronder ↓' : 'Bekijk info →';
    const list = this.state.showAll ? this.faqData : this.faqData.slice(0, 8);
    const qn = this.qNodes[this.state.node];
    const result = this.qResults[this.state.node] || null;
    return {
      qActive: !!qn, qDone: !qn, qNum: this.state.hist.length + 1, canBack: this.state.hist.length > 0,
      qSegs: qn ? qn.seg.map(([t, b]) => ({ t, b: !!b, n: !b })) : [],
      qJa: () => this.answer('ja'), qNee: () => this.answer('nee'),
      qBack: () => this.setState(s => ({ node: s.hist[s.hist.length - 1], hist: s.hist.slice(0, -1) })),
      qReset: () => this.setState({ node: 'q1', hist: [] }),
      result: result || { title: '', text: '', role: '' },
      goResult: () => {
        if (!result || !result.role) return;
        this.setState({ role: result.role });
        this.pick(result.role)
        setTimeout(() => { const el = document.getElementById('rol-info'); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - ((document.querySelector('header') || {}).offsetHeight || 70) - 16, behavior: 'smooth' }); }, 30);
      },
      isOpen, isClosed: !isOpen, docs: this.docs, tasks: this.tasks, role,
      ctaForm: isOpen && !!role.form, ctaSoon: isOpen && !role.form,
      pickVrij: () => this.pick('vrij'), pickJob: () => this.pick('job'), pickMon: () => this.pick('mon'), pickHoofd: () => this.pick('hoofd'),
      lblVrij: lbl('vrij'), lblJob: lbl('job'), lblMon: lbl('mon'), lblHoofd: lbl('hoofd'),
      allLabel: this.state.showAll ? 'Toon minder vragen' : 'Toon alle ' + this.faqData.length + ' vragen',
      toggleAll: () => this.setState(s => ({ showAll: !s.showAll })),
      faq: list.map(([q, a], i) => ({
        q, a, open: this.state.open === i, icon: this.state.open === i ? '–' : '+',
        toggle: () => this.setState(s => ({ open: s.open === i ? -1 : i }))
      }))
    };
  }
}

const app = new Component();
app.props.status = inschrijvingenOpen ? "open" : "afgerond";
const root = document.querySelector('#site-root');
const source = root.cloneNode(true);
function lookup(expr, scope) {
  const keys = expr.trim().split('.'); let value = scope;
  for (const key of keys) value = value == null ? undefined : value[key];
  return value;
}
function interpolate(text, scope) {
  return text.replace(/\{\{\s*([^}]+?)\s*\}\}/g, (_, key) => {
    const value = lookup(key, scope); return value == null ? '' : String(value);
  });
}
function renderNode(node, scope) {
  if (node.nodeType === Node.TEXT_NODE) return document.createTextNode(interpolate(node.textContent, scope));
  if (node.nodeType !== Node.ELEMENT_NODE) return document.createDocumentFragment();
  if (node.localName === 'sc-if') {
    const fragment = document.createDocumentFragment();
    if (lookup(node.getAttribute('value').replace(/[{}]/g, ''), scope))
      for (const child of node.childNodes) fragment.append(renderNode(child, scope));
    return fragment;
  }
  if (node.localName === 'sc-for') {
    const fragment = document.createDocumentFragment();
    const items = lookup(node.getAttribute('list').replace(/[{}]/g, ''), scope) || [];
    for (const item of items) {
      const inner = { ...scope, [node.getAttribute('as') || 'item']: item };
      for (const child of node.childNodes) fragment.append(renderNode(child, inner));
    }
    return fragment;
  }
  const el = document.createElement(node.localName);
  for (const attr of node.attributes) {
    if (attr.name === 'sc-camel-on-click') {
      const handler = lookup(attr.value.replace(/[{}]/g, ''), scope);
      if (typeof handler === 'function') el.addEventListener('click', handler);
    } else if (!attr.name.startsWith('hint-')) {
      el.setAttribute(attr.name, interpolate(attr.value, scope));
    }
  }
  for (const child of node.childNodes) el.append(renderNode(child, scope));
  return el;
}
window.renderSite = () => {
  const focused = document.activeElement?.id;
  const values = app.renderVals();
  const fragment = document.createDocumentFragment();
  for (const child of source.childNodes) fragment.append(renderNode(child, values));
  root.replaceChildren(fragment);
  if (focused) document.getElementById(focused)?.focus({ preventScroll: true });
};
window.renderSite();
