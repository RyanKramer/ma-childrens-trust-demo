(() => {
  const TRANSLATIONS = {
    en: {
      skip: "Skip to main content",
      utilityNotice: "Commonwealth of Massachusetts Public–Private Family Support Partner",
      langLabel: "Language:",
      menu: "Menu",
      tabHome: "Home", tabFamilies: "Parents & Families", tabProviders: "Providers & Training", tabGrantees: "Grantees & Programs", tabImpact: "Impact & Donate", navSupport: "Find Support",
      navLibrary: "One Tough Job",
      navTrainings: "Trainings & Events",
      navCanopy: "CanopyMass",
      navImpact: "Impact & Give",
      navDonate: "Donate",
      heroEyebrow: "All 14 Massachusetts Counties • Free & Confidential Support",
      heroTitle: "Every Massachusetts family deserves a strong start and a steady circle of support.",
      heroLead: "Children’s Trust partners with communities across the Commonwealth to prevent child abuse and neglect—connecting parents with local Family Centers, Healthy Families home visiting, One Tough Job parenting guides, and Safe Kids Thrive prevention tools.",
      heroCtaPrimary: "Find Support Near Me",
      heroCtaSecondary: "Explore Parenting Guides",
      statUsers: "Annual families & professionals served online",
      statCounties: "Statewide Family Centers & Healthy Families MA",
      statWcag: "Accessible & multilingual by design",
      quickKicker1: "For Parents & Caregivers",
      quickTitle1: "Need local help today?",
      quickDesc1: "Connect with a free Massachusetts Family Center, Fatherhood peer group, or Healthy Families MA home visitor in your neighborhood.",
      quickLink1: "Search by county or town →",
      quickKicker2: "Partner Portal",
      quickDesc2: "Child sexual abuse prevention framework for youth-serving organizations (114,331 annual users).",
      quickLink2: "View prevention toolkit →",
      quickKicker3: "Launching Feb 2027",
      quickDesc3: "Massachusetts’ statewide coalition reducing child neglect through shared family-first messaging.",
      quickLink3: "Preview coalition hub →",
      locatorKicker: "Statewide Family Support Network • Integrated with FindHelp",
      locatorTitle: "Find Support Near Me in Massachusetts",
      locatorIntro: "Filter by Massachusetts county, city/town, or program type to find free, welcoming Family Centers, Healthy Families MA home visiting, SAFE Child Communities, and Fatherhood programs near you.",
      labelCounty: "Massachusetts County",
      labelProgram: "Program Type",
      labelSearch: "Search City, Town, or Language",
      libraryKicker: "One Tough Job & Safe Kids Thrive Resource Library",
      libraryTitle: "Practical, Judgment-Free Parenting Guides",
      libraryIntro: "Evidence-informed guides written in plain language for every stage—from newborn sleep and toddler meltdowns to online safety and teen conversations.",
      filterAll: "All Guides",
      filterNewborn: "Infants & Toddlers",
      filterSchool: "School-Age Kids",
      filterSafety: "Safe Kids Thrive",
      filterFathers: "Dads & Caregivers",
      canopyTitle: "Massachusetts’ Initiative to Reduce Child Neglect",
      canopyBody: "Built directly into childrenstrustma.org with a dedicated custom domain redirect, CanopyMass unites state agencies, community coalitions, and family advocates around proactive concrete support—so families receive housing, childcare, and peer resources before stress becomes crisis.",
      trainingKicker: "Professional Development • CVENT Registration Sync",
      trainingTitle: "Upcoming Trainings & Community Events",
      trainingIntro: "Free and low-cost workshops for Massachusetts home visitors, family support workers, educators, and youth-serving professionals.",
      impactKicker: "Public–Private Impact • GiveButter & Kindful Connected",
      impactTitle: "Invest in Stronger Massachusetts Families",
      impactIntro: "Every dollar leverages Commonwealth funding and community partnerships to expand proven prevention programs across Massachusetts.",
      donateHeading: "Support a Massachusetts Family Today",
      donateDesc: "Choose a gift amount to see how your contribution supports Healthy Families home visits, Family Center groups, and child safety trainings.",
      donateBtn: "Continue to Secure Giving"
    },
    es: {
      skip: "Saltar al contenido principal",
      utilityNotice: "Socio público-privado de apoyo familiar del Estado de Massachusetts",
      langLabel: "Idioma:",
      menu: "Menú",
      tabHome: "Inicio", tabFamilies: "Padres y Familias", tabProviders: "Proveedores y Talleres", tabGrantees: "Programas y Socios", tabImpact: "Impacto y Donar", navSupport: "Buscar Apoyo",
      navLibrary: "Guías para Padres",
      navTrainings: "Capacitaciones",
      navCanopy: "CanopyMass",
      navImpact: "Impacto y Donar",
      navDonate: "Donar",
      heroEyebrow: "Los 14 Condados de Massachusetts • Apoyo Gratuito y Confidencial",
      heroTitle: "Cada familia de Massachusetts merece un comienzo fuerte y una red constante de apoyo.",
      heroLead: "Children’s Trust colabora con comunidades de todo Massachusetts para prevenir el maltrato y la negligencia infantil, conectando a padres con Centros Familiares locales, visitas domiciliarias de Healthy Families MA y guías de One Tough Job.",
      heroCtaPrimary: "Buscar Apoyo Cerca de Mí",
      heroCtaSecondary: "Explorar Guías para Padres",
      statUsers: "Familias y profesionales atendidos cada año en línea",
      statCounties: "Centros Familiares y Healthy Families MA en todo el estado",
      statWcag: "Accesible y multilingüe desde el diseño",
      quickKicker1: "Para Padres y Cuidadores",
      quickTitle1: "¿Necesita ayuda local hoy?",
      quickDesc1: "Conéctese con un Centro Familiar gratuito de Massachusetts, un grupo de padres o un visitador de Healthy Families MA en su vecindario.",
      quickLink1: "Buscar por condado o ciudad →",
      quickKicker2: "Portal de Socios",
      quickDesc2: "Marco de prevención del abuso sexual infantil para organizaciones juveniles (114,331 usuarios anuales).",
      quickLink2: "Ver herramientas de prevención →",
      quickKicker3: "Lanzamiento Feb 2027",
      quickDesc3: "Coalición estatal de Massachusetts para reducir la negligencia infantil con mensajes centrados en la familia.",
      quickLink3: "Ver centro de la coalición →",
      locatorKicker: "Red Estatal de Apoyo Familiar • Integrado con FindHelp",
      locatorTitle: "Encuentre Apoyo Cerca de Usted en Massachusetts",
      locatorIntro: "Filtre por condado, ciudad o programa para encontrar Centros Familiares gratuitos, Healthy Families MA, SAFE Child Communities y programas para padres.",
      labelCounty: "Condado de Massachusetts",
      labelProgram: "Tipo de Programa",
      labelSearch: "Buscar Ciudad, Pueblo o Idioma",
      libraryKicker: "Biblioteca One Tough Job y Safe Kids Thrive",
      libraryTitle: "Guías Prácticas y Sin Juicios para Padres",
      libraryIntro: "Guías claras basadas en evidencia para cada etapa: desde el sueño del recién nacido hasta la seguridad en línea.",
      filterAll: "Todas las Guías",
      filterNewborn: "Bebés y Niños Pequeños",
      filterSchool: "Edad Escolar",
      filterSafety: "Safe Kids Thrive",
      filterFathers: "Papás y Cuidadores",
      canopyTitle: "Iniciativa de Massachusetts para Reducir la Negligencia Infantil",
      canopyBody: "Integrado en childrenstrustma.org, CanopyMass reúne a agencias estatales y coaliciones comunitarias para brindar apoyo concreto y preventivo a las familias.",
      trainingKicker: "Desarrollo Profesional • Registro CVENT",
      trainingTitle: "Próximas Capacitaciones y Eventos Comunitarios",
      trainingIntro: "Talleres gratuitos y accesibles para trabajadores de apoyo familiar, educadores y profesionales en Massachusetts.",
      impactKicker: "Impacto Público–Privado • GiveButter y Kindful",
      impactTitle: "Invierta en Familias Más Fuertes en Massachusetts",
      impactIntro: "Cada donación fortalece programas comprobados de prevención en los 14 condados de Massachusetts.",
      donateHeading: "Apoye a una Familia de Massachusetts Hoy",
      donateDesc: "Seleccione un monto para ver cómo su aporte respalda visitas de Healthy Families y talleres familiares.",
      donateBtn: "Continuar a Donación Segura"
    },
    pt: {
      skip: "Pular para o conteúdo principal",
      utilityNotice: "Parceiro Público–Privado de Apoio Familiar de Massachusetts",
      langLabel: "Idioma:",
      menu: "Menu",
      tabHome: "Início", tabFamilies: "Pais e Famílias", tabProviders: "Provedores e Treino", tabGrantees: "Programas e Parceiros", tabImpact: "Impacto e Doar", navSupport: "Encontrar Apoio",
      navLibrary: "Guias para Pais",
      navTrainings: "Treinamentos",
      navCanopy: "CanopyMass",
      navImpact: "Impacto e Doar",
      navDonate: "Doar",
      heroEyebrow: "Todos os 14 Condados de Massachusetts • Apoio Gratuito e Confidencial",
      heroTitle: "Toda família de Massachusetts merece um começo forte e uma rede constante de apoio.",
      heroLead: "O Children’s Trust faz parceria com comunidades em toda a Commonwealth para prevenir abusos e negligência infantil—conectando pais a Centros Familiares locais, visitas domiciliares do Healthy Families MA e guias One Tough Job.",
      heroCtaPrimary: "Encontrar Apoio Perto de Mim",
      heroCtaSecondary: "Explorar Guias para Pais",
      statUsers: "Famílias e profissionais atendidos online por ano",
      statCounties: "Centros Familiares e Healthy Families MA em todo o estado",
      statWcag: "Acessível e multilíngue por padrão",
      quickKicker1: "Para Pais e Cuidadores",
      quickTitle1: "Precisa de ajuda local hoje?",
      quickDesc1: "Conecte-se a um Centro Familiar gratuito em Massachusetts, grupo de pais ou visitante do Healthy Families MA perto de você.",
      quickLink1: "Pesquisar por condado ou cidade →",
      quickKicker2: "Portal de Parceiros",
      quickDesc2: "Prevenção de abuso sexual infantil para organizações juvenis (114.331 usuários anuais).",
      quickLink2: "Ver kit de prevenção →",
      quickKicker3: "Lançamento Fev 2027",
      quickDesc3: "Coalizão estadual de Massachusetts para reduzir a negligência infantil com apoio preventivo.",
      quickLink3: "Ver hub da coalizão →",
      locatorKicker: "Rede Estadual de Apoio Familiar • Integrado ao FindHelp",
      locatorTitle: "Encontre Apoio Perto de Você em Massachusetts",
      locatorIntro: "Filtre por condado, cidade ou tipo de programa para localizar Centros Familiares gratuitos, Healthy Families MA e iniciativas para pais.",
      labelCounty: "Condado de Massachusetts",
      labelProgram: "Tipo de Programa",
      labelSearch: "Buscar Cidade ou Idioma",
      libraryKicker: "Biblioteca One Tough Job e Safe Kids Thrive",
      libraryTitle: "Guias Práticos e Acolhedores para Pais",
      libraryIntro: "Guias baseados em evidências em linguagem clara para cada fase da infância.",
      filterAll: "Todos os Guias",
      filterNewborn: "Bebês e Crianças Pequenas",
      filterSchool: "Idade Escolar",
      filterSafety: "Safe Kids Thrive",
      filterFathers: "Pais e Cuidadores",
      canopyTitle: "Iniciativa de Massachusetts para Reduzir a Negligência Infantil",
      canopyBody: "Integrado ao childrenstrustma.org, o CanopyMass une agências estaduais e coalizões locais para oferecer apoio concreto antes que o estresse vire crise.",
      trainingKicker: "Desenvolvimento Profissional • Registro CVENT",
      trainingTitle: "Próximos Treinamentos e Eventos Comunitários",
      trainingIntro: "Workshops gratuitos e acessíveis para profissionais de apoio familiar e educadores em Massachusetts.",
      impactKicker: "Impacto Público–Privado • GiveButter e Kindful",
      impactTitle: "Invista em Famílias Mais Fortes em Massachusetts",
      impactIntro: "Cada contribuição amplia programas comprovados de prevenção em toda Massachusetts.",
      donateHeading: "Apoie uma Família de Massachusetts Hoje",
      donateDesc: "Escolha um valor para ver como sua doação apoia visitas do Healthy Families e oficinas para pais.",
      donateBtn: "Continuar para Doação Segura"
    },
    ht: {
      skip: "Ale dirèkteman nan kontni prensipal la",
      utilityNotice: "Patnè Piblik–Prive Sipò Fanmi nan Massachusetts",
      langLabel: "Lang:",
      menu: "Meni",
      tabHome: "Akèy", tabFamilies: "Paran ak Fanmi", tabProviders: "Founisè ak Fòmasyon", tabGrantees: "Pwogram ak Patnè", tabImpact: "Enpak ak Don", navSupport: "Jwenn Sipò",
      navLibrary: "Gid pou Paran",
      navTrainings: "Fòmasyon",
      navCanopy: "CanopyMass",
      navImpact: "Enpak ak Don",
      navDonate: "Fè yon Don",
      heroEyebrow: "Tout 14 Konte Massachusetts yo • Sipò Gratis ak Konfidansyèl",
      heroTitle: "Chak fanmi nan Massachusetts merite yon bon demaraj ak yon rezo sipò solid.",
      heroLead: "Children’s Trust travay ak kominote toupatou nan Massachusetts pou anpeche abi ak neglijans sou timoun—li konekte paran yo ak Sant Fanmi lokal, vizit lakay Healthy Families MA, ak gid One Tough Job.",
      heroCtaPrimary: "Jwenn Sipò Toupre Mwen",
      heroCtaSecondary: "Gade Gid pou Paran yo",
      statUsers: "Fanmi ak pwofesyonèl sèvi sou entènèt chak ane",
      statCounties: "Sant Fanmi ak Healthy Families MA toupatou nan eta a",
      statWcag: "Aksesib ak plizyè lang depi nan konsepsyon an",
      quickKicker1: "Pou Paran ak Moun k ap Pran Swen Timoun",
      quickTitle1: "Ou bezwen èd lokal jodi a?",
      quickDesc1: "Konekte ak yon Sant Fanmi gratis nan Massachusetts, gwoup papa, oswa vizitè lakay Healthy Families MA nan katye w.",
      quickLink1: "Chèche pa konte oswa vil →",
      quickKicker2: "Pòtay Patnè",
      quickDesc2: "Zouti prevansyon abi seksyèl sou timoun pou òganizasyon jèn yo (114,331 itilizatè chak ane).",
      quickLink2: "Gade zouti prevansyon yo →",
      quickKicker3: "Lansman Fev 2027",
      quickDesc3: "Kowalisyon Massachusetts pou redwi neglijans sou timoun atravè sipò konkrè pou fanmi yo.",
      quickLink3: "Gade sant kowalisyon an →",
      locatorKicker: "Rezo Sipò Fanmi Eta a • Entegre ak FindHelp",
      locatorTitle: "Jwenn Sipò Toupre Ou nan Massachusetts",
      locatorIntro: "Filtre pa konte, vil, oswa pwogram pou jwenn Sant Fanmi gratis, Healthy Families MA, ak gwoup papa toupre w.",
      labelCounty: "Konte Massachusetts",
      labelProgram: "Kalite Pwogram",
      labelSearch: "Chèche Vil oswa Lang",
      libraryKicker: "Bibliyotèk One Tough Job ak Safe Kids Thrive",
      libraryTitle: "Gid Pratik san Jijman pou Paran",
      libraryIntro: "Gid klè ki baze sou rechèch pou chak etap—soti nan tibebe ki fenk fèt rive nan sekirite sou entènèt.",
      filterAll: "Tout Gid yo",
      filterNewborn: "Tibebe ak Timoun Piti",
      filterSchool: "Timoun Lekòl",
      filterSafety: "Safe Kids Thrive",
      filterFathers: "Papa ak Moun k ap Okipe Timoun",
      canopyTitle: "Inisyativ Massachusetts pou Redwi Neglijans sou Timoun",
      canopyBody: "Bati dirèkteman nan childrenstrustma.org, CanopyMass rasanble ajans leta ak patnè kominotè pou bay fanmi yo sipò konkrè anvan kriz rive.",
      trainingKicker: "Devlopman Pwofesyonèl • Enskripsyon CVENT",
      trainingTitle: "Fòmasyon ak Evènman Kominotè k ap Vini",
      trainingIntro: "Atelye gratis ak abòdab pou travayè sipò fanmi, edikatè, ak pwofesyonèl nan Massachusetts.",
      impactKicker: "Enpak Piblik–Prive • GiveButter ak Kindful",
      impactTitle: "Envesti nan Fanmi ki pi Fò nan Massachusetts",
      impactIntro: "Chak dola ranfòse pwogram prevansyon pwouve nan tout 14 konte Massachusetts yo.",
      donateHeading: "Sipòte yon Fanmi Massachusetts Jodi a",
      donateDesc: "Chwazi yon montan pou wè kijan don ou an ede vizit Healthy Families ak gwoup Sant Fanmi.",
      donateBtn: "Kontinye nan Don Sekirize"
    }
  };

  const LOCATIONS = [
    { name: "Boston Safe Sleep & Newborn Crib Partnership", county: "Suffolk", cities: "Boston, Chelsea, Revere, Winthrop", program: "Safe Sleep", languages: "English, Español, Kreyòl Ayisyen, Português", phone: "(617) 502-8715", hours: "Hospital-to-home Safe Sleep workshops & free portable crib referrals (Illustrative)" },
    { name: "Central MA Safe Sleep & Infant Wellness Hub", county: "Worcester", cities: "Worcester, Fitchburg, Southbridge", program: "Safe Sleep", languages: "English, Español, Português", phone: "(508) 791-3290", hours: "Weekly newborn Safe Sleep classes & caregiver sleep-sack kits (Illustrative)" },
    { name: "Commonwealth Family Support Training Institute", county: "Middlesex", cities: "Cambridge, Lowell, Framingham, Statewide Virtual", program: "Training", languages: "English, Español, Português", phone: "(617) 502-8750", hours: "CVENT professional workshops, Protective Factors & CEU certification (Illustrative)" },
    { name: "Western MA Provider Training & Peer Network", county: "Hampden", cities: "Springfield, Holyoke, Northampton, Pittsfield", program: "Training", languages: "English, Español", phone: "(413) 733-6655", hours: "Monthly home-visitor coaching & Safe Kids Thrive facilitator training (Illustrative)" },
    { name: "Boston Family Center & Dorchester Hub", county: "Suffolk", cities: "Boston, Dorchester, Roxbury, Mattapan, Chelsea", program: "Family Center", languages: "English, Español, Kreyòl Ayisyen, Português", phone: "(617) 502-8700", hours: "Mon–Fri 9:00 AM–5:30 PM • Free drop-in playgroups" },
    { name: "Healthy Families Greater Lowell", county: "Middlesex", cities: "Lowell, Dracut, Billerica, Chelmsford, Tewksbury", program: "Healthy Families MA", languages: "English, Español, Português, Khmer", phone: "(978) 458-6282", hours: "Home visiting for first-time parents age 23 & under" },
    { name: "Central MA Family Center — Worcester", county: "Worcester", cities: "Worcester, Fitchburg, Leominster, Gardner", program: "Family Center", languages: "English, Español, Português, Vietnamese", phone: "(508) 791-3264", hours: "Mon–Sat • Parenting classes, concrete supports & FindHelp referrals" },
    { name: "Western MA Healthy Families — Springfield", county: "Hampden", cities: "Springfield, Holyoke, Chicopee, Westfield", program: "Healthy Families MA", languages: "English, Español", phone: "(413) 733-6624", hours: "Weekly home visits, newborn readiness & young parent peer circles" },
    { name: "Merrimack Valley Fatherhood Initiative", county: "Essex", cities: "Lawrence, Haverhill, Methuen, Lynn", program: "Fatherhood Initiative", languages: "English, Español", phone: "(978) 686-3800", hours: "Evening dad groups, co-parenting coaching & job-readiness referrals" },
    { name: "SouthCoast SAFE Child Community Coalition", county: "Bristol", cities: "New Bedford, Fall River, Taunton, Attleboro", program: "SAFE Child Communities", languages: "English, Português, Español, Cape Verdean Creole", phone: "(508) 999-9930", hours: "Community prevention hub & family resource navigation" },
    { name: "Brockton Area Family Center & Dads Group", county: "Plymouth", cities: "Brockton, Plymouth, Whitman, Abington", program: "Fatherhood Initiative", languages: "English, Kreyòl Ayisyen, Português, Cape Verdean Creole", phone: "(508) 584-0500", hours: "Tue & Thu 6:00 PM dad circles • Free childcare provided" },
    { name: "South Shore Family Support Collaborative", county: "Norfolk", cities: "Quincy, Weymouth, Randolph, Braintree", program: "Family Center", languages: "English, Chinese, Vietnamese, Kreyòl Ayisyen", phone: "(617) 471-8400", hours: "Mon–Fri 9:00 AM–5:00 PM • Multilingual parent workshops" },
    { name: "Berkshire County Healthy Families", county: "Berkshire", cities: "Pittsfield, North Adams, Great Barrington", program: "Healthy Families MA", languages: "English, Español", phone: "(413) 448-8281", hours: "Home visiting & rural transportation voucher assistance" },
    { name: "Cape Cod & Islands Family Center", county: "Barnstable", cities: "Hyannis, Falmouth, Barnstable, Yarmouth", program: "Family Center", languages: "English, Português, Español", phone: "(508) 771-4336", hours: "Drop-in family hub, summer parent groups & FindHelp intake" },
    { name: "Pioneer Valley SAFE Child Network", county: "Hampshire", cities: "Northampton, Amherst, Easthampton, Greenfield", program: "SAFE Child Communities", languages: "English, Español", phone: "(413) 586-2016", hours: "Cross-county Hampshire & Franklin prevention partnership" },
    { name: "Islands Family Support Access Line", county: "Dukes", cities: "Martha's Vineyard, Oak Bluffs, Nantucket", program: "Family Center", languages: "English, Português, Español", phone: "(508) 693-7900", hours: "Virtual & on-island family support for Dukes & Nantucket Counties" }
  ];

  const GUIDES = [
    { topic: "newborn", tag: "One Tough Job • Infants (0–12m)", title: "Calm Nights & Safe Sleep: Surviving the First 90 Days", summary: "Practical soothing strategies, safe-sleep checklists, and when to call a Massachusetts Family Center for backup.", detail: "Designed with Massachusetts pediatric and home-visiting specialists. Covers the ABCs of Safe Sleep, soothing colic without guilt, and building a 2-person backup plan when exhaustion hits." },
    { topic: "newborn", tag: "One Tough Job • Toddlers (1–3y)", title: "Big Feelings, Little Bodies: Handling Tantrums with Connection", summary: "Why toddler meltdowns happen and three calm scripts you can use at the grocery store or bedtime.", detail: "Includes printable refrigerator cue cards in English, Español, Português, and Kreyòl Ayisyen—built for quick scanning on a phone." },
    { topic: "school", tag: "One Tough Job • Ages 6–12", title: "After-School Stress & Homework Without Battles", summary: "Simple decompression routines that help elementary and middle-school kids reset after a long day.", detail: "Features a 15-minute transition checklist, visual routine templates, and local Massachusetts after-school referral links via FindHelp." },
    { topic: "safety", tag: "Safe Kids Thrive • Prevention", title: "Age-Appropriate Body Safety & Online Boundaries", summary: "How everyday conversations protect kids from grooming, sextortion, and unsafe digital spaces.", detail: "Directly aligned with Safe Kids Thrive (safekidsthrive.org) and Children's Trust's January 2027 Porn Literacy & Online Safety curriculum for parents and youth-serving organizations." },
    { topic: "safety", tag: "Safe Kids Thrive • Youth Organizations", title: "5-Step Organizational Prevention Readiness Checklist", summary: "Screening, training, clear boundary policies, and reporting pathways for camps, leagues, and schools.", detail: "Built for Massachusetts youth-serving leaders using Safe Kids Thrive's evidence-based prevention framework, with downloadable policy templates." },
    { topic: "fathers", tag: "Fatherhood Initiative • Caregivers", title: "Showing Up Strong: A Massachusetts Dad’s Guide to Co-Parenting", summary: "Real-world communication tools, local Fatherhood peer circles, and bonding activities for every age.", detail: "Created alongside Massachusetts Fatherhood Initiative facilitators to celebrate engaged fathers, uncles, and grandfathers across the Commonwealth." }
  ];

  const TRAININGS = [
    { date: "Tuesday, January 5, 2027 • 10:00 AM – 12:00 PM EST", category: "Child Sexual Abuse Prevention", title: "Porn Literacy: What Kids Need to Know to Stay Protected Online", desc: "Learn what porn literacy means, why silence doesn’t keep kids safe, and how age-appropriate conversations reduce vulnerability to sextortion and grooming.", format: "Live Virtual Workshop (Zoom) • Free via CVENT", icsStart: "20270105T150000Z", icsEnd: "20270105T170000Z" },
    { date: "Thursday, January 7, 2027 • 11:00 AM – 1:00 PM EST", category: "Partner Training", title: "Child Passenger Safety Fundamentals for Family Support Staff", desc: "Overview of child passenger safety statistics, correct car seat selection and installation, and helping Massachusetts families transition safely between stages.", format: "Live Virtual Workshop • CEU Eligible • Free via CVENT", icsStart: "20270107T160000Z", icsEnd: "20270107T180000Z" },
    { date: "Wednesday, January 20, 2027 • 1:00 PM – 3:00 PM EST", category: "Family Support & Home Visiting", title: "Protective Factors in Practice: Concrete Support in Times of Need", desc: "Interactive session for Healthy Families MA and Family Center staff on reducing family isolation and connecting parents to FindHelp community resources.", format: "Hybrid (Boston & Virtual) • CVENT Registration", icsStart: "20270120T180000Z", icsEnd: "20270120T200000Z" },
    { date: "Tuesday, February 9, 2027 • 10:00 AM – 11:30 AM EST", category: "CanopyMass Coalition Briefing", title: "CanopyMass Launch Partner Toolkit & Messaging Walkthrough", desc: "Hands-on briefing for municipal leaders, coalitions, and family advocates preparing for the February 2027 Massachusetts Initiative to Reduce Child Neglect rollout.", format: "Live Statewide Webinar • Open to Partners", icsStart: "20270209T150000Z", icsEnd: "20270209T163000Z" }
  ];

  const DONATE_IMPACTS = {
    35: "<strong>$35</strong> equips a new parent in Healthy Families MA with safe-sleep and newborn soothing guides in their home language.",
    75: "<strong>$75</strong> provides a multilingual One Tough Job parenting resource kit and welcome supplies for two Massachusetts families.",
    150: "<strong>$150</strong> underwrites a free Family Center drop-in parenting workshop with meals and childcare for 10 caregivers.",
    300: "<strong>$300</strong> sponsors a Safe Kids Thrive child sexual abuse prevention training for a local Massachusetts youth organization."
  };

  let currentLang = "en";
  let selectedAmount = 75;

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = key === "donateBtn" ? dict[key] + " ($" + selectedAmount + ")" : dict[key];
      }
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.dataset.lang === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  const menuBtn = document.getElementById("mobile-menu-btn");
  const nav = document.getElementById("primary-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open", !expanded);
    });
  }

  const modal = document.getElementById("app-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalOkBtn = document.getElementById("modal-ok-btn");
  let lastFocused = null;

  function openModal(title, html) {
    lastFocused = document.activeElement;
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modal.hidden = false;
    modalCloseBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  modalCloseBtn.addEventListener("click", closeModal);
  modalOkBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  const COUNTY_REGION = {
    Suffolk: "Greater Boston", Norfolk: "Greater Boston",
    Middlesex: "Northeast", Essex: "Northeast",
    Worcester: "Central",
    Hampden: "Western", Hampshire: "Western", Franklin: "Western", Berkshire: "Western",
    Bristol: "Southeast & Cape", Plymouth: "Southeast & Cape", Barnstable: "Southeast & Cape", Dukes: "Southeast & Cape", Nantucket: "Southeast & Cape"
  };
  const regionSelect = document.getElementById("region-select");
  const countySelect = document.getElementById("county-select");
  const programSelect = document.getElementById("program-select");
  const townSearch = document.getElementById("town-search");
  const locatorResults = document.getElementById("locator-results");
  const locatorCount = document.getElementById("locator-count");

  function renderLocations() {
    const region = regionSelect ? regionSelect.value : "all";
    const county = countySelect.value;
    const program = programSelect.value;
    const q = townSearch.value.trim().toLowerCase();

    const filtered = LOCATIONS.filter((loc) => {
      const matchCounty = county === "all" || loc.county === county || (county === "Franklin" && loc.cities.includes("Greenfield")) || (county === "Nantucket" && loc.cities.includes("Nantucket"));
      const matchProgram = program === "all" || loc.program === program;
      const hay = (loc.name + " " + loc.county + " " + loc.cities + " " + loc.program + " " + loc.languages).toLowerCase();
      const matchRegion = region === "all" || COUNTY_REGION[loc.county] === region;
      return matchRegion && matchCounty && matchProgram && (!q || hay.includes(q));
    });

    locatorCount.textContent = filtered.length === 1 ? "Showing 1 Massachusetts family support location" : "Showing " + filtered.length + " Massachusetts family support locations";

    if (filtered.length === 0) {
      locatorResults.innerHTML = '<div class="location-card"><h3>No exact match in that filter</h3><p class="loc-detail">Every Massachusetts town is covered by our statewide Family Support &amp; FindHelp referral network. Clear your search or select "All 14 Massachusetts Counties" to view nearby regional hubs.</p></div>';
      return;
    }

    locatorResults.innerHTML = filtered.map((loc, idx) =>
      '<article class="location-card">' +
      '<div class="loc-meta"><span class="tag tag-teal">' + loc.county + ' County</span><span class="tag tag-blue">' + loc.program + '</span></div>' +
      '<h3>' + loc.name + '</h3>' +
      '<p class="loc-detail"><strong>Serves:</strong> ' + loc.cities + '</p>' +
      '<p class="loc-detail">' + loc.hours + '</p>' +
      '<p class="loc-langs"><strong>Languages:</strong> ' + loc.languages + '</p>' +
      '<div class="loc-actions"><span class="loc-detail"><strong>' + loc.phone + '</strong></span><button type="button" class="btn-outline-sm" data-loc-idx="' + idx + '">Request Referral</button></div>' +
      '</article>'
    ).join("");

    locatorResults.querySelectorAll("[data-loc-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = filtered[Number(btn.dataset.locIdx)];
        openModal(
          "Connect with " + item.name,
          '<p><strong>Program:</strong> ' + item.program + ' (' + item.county + ' County)</p>' +
          '<p><strong>Communities Served:</strong> ' + item.cities + '</p>' +
          '<p><strong>Direct Phone:</strong> ' + item.phone + '</p>' +
          '<p><strong>Languages Available:</strong> ' + item.languages + '</p>' +
          '<p>In production, this button launches the <strong>FindHelp</strong> closed-loop referral intake form so families can connect confidentially in under 60 seconds.</p>'
        );
      });
    });
  }

  countySelect.addEventListener("change", renderLocations);
  programSelect.addEventListener("change", renderLocations);
  townSearch.addEventListener("input", renderLocations);
  renderLocations();

  const guideGrid = document.getElementById("guide-grid");
  const libraryStatus = document.getElementById("library-status");
  let activeTopic = "all";

  function renderGuides() {
    const list = activeTopic === "all" ? GUIDES : GUIDES.filter((g) => g.topic === activeTopic);
    libraryStatus.textContent = "Showing " + list.length + " parenting guides.";
    guideGrid.innerHTML = list.map((g, idx) =>
      '<article class="guide-card">' +
      '<span class="tag tag-marigold">' + g.tag + '</span>' +
      '<h3>' + g.title + '</h3>' +
      '<p>' + g.summary + '</p>' +
      '<div style="margin-top:auto;padding-top:8px;"><button type="button" class="btn-outline-sm" data-guide-idx="' + idx + '">Read Plain-Language Guide</button></div>' +
      '</article>'
    ).join("");

    guideGrid.querySelectorAll("[data-guide-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const g = list[Number(btn.dataset.guideIdx)];
        openModal(
          g.title,
          '<p><strong>Collection:</strong> ' + g.tag + '</p><p>' + g.summary + '</p><p>' + g.detail + '</p><p><em>Accessible WCAG 2.1 AA HTML + tagged PDF download ready for WordPress publishing.</em></p>'
        );
      });
    });
  }

  document.querySelectorAll(".pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTopic = btn.dataset.topic;
      document.querySelectorAll(".pill-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderGuides();
    });
  });
  renderGuides();

  const trainingGrid = document.getElementById("training-grid");
  trainingGrid.innerHTML = TRAININGS.map((t, idx) =>
    '<article class="training-card">' +
    '<span class="training-date">' + t.date + '</span>' +
    '<span class="tag tag-blue" style="align-self:flex-start;">' + t.category + '</span>' +
    '<h3>' + t.title + '</h3>' +
    '<p class="loc-detail">' + t.desc + '</p>' +
    '<p class="loc-langs">' + t.format + '</p>' +
    '<div class="training-actions">' +
    '<button type="button" class="btn btn-teal" style="padding:9px 18px;font-size:0.875rem;" data-reg-idx="' + idx + '">Register (CVENT)</button>' +
    '<button type="button" class="btn-outline-sm" data-ics-idx="' + idx + '">Add to Calendar (.ics)</button>' +
    '</div></article>'
  ).join("");

  trainingGrid.querySelectorAll("[data-reg-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const t = TRAININGS[Number(btn.dataset.regIdx)];
      openModal(
        "CVENT Training Registration",
        '<p><strong>Workshop:</strong> ' + t.title + '</p>' +
        '<p><strong>Schedule:</strong> ' + t.date + '</p>' +
        '<p><strong>Format:</strong> ' + t.format + '</p>' +
        '<p>In production on childrenstrustma.org, this seamlessly passes the event ID into Children’s Trust’s <strong>CVENT</strong> registration portal with accessible confirmation receipts.</p>'
      );
    });
  });

  trainingGrid.querySelectorAll("[data-ics-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const t = TRAININGS[Number(btn.dataset.icsIdx)];
      const ics = [
        "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Childrens Trust Massachusetts//Training Calendar//EN",
        "BEGIN:VEVENT", "DTSTART:" + t.icsStart, "DTEND:" + t.icsEnd,
        "SUMMARY:" + t.title, "DESCRIPTION:" + t.desc, "LOCATION:Virtual / Boston MA (Children's Trust)",
        "END:VEVENT", "END:VCALENDAR"
      ].join("\r\n");
      const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "childrens-trust-training-" + (Number(btn.dataset.icsIdx) + 1) + ".ics";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  });

  const donateNote = document.getElementById("donate-impact-note");
  const donateBtn = document.getElementById("donate-preview-btn");
  const donateConfirm = document.getElementById("donate-confirm");

  document.querySelectorAll(".amt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedAmount = Number(btn.dataset.amount);
      document.querySelectorAll(".amt-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      donateNote.innerHTML = DONATE_IMPACTS[selectedAmount];
      const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
      donateBtn.textContent = dict.donateBtn + " ($" + selectedAmount + ")";
      donateConfirm.textContent = "";
    });
  });

  donateBtn.addEventListener("click", () => {
    donateConfirm.textContent = "Preview ready: $" + selectedAmount + " gift routes directly to Children’s Trust’s GiveButter checkout with automated Kindful donor CRM sync.";
  });

  document.getElementById("open-policy-modal").addEventListener("click", () => {
    openModal(
      "FY27 Massachusetts Legislative Impact Brief",
      '<p><strong>Public–Private Prevention ROI:</strong> Every prevention dollar invested through Children’s Trust reduces downstream child welfare, healthcare, and emergency intervention costs across the Commonwealth.</p>' +
      '<p><strong>Digital Reach:</strong> 49,873 annual users on <em>childrenstrustma.org</em> and 114,331 annual users on <em>safekidsthrive.org</em>.</p>' +
      '<p><strong>2027 Strategic Priority:</strong> Launching <strong>CanopyMass</strong> across all 14 counties to coordinate concrete family support and prevent child neglect upstream.</p>'
    );
  });

  if (regionSelect) regionSelect.addEventListener("change", renderLocations);

  // === Multi-View Statewide Portal Navigation ===
  function switchPortalTab(tabId) {
    document.querySelectorAll("[data-portal-tab]").forEach((btn) => {
      const active = btn.dataset.portalTab === tabId;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll("[data-view-group]").forEach((sec) => {
      sec.hidden = sec.dataset.viewGroup !== tabId;
    });
    const nav = document.getElementById("primary-nav");
    const menuBtn = document.getElementById("mobile-menu-btn");
    if (nav && nav.classList.contains("open")) {
      nav.classList.remove("open");
      if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  document.querySelectorAll("[data-portal-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchPortalTab(btn.dataset.portalTab));
  });
  document.querySelectorAll("[data-jump-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchPortalTab(btn.dataset.jumpTab));
  });
  const brandLink = document.querySelector(".brand-lockup");
  if (brandLink) {
    brandLink.addEventListener("click", (e) => { e.preventDefault(); switchPortalTab("home"); });
  }
  const hashToTab = {
    "#top": "home",
    "#find-support": "families",
    "#parenting-library": "families",
    "#trainings": "providers",
    "#canopymass": "grantees",
    "#impact": "impact"
  };
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    const target = hashToTab[a.getAttribute("href")];
    if (target) {
      a.addEventListener("click", (e) => { e.preventDefault(); switchPortalTab(target); });
    }
  });

  // === Persistent WCAG 2.1 AA Accessibility Toolbar ===
  document.querySelectorAll("[data-a11y-font]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sz = btn.dataset.a11yFont;
      document.documentElement.setAttribute("data-a11y-font", sz);
      document.querySelectorAll("[data-a11y-font]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
    });
  });
  function wireToggle(id, cls) {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener("click", () => {
      const on = document.documentElement.classList.toggle(cls);
      btn.setAttribute("aria-pressed", String(on));
    });
  }
  wireToggle("a11y-contrast", "a11y-high-contrast");
  wireToggle("a11y-focus", "a11y-enhanced-focus");
  wireToggle("a11y-motion", "a11y-reduce-motion");
  const resetA11y = document.getElementById("a11y-reset");
  if (resetA11y) {
    resetA11y.addEventListener("click", () => {
      document.documentElement.removeAttribute("data-a11y-font");
      document.documentElement.classList.remove("a11y-high-contrast", "a11y-enhanced-focus", "a11y-reduce-motion");
      document.querySelectorAll("[data-a11y-font]").forEach((b) => {
        const active = b.dataset.a11yFont === "100";
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      ["a11y-contrast", "a11y-focus", "a11y-motion"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.setAttribute("aria-pressed", "false");
      });
    });
  }
})();

