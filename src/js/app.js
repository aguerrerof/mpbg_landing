const DEFAULT_LOCALE = 'es';
const STORAGE_KEY = 'mpbg-locale';
const SUPPORTED_LOCALES = ['es', 'en'];

const translations = {
  es: {
    meta: {
      title: 'MPBG Consulting | Consultoría, software a medida y equipos IT',
      description: 'Ayudamos a empresas con consultoría tecnológica, software a medida, mantenimiento y mejora de sistemas existentes y refuerzo de equipos IT.',
      socialDescription: 'Consultoría tecnológica, software a medida, mejora de sistemas existentes y refuerzo de equipos IT para empresas.',
      keywords: 'consultoria tecnologica, desarrollo de software, staff augmentation, arquitectura de software, laravel, python, microservicios, n8n automatizacion, sercop, mpbg consulting'
    },
    locale: {
      esLabel: 'Español',
      enLabel: 'Inglés'
    },
    nav: {
      services: 'Qué hacemos',
      stack: 'Capacidades',
      caseStudy: 'Experiencia',
      schedule: 'Agendar',
      menu: 'Abrir menú'
    },
   hero: {
      badge: 'Acompañamos decisiones tecnológicas de negocio',
      title: 'Consultoría, software a medida y equipos IT para tu empresa',
      description: 'Te ayudamos a tomar mejores decisiones tecnológicas, crear herramientas a la medida de tu operación y mejorar los sistemas que ya usas. Hablamos de objetivos, tiempos y resultados en el lenguaje de tu negocio.',
      primaryCta: 'Agenda una primera conversación sin costo'
    },
    skills: {
      tag: 'Lo que sabemos hacer',
      title: 'Capacidades técnicas para resolver retos de negocio',
      desc: 'Combinamos experiencia en desarrollo, infraestructura, datos, automatización e inteligencia artificial para hacer que la tecnología funcione para tu empresa.',
      backend: { title: 'Backend' },
      frontend: { title: 'Frontend & Móvil' },
      db: { title: 'Bases de Datos' },
      cloud: { title: 'Cloud & DevOps' },
      auto: {
        title: 'Automatización, ERP y pagos',
        payments: 'Experiencia implementando más de dos pasarelas de pago, entre ellas Pagoplux y Nuvei.'
      },
      ai: { title: 'IA Generativa & Modelos' }
    },
    case: {
      badge: '✨ Caso de Éxito Real',
      title: 'Caso de éxito: Sniffy - Transformación de una operación logística en una plataforma escalable.',
      desc: 'En MPBG Consulting mejoramos la operación logística de Sniffy con más velocidad, control centralizado y una base lista para crecer. Implementamos la pasarela de pagos Pagoplux y tenemos experiencia integrando más de dos pasarelas, incluidas Pagoplux y Nuvei.',
      payments: 'Implementación de Pagoplux y experiencia con más de dos pasarelas de pago, incluidas Nuvei y otras.',
      manualTasks: 'Reducción de tareas manuales',
      traceability: 'Trazabilidad y control total',
      delivery1: 'Migración de Firestore a PostgreSQL',
      delivery2: 'Integración con empresas de mensajería',
      delivery3: 'Panel de operación y auditoría interna',
      cta: 'Conversemos sobre tu operación →'
    },
    experience: {
      teaserTag: 'Experiencia con IA · EPCORP',
      teaserTitle: 'Claude para el trabajo de todos los días',
      teaserDesc: 'Capacitación práctica, Claude Skills y asesoría para implementar herramientas de IA.',
      teaserCta: 'Ver la experiencia completa →',
      aiLabel: 'IA en el trabajo',
      stepTraining: 'Aprender',
      stepSkills: 'Practicar',
      stepAdoption: 'Aplicar'
    },
    experiencePage: {
      meta: {
        title: 'Experiencias de consultoría y desarrollo | MPBG Consulting',
        description: 'Conoce experiencias de MPBG Consulting: consultoría de IA para EPCORP y mejora de la operación logística de Sniffy con integración de Pagoplux.',
        socialDescription: 'Consultoría tecnológica, adopción de IA, desarrollo de software e integración de pagos para operaciones reales.',
        keywords: 'casos de éxito, consultoría tecnológica, integración Pagoplux, EPCORP, Sniffy, staff augmentation'
      },
      eyebrow: 'Experiencia MPBG',
      title: 'Tecnología aplicada a retos reales',
      intro: 'Acompañamos a nuestros clientes con asesoría, formación y soluciones que mejoran su forma de trabajar.',
      ctaTitle: '¿Tienes un reto parecido?',
      ctaDesc: 'Conversemos sobre lo que tu empresa necesita resolver.',
      cta: 'Agendar una conversación',
      back: 'Volver a servicios'
    },
    contact: {
      sub: 'Proceso de Admisión Técnica',
      title: 'Inicia tu consultoría técnica corporativa',
      desc: 'Completa tus requerimientos a continuación; al enviarlos, podrás agendar inmediatamente tu videollamada con nuestro equipo de consultores.'
    },
    form: {
      stepTag: 'Paso 1 de 2',
      heading: 'Requerimientos del proyecto',
      name: 'Nombre y Apellido *',
      email: 'Correo Electrónico *',
      company: 'Empresa / Proyecto *',
      q1: 'Área de apoyo técnico *',
      selectOpt: 'Selecciona una opción...',
      q2: 'Presupuesto estimado *',
      selectRange: 'Selecciona un rango...',
      challenge: 'Cuéntenos algo que nos ayude a prepararnos para la reunión:',
      error: 'Por favor completa todos los campos obligatorios.',
      btn: 'Continuar a agendar videollamada'
    },
    video: {
      badge: '🟢 Paso 2 de 2: Videollamada técnica (30 min)',
      title: 'Selecciona fecha y hora en el calendario',
      loading: 'Cargando disponibilidad de consultores...'
    },
    direct: {
      title: '¿Prefieres contacto directo?'
    },
    epcorp: {
      eyebrow: 'Consultoría de IA · EPCORP',
      title: 'Claude para el trabajo de todos los días',
      clientIntro: 'Acompañamos a',
      clientOutro: 'a llevar la inteligencia artificial a su trabajo diario.',
      aiLabel: 'IA aplicada al trabajo',
      trainingTitle: 'Capacitación práctica',
      trainingDesc: 'Claude y modelos de lenguaje aplicados a tareas cotidianas.',
      skillsTitle: 'Claude Skills',
      skillsDesc: 'Guías reutilizables para hacer tareas frecuentes más consistentes.',
      platformTitle: 'Asesoría e implementación',
      platformDesc: 'Levantamiento de información y asesoría para implementar una plataforma que permite buscar y analizar documentos de trabajo.'
    },
    services: {
      tag: 'Cómo ayudamos a tu empresa',
      title: 'Apoyo tecnológico para cada etapa del negocio',
      intro: 'Elegimos el camino junto a tu equipo, según el reto, el contexto y las prioridades de la empresa.',
      consulting: {
        label: '01 · Claridad',
        title: 'Consultoría tecnológica',
        painPoint: '¿Necesitas claridad para decidir qué hacer con la tecnología de tu empresa?',
        description: 'Revisamos tus necesidades y opciones para que puedas priorizar inversiones, reducir riesgos y definir un plan claro.'
      },
      software: {
        label: '02 · Creación',
        title: 'Software hecho para tu operación',
        painPoint: '¿Tus herramientas actuales no se ajustan a cómo trabaja tu empresa?',
        description: 'Creamos herramientas digitales ajustadas a la forma en que trabaja tu empresa y a los problemas que necesita resolver.'
      },
      legacy: {
        label: '03 · Continuidad',
        title: 'Mejora de sistemas existentes',
        painPoint: '¿Dependes de un sistema antiguo que sigue siendo importante para el negocio?',
        description: 'Mantenemos y renovamos sistemas importantes para tu negocio, incluso si llevan años en uso, para que sigan siendo útiles y confiables.'
      },
      staff: {
        label: '04 · Capacidad',
        title: 'Refuerzo para tu equipo (staff augmentation)',
        painPoint: '¿Necesitas más capacidad o conocimientos especializados por un tiempo?',
        description: 'Sumamos especialistas a tu equipo por el tiempo que el proyecto requiera, integrados a tus prioridades y forma de trabajo.'
      }
    }
  },
  en: {
    meta: {
      title: 'MPBG Consulting | Technology consulting, custom software and IT teams',
      description: 'We help businesses with technology consulting, custom software, maintenance and improvement of existing systems, and IT team augmentation.',
      socialDescription: 'Technology consulting, custom software, improvement of existing systems, and IT team augmentation for businesses.',
      keywords: 'tech consulting, software development, staff augmentation, software architecture, devops, laravel, python, microservices, n8n automation, mpbg consulting'
    },
    locale: {
      esLabel: 'Spanish',
      enLabel: 'English'
    },
    nav: {
      services: 'What we do',
      stack: 'Capabilities',
      caseStudy: 'Experience',
      schedule: 'Book',
      menu: 'Open menu'
    },
    hero: {
      badge: 'Technology guidance for business decisions',
      title: 'Consulting, custom software and IT teams for your business',
      description: 'We help you make better technology decisions, build tools that fit your operations, and improve the systems you already use. We discuss goals, timing, and outcomes in business terms.',
      primaryCta: 'Book a free introductory call'
    },
    skills: {
      tag: 'What we know how to do',
      title: 'Technical capabilities for business challenges',
      desc: 'We combine experience in software, infrastructure, data, automation, and AI to make technology work for your business.',
      backend: { title: 'Backend' },
      frontend: { title: 'Frontend & Mobile' },
      db: { title: 'Databases' },
      cloud: { title: 'Cloud & DevOps' },
      auto: {
        title: 'Automation, ERP & payments',
        payments: 'Experience implementing more than two payment gateways, including Pagoplux and Nuvei.'
      },
      ai: { title: 'Generative AI & Models' }
    },
    case: {
      badge: '✨ Real Case Study',
      title: 'Case study: Sniffy - Transforming a logistics operation into a scalable platform.',
      desc: 'At MPBG Consulting we improved Sniffy’s logistics operations with faster workflows, centralized control, and a foundation for growth. We implemented the Pagoplux payment gateway and have experience integrating more than two gateways, including Pagoplux and Nuvei.',
      payments: 'Pagoplux implementation and experience with more than two payment gateways, including Nuvei and others.',
      manualTasks: 'Reduction in manual tasks',
      traceability: 'End-to-end traceability and control',
      delivery1: 'Migration from Firestore to PostgreSQL',
      delivery2: 'Integration with courier services',
      delivery3: 'Operations dashboard and internal audit',
      cta: 'Let’s discuss your operations →'
    },
    experience: {
      teaserTag: 'AI consulting · EPCORP',
      teaserTitle: 'Claude for everyday work',
      teaserDesc: 'Practical training, Claude Skills, and guidance to implement AI tools.',
      teaserCta: 'See the full experience →',
      aiLabel: 'AI at work',
      stepTraining: 'Learn',
      stepSkills: 'Practice',
      stepAdoption: 'Apply'
    },
    experiencePage: {
      meta: {
        title: 'Consulting and software project experience | MPBG Consulting',
        description: 'Explore MPBG Consulting work: AI consulting for EPCORP and logistics operations improvement for Sniffy, including Pagoplux payment integration.',
        socialDescription: 'Technology consulting, AI adoption, software development, and payment integrations for real business operations.',
        keywords: 'case studies, technology consulting, Pagoplux integration, EPCORP, Sniffy, staff augmentation'
      },
      eyebrow: 'MPBG experience',
      title: 'Technology applied to real challenges',
      intro: 'We support clients with advice, training, and solutions that improve the way they work.',
      ctaTitle: 'Facing a similar challenge?',
      ctaDesc: 'Let’s discuss what your business needs to solve.',
      cta: 'Schedule a conversation',
      back: 'Back to services'
    },
    contact: {
      sub: 'Technical Admission Process',
      title: 'Start your corporate technical consulting',
      desc: 'Complete your requirements below; upon submission, you can immediately schedule your video call with our consulting team.'
    },
    form: {
      stepTag: 'Step 1 of 2',
      heading: 'Project Requirements',
      name: 'Full Name *',
      email: 'Email Address *',
      company: 'Company / Project *',
      q1: 'Technical Support Area *',
      selectOpt: 'Select an option...',
      q2: 'Estimated Budget *',
      selectRange: 'Select a range...',
      challenge: 'Tell us something that helps us prepare for the call:',
      error: 'Please fill out all required fields.',
      btn: 'Continue to schedule video call'
    },
    video: {
      badge: '🟢 Step 2 of 2: Technical Video Call (30 min)',
      title: 'Select date and time on the calendar',
      loading: 'Loading consultant availability...'
    },
    direct: {
      title: 'Prefer direct contact?'
    },
    epcorp: {
      eyebrow: 'AI consulting · EPCORP',
      title: 'Claude for everyday work',
      clientIntro: 'We supported',
      clientOutro: 'in bringing AI into everyday work.',
      aiLabel: 'AI applied to work',
      trainingTitle: 'Practical training',
      trainingDesc: 'Claude and language models applied to everyday tasks.',
      skillsTitle: 'Claude Skills',
      skillsDesc: 'Reusable guides that make recurring tasks more consistent.',
      platformTitle: 'Advisory and implementation',
      platformDesc: 'Information gathering and guidance to implement a platform for searching and analyzing work documents.'
    },
    services: {
      tag: 'How we help your business',
      title: 'Technology support for every stage of business',
      intro: 'We choose the path with your team, based on the challenge, context, and business priorities.',
      consulting: {
        label: '01 · Clarity',
        title: 'Technology consulting',
        painPoint: 'Need clarity on what to do with your company’s technology?',
        description: 'We review your needs and options so you can prioritize investments, reduce risks, and define a clear plan.'
      },
      software: {
        label: '02 · Creation',
        title: 'Software built for your operations',
        painPoint: 'Do your current tools fail to fit the way your company works?',
        description: 'We build digital tools tailored to the way your company works and the problems it needs to solve.'
      },
      legacy: {
        label: '03 · Continuity',
        title: 'Improve existing systems',
        painPoint: 'Do you rely on an older system that remains important to your business?',
        description: 'We maintain and update important business systems, even those used for years, so they remain useful and dependable.'
      },
      staff: {
        label: '04 · Capacity',
        title: 'Extra support for your team (staff augmentation)',
        painPoint: 'Do you need more capacity or specialized skills for a while?',
        description: 'We add specialists to your team for as long as the project requires, aligned with your priorities and ways of working.'
      }
    }
  }
};