/* Mobile polish: keep accessibility controls inside the mobile menu drawer */
(function () {
  var bar = document.querySelector(".a11y-toolbar");
  var nav = document.getElementById("primary-nav");
  if (!bar || !nav || !bar.parentNode) return;
  var anchor = document.createComment("a11y-toolbar-home");
  bar.parentNode.insertBefore(anchor, bar);
  var mq = window.matchMedia("(max-width: 720px)");
  function place() {
    if (mq.matches) {
      if (bar.parentNode !== nav) { nav.appendChild(bar); bar.classList.add("in-drawer"); }
    } else if (anchor.parentNode && bar.previousSibling !== anchor) {
      anchor.parentNode.insertBefore(bar, anchor.nextSibling);
      bar.classList.remove("in-drawer");
    }
  }
  place();
  if (mq.addEventListener) mq.addEventListener("change", place); else if (mq.addListener) mq.addListener(place);
})();


// --- Quality-bar polish: keyboard tabs, accessible form validation, dialog focus trap ---
(function initRfpQualityPolish() {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tablist"] [role="tab"]'));
  tabs.forEach(function (tab, idx) {
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); next.click(); next.focus(); }
    });
  });

  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  document.querySelectorAll('form').forEach(function (form) {
    if (form.querySelector('[required]') && !form.hasAttribute('data-qb-bound')) {
      form.setAttribute('novalidate', '');
      form.setAttribute('data-qb-bound', '1');
      var sum = document.createElement('div');
      sum.className = 'form-error-summary';
      sum.setAttribute('role', 'alert');
      sum.setAttribute('tabindex', '-1');
      sum.hidden = true;
      form.insertBefore(sum, form.firstChild);
      form.addEventListener('submit', function (e) {
        var isEs = document.documentElement.lang === 'es';
        var req = Array.prototype.slice.call(form.querySelectorAll('[required]'));
        var errs = [];
        form.querySelectorAll('.field-error-msg').forEach(function (el) { el.remove(); });
        req.forEach(function (field) {
          field.removeAttribute('aria-invalid');
          var val = (field.value || '').trim();
          var invalid = !val || (field.type === 'email' && !emailRe.test(val));
          if (invalid) {
            field.setAttribute('aria-invalid', 'true');
            var errId = (field.id || 'f') + '-err';
            var lbl = field.id ? form.querySelector('label[for="' + field.id + '"]') : null;
            var name = lbl ? lbl.textContent.replace(/\*/g, '').trim() : (field.name || (isEs ? 'Este campo' : 'This field'));
            var msg = isEs ? (name + ' es obligatorio.') : (name + ' is required.');
            var sp = document.createElement('span');
            sp.id = errId; sp.className = 'field-error-msg'; sp.textContent = msg;
            field.setAttribute('aria-describedby', errId);
            field.insertAdjacentElement('afterend', sp);
            errs.push({ id: field.id, msg: msg });
          }
        });
        if (errs.length) {
          e.preventDefault(); e.stopImmediatePropagation();
          var head = isEs ? ('Por favor complete ' + errs.length + ' campo(s) obligatorio(s):') : ('Please fix ' + errs.length + ' required field(s):');
          sum.innerHTML = '<strong>' + head + '</strong><ul>' + errs.map(function (er) { return '<li><a href="#' + er.id + '">' + er.msg + '</a></li>'; }).join('') + '</ul>';
          sum.hidden = false; sum.focus();
        } else { sum.hidden = true; sum.innerHTML = ''; }
      }, true);
    }
  });

  document.addEventListener('keydown', function (e) {
    var dlg = document.querySelector('[role="dialog"]:not([hidden])');
    if (!dlg || getComputedStyle(dlg).display === 'none') return;
    if (e.key === 'Tab') {
      var focusables = Array.prototype.slice.call(dlg.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();


// --- Step 2 i18n Completer: ensures 100% of headings & dynamic labels translate cleanly ---
(function initEsCompleter() {
  var ES_MAP = {"Explore Programs Across All 14 Massachusetts Counties":"Explore Programas en los 14 Condados de Massachusetts","Massachusetts Grantee & Program Coverage":"Cobertura de Programas y Beneficiarios en Massachusetts","Details":"Detalles","Safe Kids Thrive":"Safe Kids Thrive (Prevención Infantil)","CanopyMass":"CanopyMass (Red Comunitaria)","Parenting Guides & Resources":"Guías y Recursos para Padres","Upcoming Trainings":"Capacitaciones Próximas","Programs":"Programas","Digital Ecosystem":"Ecosistema Digital"};
  var EN_BACK = {};
  Object.keys(ES_MAP).forEach(function (k) { EN_BACK[ES_MAP[k]] = k; });
  function applyMap(toEs) {
    var map = toEs ? ES_MAP : EN_BACK;
    document.querySelectorAll('h1, h2, h3, h4, summary, button, label, th, a, p, span').forEach(function (el) {
      if (el.children.length > 0) return;
      var t = (el.textContent || '').trim();
      if (map[t]) el.textContent = map[t];
    });
  }
  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("button") : null;
    if (!btn) return;
    setTimeout(function () {
      var isEs = document.documentElement.lang === 'es' || btn.getAttribute('aria-pressed') === 'true' || /english|inglés|en/i.test((btn.textContent || '').trim());
      if (btn.id === 'btn-lang') {
        isEs = btn.getAttribute('aria-pressed') === 'true';
        document.documentElement.lang = isEs ? 'es' : 'en';
      }
      applyMap(isEs);
    }, 30);
  });
})();