const safeGetStoredLocale = () => {
  try {
    const locale = window.localStorage.getItem(STORAGE_KEY);
    return SUPPORTED_LOCALES.includes(locale) ? locale : null;
  } catch {
    return null;
  }
};

const safeSetStoredLocale = locale => {
  try { window.localStorage.setItem(STORAGE_KEY, locale); } catch {}
};

const getUrlLocale = () => {
  const params = new URLSearchParams(window.location.search);
  const locale = params.get('lang');
  return SUPPORTED_LOCALES.includes(locale) ? locale : null;
};

const getTranslation = (locale, key) => {
  const value = key.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), translations[locale]);
  return typeof value === 'string' ? value : '';
};

const updateLanguageButtons = locale => {
  document.querySelectorAll('[data-lang-switch]').forEach(button => {
    const isActive = button.dataset.langSwitch === locale;
    button.setAttribute('aria-pressed', String(isActive));
    button.classList.toggle('bg-blue-100', isActive);
    button.classList.toggle('text-blue-950', isActive);
    button.classList.toggle('border-blue-100', isActive);
    button.classList.toggle('bg-blue-900/60', !isActive);
    button.classList.toggle('text-blue-200', !isActive);
    button.classList.toggle('border-blue-800', !isActive);
  });
};

const renderLocalizedContent = locale => {
  const meta = document.body?.dataset.page === 'experiences'
    ? translations[locale]?.experiencePage?.meta
    : translations[locale]?.meta;
  if (meta) {
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
    ['meta[property="og:description"]', 'meta[name="twitter:description"]'].forEach(selector => {
      const socialDescription = document.querySelector(selector);
      if (socialDescription) socialDescription.setAttribute('content', meta.socialDescription || meta.description);
    });
    ['meta[property="og:title"]', 'meta[name="twitter:title"]'].forEach(selector => {
      const socialTitle = document.querySelector(selector);
      if (socialTitle) socialTitle.setAttribute('content', meta.title);
    });
    const keywordsEl = document.querySelector('meta[name="keywords"]');
    if (keywordsEl) keywordsEl.setAttribute('content', meta.keywords);
  }

  document.querySelectorAll('[data-i18n]').forEach(element => {
    const translation = getTranslation(locale, element.dataset.i18n);
    if (translation) {
      element.innerHTML = translation;
    }
  });
};

let currentLocale = getUrlLocale() || safeGetStoredLocale() || DEFAULT_LOCALE;

const applyLocale = (locale, options = {}) => {
  const normalizedLocale = SUPPORTED_LOCALES.includes(locale) ? locale : DEFAULT_LOCALE;
  const { persist = true } = options;
  currentLocale = normalizedLocale;
  renderLocalizedContent(normalizedLocale);
  updateLanguageButtons(normalizedLocale);
  if (persist) safeSetStoredLocale(normalizedLocale);
};

applyLocale(currentLocale, { persist: false });

document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  const closeMobileMenu = () => {
    if (mobileMenu) mobileMenu.classList.add('hidden');
  };

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', event => {
      event.stopPropagation();
      mobileMenu.classList.toggle('hidden');
    });
    mobileLinks.forEach(link => { link.addEventListener('click', closeMobileMenu); });
    document.addEventListener('click', event => {
      if (!mobileMenu.contains(event.target) && !menuBtn.contains(event.target)) {
        closeMobileMenu();
      }
    });
  }

  document.querySelectorAll('[data-lang-switch]').forEach(button => {
    button.addEventListener('click', () => {
      applyLocale(button.dataset.langSwitch);
      closeMobileMenu();
    });
  });

  const stepFormContainer = document.getElementById('step-form-container');
  const stepVideoContainer = document.getElementById('step-video-container');
  const backToFormBtn = document.getElementById('back-to-form-btn');
  
  const unifiedForm = document.getElementById('unified-challenge-form');
  const unifiedError = document.getElementById('unified-error');
  const unifiedName = document.getElementById('unified-name');
  const unifiedEmail = document.getElementById('unified-email');
  const unifiedCompany = document.getElementById('unified-company');
  const unifiedArea = document.getElementById('unified-area');
  const unifiedBudget = document.getElementById('unified-budget');
  const unifiedChallenge = document.getElementById('unified-challenge');

  let calendlyLoaded = false;

  const loadCalendlyWidget = (prefillData) => {
    const container = document.getElementById('video-embed-container');
    const loader = document.getElementById('calendly-loader');

    const hideLoader = () => {
      if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 300);
      }
    };

    const calendlyConfig = {
      url: 'https://calendly.com/mpbg-agent/30min?hide_landing_page_details=1&hide_gdpr_banner=1',
      parentElement: container,
      prefill: {
        name: prefillData.name,
        email: prefillData.email,
        customAnswers: {
          a1: prefillData.combinedDetails 
        }
      }
    };

    if (window.Calendly) {
      if (!calendlyLoaded) {
        window.Calendly.initInlineWidget(calendlyConfig);
        calendlyLoaded = true;
      }
      setTimeout(hideLoader, 800);
    } else {
      const script = document.createElement('script');
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      script.onload = () => {
        if (container && window.Calendly) {
          window.Calendly.initInlineWidget(calendlyConfig);
          calendlyLoaded = true;
          setTimeout(hideLoader, 800);
        }
      };
      document.body.appendChild(script);
    }
  };

  if (unifiedForm) {
    unifiedForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!unifiedName.value || !unifiedEmail.value || !unifiedCompany.value || !unifiedArea.value || !unifiedBudget.value) {
        if (unifiedError) unifiedError.classList.remove('hidden');
        return;
      }
      if (unifiedError) unifiedError.classList.add('hidden');

      const combinedDetails = 
        `Empresa / Cargo: ${unifiedCompany.value} | ` +
        `Área de Apoyo: ${unifiedArea.value} | ` +
        `Presupuesto: ${unifiedBudget.value} | ` +
        `Detalle del Proyecto: ${unifiedChallenge.value || 'N/A'}`;

      stepFormContainer.classList.add('hidden');
      stepVideoContainer.classList.remove('hidden');

      loadCalendlyWidget({
        name: unifiedName.value,
        email: unifiedEmail.value,
        combinedDetails: combinedDetails
      });
    });
  }

  if (backToFormBtn) {
    backToFormBtn.addEventListener('click', () => {
      stepVideoContainer.classList.add('hidden');
      stepFormContainer.classList.remove('hidden');
    });
  }
});
