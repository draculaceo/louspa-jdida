export type Language = 'fr' | 'ar' | 'en';

export type ServiceId = 'hammam' | 'massage' | 'spa';

/**
 * Editable business configuration for Lou Spa Hammam Massage.
 * Update opening hours, service descriptions, optional prices/durations,
 * or image paths here without modifying layout components.
 */
export const BUSINESS_INFO = {
  brandName: 'Lou Spa',
  fullName: 'Lou Spa Hammam Massage',
  city: 'El Jadida',
  country: 'Morocco',
  whatsappNumber: '212706118845',
  phoneDisplay: '07 06 11 88 45',
  phoneHref: 'tel:+212706118845',
  address: '251 Av Chaibia Talal, El Jadida, Morocco',
  addressFr: '251 Av Chaibia Talal, El Jadida, Maroc',
  addressAr: '251 شارع الشعيبية طلال، الجديدة، المغرب',
  websiteDisplay: 'louspa.ma',
  websiteUrl: 'https://louspa.ma',
  googleMapsUrl:
    'https://www.google.com/maps/place/Lou+Spa+Hammam+Massage/@33.2219923,-8.4971585,17z',
  /**
   * Direct Google Review link. Replace with your Google Business Profile short review link
   * (e.g. https://g.page/r/YOUR_CODE/review) when ready.
   */
  googleReviewUrl:
    'https://www.google.com/maps/place/Lou+Spa+Hammam+Massage/@33.2219923,-8.4971585,17z',
  coordinates: {
    lat: 33.2219923,
    lng: -8.4971585,
  },
  /**
   * Editable opening hours. Update open/close times in one place.
   */
  hours: {
    open: '10:00',
    close: '21:00',
    days: [
      { key: 'monday', open: '10:00', close: '21:00' },
      { key: 'tuesday', open: '10:00', close: '21:00' },
      { key: 'wednesday', open: '10:00', close: '21:00' },
      { key: 'thursday', open: '10:00', close: '21:00' },
      { key: 'friday', open: '10:00', close: '21:00' },
      { key: 'saturday', open: '10:00', close: '21:00' },
      { key: 'sunday', open: '10:00', close: '21:00' },
    ],
  },
  /**
   * Confirmed real photographs of Lou Spa Hammam Massage.
   */
  images: {
    hero: `${import.meta.env.BASE_URL}assets/images/lou-spa-hammam-el-jadida-hero.jpeg`,
    hammam: `${import.meta.env.BASE_URL}assets/images/lou-spa-hammam-traditionnel-el-jadida.jpeg`,
    massage: `${import.meta.env.BASE_URL}assets/images/lou-spa-hammam-el-jadida-hero.jpeg`,
    spa: `${import.meta.env.BASE_URL}assets/images/lou-spa-espace-detente-el-jadida.jpeg`,
    about: `${import.meta.env.BASE_URL}assets/images/lou-spa-massage-el-jadida.jpeg`,
  },
} as const;

export interface EditableServiceContent {
  id: ServiceId;
  number: string;
  title: string;
  description: string;
  /** Leave empty unless confirmed prices are ready to display */
  priceNote: string;
  /** Leave empty unless confirmed durations are ready to display */
  durationNote: string;
  ctaLabel: string;
  whatsappServiceName: string;
  imageAlt: string;
}

export interface TranslationBundle {
  dir: 'ltr' | 'rtl';
  htmlLang: string;
  mapLang: string;
  metaDescription: string;
  nav: {
    home: string;
    services: string;
    about: string;
    contact: string;
    bookCta: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    languageSwitcherLabel: string;
  };
  hero: {
    eyebrow: string;
    heading: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    scrollLabel: string;
    imageAlt: string;
  };
  servicesSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: EditableServiceContent[];
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    locationNote: string;
    ctaLabel: string;
    imageAlt: string;
  };
  whyVisit: {
    eyebrow: string;
    heading: string;
    items: {
      number: string;
      title: string;
      detail: string;
    }[];
  };
  hoursSection: {
    eyebrow: string;
    openEveryDayLabel: string;
    heading: string;
    summaryDays: string;
    summaryHours: string;
    note: string;
    ctaLabel: string;
    dayNames: Record<string, string>;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    addressLabel: string;
    addressValue: string;
    phoneLabel: string;
    hoursLabel: string;
    hoursValue: string;
    websiteLabel: string;
    whatsappBtn: string;
    callBtn: string;
    directionsBtn: string;
    mapTitle: string;
    composer: {
      heading: string;
      subtitle: string;
      nameLabel: string;
      namePlaceholder: string;
      serviceLabel: string;
      servicePlaceholder: string;
      dateLabel: string;
      timeLabel: string;
      timePlaceholder: string;
      submitBtn: string;
    };
  };
  googleReview: {
    eyebrow: string;
    heading: string;
    description: string;
    primaryCta: string;
    privateFeedbackLabel: string;
    privateFeedbackCta: string;
    draftHeading: string;
    ratingLabel: string;
    ratingLabels: string[];
    commentLabel: string;
    commentPlaceholder: string;
    copyBtn: string;
    copiedBtn: string;
    openGoogleBtn: string;
    helperNote: string;
  };
  footer: {
    description: string;
    navigationTitle: string;
    servicesTitle: string;
    contactTitle: string;
    hoursTitle: string;
    hoursSummary: string;
    whatsappLinkLabel: string;
    reviewLinkLabel: string;
    copyright: string;
  };
  floatingWhatsapp: {
    label: string;
    ariaLabel: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  fr: {
    dir: 'ltr',
    htmlLang: 'fr',
    mapLang: 'fr',
    metaDescription:
      'Lou Spa Hammam Massage à El Jadida, Maroc — Un espace dédié à la détente, au hammam traditionnel, au massage et au bien-être. Ouvert tous les jours de 10:00 à 21:00. Réservation sur WhatsApp.',
    nav: {
      home: 'Accueil',
      services: 'Services',
      about: 'À propos',
      contact: 'Contact',
      bookCta: 'Réserver',
      menuOpenLabel: 'Ouvrir le menu',
      menuCloseLabel: 'Fermer le menu',
      languageSwitcherLabel: 'Choisir la langue',
    },
    hero: {
      eyebrow: 'LOU SPA HAMMAM MASSAGE · EL JADIDA',
      heading: 'Hammam & massage à El Jadida. Une parenthèse de bien-être.',
      description:
        "Offrez-vous un moment de détente et découvrez l'univers du hammam et du massage chez Lou Spa.",
      primaryCta: 'Réserver sur WhatsApp',
      secondaryCta: 'Découvrir nos services',
      scrollLabel: 'Défiler',
      imageAlt: 'Intérieur apaisant du Lou Spa Hammam Massage à El Jadida',
    },
    servicesSection: {
      eyebrow: 'EXPÉRIENCES',
      heading: 'Nos Services',
      subtitle: 'Découvrez nos expériences de détente et de bien-être.',
      items: [
        {
          id: 'hammam',
          number: '01',
          title: 'Hammam',
          description:
            "Retrouvez l'authenticité du hammam traditionnel dans une atmosphère calme et chaleureuse. Une invitation à ralentir, à respirer profondément et à savourer un véritable rituel de détente.",
          priceNote: '',
          durationNote: '',
          ctaLabel: 'Réserver un Hammam',
          whatsappServiceName: 'Hammam',
          imageAlt: 'Espace Hammam traditionnel chez Lou Spa à El Jadida',
        },
        {
          id: 'massage',
          number: '02',
          title: 'Massage',
          description:
            "Un moment dédié au relâchement et à l'apaisement. Laissez-vous porter par une ambiance douce et sereine, pensée pour vous offrir une pause de relaxation loin du rythme quotidien.",
          priceNote: '',
          durationNote: '',
          ctaLabel: 'Réserver un Massage',
          whatsappServiceName: 'Massage',
          imageAlt: 'Salle de massage calme et épurée chez Lou Spa',
        },
        {
          id: 'spa',
          number: '03',
          title: 'Spa & Bien-être',
          description:
            "Plongez dans l'univers du spa et accordez-vous une parenthèse harmonieuse dédiée à votre confort et à votre sérénité, au cœur de notre établissement à El Jadida.",
          priceNote: '',
          durationNote: '',
          ctaLabel: 'Réserver Spa & Bien-être',
          whatsappServiceName: 'Spa & Bien-être',
          imageAlt: 'Espace Spa et Bien-être chez Lou Spa El Jadida',
        },
      ],
    },
    about: {
      eyebrow: 'À PROPOS · EL JADIDA',
      heading: 'Bienvenue chez Lou Spa',
      paragraphs: [
        "Situé sur l'avenue Chaibia Talal à El Jadida, Lou Spa Hammam Massage est un lieu pensé pour celles et ceux qui recherchent le calme, la simplicité et l'attention portée au bien-être.",
        "Dans un cadre épuré aux matières douces et à l'atmosphère apaisante, chaque visite est une parenthèse hors du temps. Que vous veniez pour un hammam, un massage ou un moment de spa, nous vous accueillons tous les jours pour vous offrir un véritable instant de détente.",
      ],
      locationNote: '251 Av Chaibia Talal · El Jadida, Maroc',
      ctaLabel: 'Planifier votre visite sur WhatsApp',
      imageAlt: 'Architecture intérieure sereine de Lou Spa à El Jadida',
    },
    whyVisit: {
      eyebrow: 'L’ESPRIT LOU SPA',
      heading: 'Une pause pensée pour votre sérénité',
      items: [
        {
          number: '01',
          title: 'Un espace dédié à la détente.',
          detail:
            'Un cadre calme et harmonieux conçu pour vous permettre de déconnecter dès votre arrivée.',
        },
        {
          number: '02',
          title: 'Une expérience de bien-être.',
          detail:
            "L'univers du hammam, du massage et du spa réuni dans un même lieu apaisant.",
        },
        {
          number: '03',
          title: 'Un emplacement pratique à El Jadida.',
          detail:
            "Facilement accessible au 251 Avenue Chaibia Talal, au cœur d'El Jadida.",
        },
        {
          number: '04',
          title: 'Une réservation simple et rapide sur WhatsApp.',
          detail:
            'Échangez directement avec nous sur WhatsApp pour choisir votre créneau en quelques instants.',
        },
      ],
    },
    hoursSection: {
      eyebrow: 'HORAIRES D’OUVERTURE',
      openEveryDayLabel: 'Ouvert tous les jours',
      heading: 'Nous sommes à votre disposition',
      summaryDays: 'Lundi – Dimanche',
      summaryHours: '10:00 – 21:00',
      note: 'Réservation conseillée via WhatsApp pour confirmer votre disponibilité.',
      ctaLabel: 'Réserver sur WhatsApp',
      dayNames: {
        monday: 'Lundi',
        tuesday: 'Mardi',
        wednesday: 'Mercredi',
        thursday: 'Jeudi',
        friday: 'Vendredi',
        saturday: 'Samedi',
        sunday: 'Dimanche',
      },
    },
    contact: {
      eyebrow: 'CONTACT & ACCÈS',
      heading: 'Nous trouver',
      subtitle:
        'Contactez-nous directement par WhatsApp ou par téléphone pour réserver votre séance ou obtenir des informations.',
      addressLabel: 'Adresse',
      addressValue: BUSINESS_INFO.addressFr,
      phoneLabel: 'Téléphone',
      hoursLabel: 'Horaires',
      hoursValue: 'Tous les jours, 10:00 – 21:00',
      websiteLabel: 'Site web',
      whatsappBtn: 'Réserver sur WhatsApp',
      callBtn: 'Appeler maintenant',
      directionsBtn: 'Itinéraire',
      mapTitle: 'Localisation de Lou Spa Hammam Massage sur Google Maps',
      composer: {
        heading: 'Préparer votre message WhatsApp',
        subtitle:
          'Indiquez vos préférences ci-dessous pour ouvrir WhatsApp avec votre demande pré-remplie.',
        nameLabel: 'Votre nom',
        namePlaceholder: 'Ex. Salma Benali',
        serviceLabel: 'Service souhaité',
        servicePlaceholder: 'Choisir un service',
        dateLabel: 'Date souhaitée',
        timeLabel: 'Heure souhaitée',
        timePlaceholder: '10:00 – 21:00',
        submitBtn: 'Envoyer la demande sur WhatsApp',
      },
    },
    googleReview: {
      eyebrow: 'VOTRE AVIS COMPTE · GOOGLE',
      heading: 'Partagez votre expérience chez Lou Spa',
      description:
        "Vous avez récemment profité d'un moment de détente chez Lou Spa Hammam Massage à El Jadida ? Votre retour sur Google est précieux pour notre équipe et aide d'autres visiteurs à nous découvrir.",
      primaryCta: 'Laisser un avis sur Google',
      privateFeedbackLabel: 'Une remarque ou suggestion en privé ?',
      privateFeedbackCta: 'Nous écrire sur WhatsApp',
      draftHeading: 'Préparer votre avis (optionnel)',
      ratingLabel: 'Votre appréciation',
      ratingLabels: ['À améliorer', 'Passable', 'Bien', 'Très bien', 'Excellente expérience'],
      commentLabel: 'Votre commentaire',
      commentPlaceholder:
        'Partagez ce que vous avez apprécié lors de votre visite chez Lou Spa...',
      copyBtn: 'Copier le texte',
      copiedBtn: 'Texte copié',
      openGoogleBtn: 'Ouvrir Google Avis',
      helperNote:
        'Votre texte sera copié si vous en rédigez un, puis la fiche Google de Lou Spa s’ouvrira pour publier votre avis.',
    },
    footer: {
      description:
        'Un espace dédié au hammam, au massage et au bien-être à El Jadida, Maroc.',
      navigationTitle: 'Navigation',
      servicesTitle: 'Services',
      contactTitle: 'Contact',
      hoursTitle: 'Horaires',
      hoursSummary: 'Tous les jours · 10:00 – 21:00',
      whatsappLinkLabel: 'Réserver sur WhatsApp',
      reviewLinkLabel: 'Avis Google',
      copyright: '© 2026 Lou Spa Hammam Massage. Tous droits réservés.',
    },
    floatingWhatsapp: {
      label: 'Réserver',
      ariaLabel: 'Réserver une séance chez Lou Spa sur WhatsApp',
    },
  },

  ar: {
    dir: 'rtl',
    htmlLang: 'ar',
    mapLang: 'ar',
    metaDescription:
      'لو سبا حمام وتدليك في الجديدة، المغرب — فضاء مخصص للاسترخاء والحمام التقليدي والتدليك والرفاهية. مفتوح كل يوم من 10:00 إلى 21:00. حجز سريع عبر واتساب.',
    nav: {
      home: 'الرئيسية',
      services: 'الخدمات',
      about: 'من نحن',
      contact: 'اتصل بنا',
      bookCta: 'احجز الآن',
      menuOpenLabel: 'فتح القائمة',
      menuCloseLabel: 'إغلاق القائمة',
      languageSwitcherLabel: 'اختيار اللغة',
    },
    hero: {
      eyebrow: 'لو سبا حمام وتدليك · الجديدة',
      heading: 'حمام ومساج في الجديدة. فسحة من الهدوء والرفاهية.',
      description:
        'امنح نفسك لحظة من الاسترخاء واكتشف عالم الحمام والتدليك في لو سبا.',
      primaryCta: 'الحجز عبر واتساب',
      secondaryCta: 'اكتشف خدماتنا',
      scrollLabel: 'تصفح',
      imageAlt: 'فضاء لو سبا حمام وتدليك الهادئ في الجديدة',
    },
    servicesSection: {
      eyebrow: 'تجاربنا',
      heading: 'خدماتنا',
      subtitle: 'اكتشف تجارب الاسترخاء والعناية بالرفاهية لدينا.',
      items: [
        {
          id: 'hammam',
          number: '01',
          title: 'الحمام',
          description:
            'عش تجربة الحمام التقليدي في أجواء هادئة ودافئة. دعوة للتمهل والتنفس بعمق والاستمتاع بلحظة حقيقية من الاسترخاء والسكينة.',
          priceNote: '',
          durationNote: '',
          ctaLabel: 'احجز جلسة حمام',
          whatsappServiceName: 'الحمام',
          imageAlt: 'فضاء الحمام التقليدي في لو سبا بالجديدة',
        },
        {
          id: 'massage',
          number: '02',
          title: 'التدليك',
          description:
            'لحظة مخصصة للراحة وتجديد التوازن. استمتع بأجواء لطيفة وهادئة مصممة لتمنحك استراحة حقيقية بعيداً عن ضغوط الحياة اليومية.',
          priceNote: '',
          durationNote: '',
          ctaLabel: 'احجز جلسة تدليك',
          whatsappServiceName: 'التدليك',
          imageAlt: 'غرفة التدليك الهادئة في لو سبا',
        },
        {
          id: 'spa',
          number: '03',
          title: 'السبا والرفاهية',
          description:
            'انغمس في عالم السبا وامنح نفسك استراحة متناغمة مخصصة لراحتك وهدوئك، في قلب فضائنا بمدينة الجديدة.',
          priceNote: '',
          durationNote: '',
          ctaLabel: 'احجز السبا والرفاهية',
          whatsappServiceName: 'السبا والرفاهية',
          imageAlt: 'تجربة السبا والرفاهية في لو سبا الجديدة',
        },
      ],
    },
    about: {
      eyebrow: 'عن لو سبا · الجديدة',
      heading: 'مرحباً بكم في لو سبا',
      paragraphs: [
        'يقع لو سبا حمام وتدليك في شارع الشعيبية طلال بمدينة الجديدة، وهو فضاء مصمم لكل من يبحث عن الهدوء والبساطة والاهتمام بالراحة والرفاهية.',
        'في أجواء أنيقة وهادئة، تشكل كل زيارة فسحة من السكينة بعيداً عن صخب اليوم. سواء اخترتم الحمام أو التدليك أو تجربة السبا، نرحب بكم يومياً للاستمتاع بلحظة استرخاء مميزة.',
      ],
      locationNote: '251 شارع الشعيبية طلال · الجديدة، المغرب',
      ctaLabel: 'احجز موعدك عبر واتساب',
      imageAlt: 'التصميم الداخلي الهادئ لـ لو سبا في الجديدة',
    },
    whyVisit: {
      eyebrow: 'روح لو سبا',
      heading: 'استراحة مصممة لراحتكم',
      items: [
        {
          number: '01',
          title: 'فضاء مخصص للاسترخاء.',
          detail: 'أجواء هادئة ومتناغمة تساعدك على الاسترخاء منذ لحظة وصولك.',
        },
        {
          number: '02',
          title: 'تجربة متكاملة للرفاهية.',
          detail: 'عالم الحمام والتدليك والسبا في مكان واحد يجمع بين الهدوء والراحة.',
        },
        {
          number: '03',
          title: 'موقع مريح في مدينة الجديدة.',
          detail: 'سهل الوصول في 251 شارع الشعيبية طلال، في قلب الجديدة.',
        },
        {
          number: '04',
          title: 'حجز بسيط وسريع عبر واتساب.',
          detail: 'تواصل معنا مباشرة عبر واتساب لتأكيد موعدك بكل سهولة وفي ثوانٍ.',
        },
      ],
    },
    hoursSection: {
      eyebrow: 'أوقات العمل',
      openEveryDayLabel: 'مفتوح كل يوم',
      heading: 'نحن في خدمتكم',
      summaryDays: 'الاثنين – الأحد',
      summaryHours: '10:00 – 21:00',
      note: 'يُنصح بالحجز عبر واتساب لتأكيد توفر الموعد المناسب لكم.',
      ctaLabel: 'الحجز عبر واتساب',
      dayNames: {
        monday: 'الاثنين',
        tuesday: 'الثلاثاء',
        wednesday: 'الأربعاء',
        thursday: 'الخميس',
        friday: 'الجمعة',
        saturday: 'السبت',
        sunday: 'الأحد',
      },
    },
    contact: {
      eyebrow: 'التواصل والموقع',
      heading: 'موقعنا',
      subtitle:
        'تواصلوا معنا مباشرة عبر واتساب أو الهاتف لحجز جلستكم أو لأي استفسار.',
      addressLabel: 'العنوان',
      addressValue: BUSINESS_INFO.addressAr,
      phoneLabel: 'الهاتف',
      hoursLabel: 'ساعات العمل',
      hoursValue: 'كل يوم، 10:00 – 21:00',
      websiteLabel: 'الموقع الإلكتروني',
      whatsappBtn: 'الحجز عبر واتساب',
      callBtn: 'اتصل الآن',
      directionsBtn: 'الاتجاهات',
      mapTitle: 'موقع لو سبا حمام وتدليك على خرائط جوجل',
      composer: {
        heading: 'تجهيز رسالة الحجز عبر واتساب',
        subtitle:
          'أدخل تفاصيل موعدك أدناه لفتح واتساب برسالة جاهزة ومكتملة.',
        nameLabel: 'الاسم الكامل',
        namePlaceholder: 'مثال: سلمى بنعلي',
        serviceLabel: 'الخدمة المطلوبة',
        servicePlaceholder: 'اختر الخدمة',
        dateLabel: 'التاريخ المفضل',
        timeLabel: 'الوقت المفضل',
        timePlaceholder: '10:00 – 21:00',
        submitBtn: 'إرسال الطلب عبر واتساب',
      },
    },
    googleReview: {
      eyebrow: 'رأيكم يهمنا · GOOGLE',
      heading: 'شاركوا تجربتكم في لو سبا',
      description:
        'هل زرتم لو سبا حمام وتدليك مؤخراً في الجديدة؟ تقييمكم على جوجل يعني لنا الكثير ويساعد الزوار الآخرين على التعرف على فضائنا.',
      primaryCta: 'اترك تقييماً على جوجل',
      privateFeedbackLabel: 'هل لديكم ملاحظة خاصة؟',
      privateFeedbackCta: 'تواصلوا معنا عبر واتساب',
      draftHeading: 'كتابة مسودة التقييم (اختياري)',
      ratingLabel: 'تقييمكم للتجربة',
      ratingLabels: ['يحتاج لتحسين', 'مقبول', 'جيد', 'جيد جداً', 'تجربة رائعة'],
      commentLabel: 'تعليقكم',
      commentPlaceholder: 'شاركوا ما أعجبكم خلال زيارتكم في لو سبا...',
      copyBtn: 'نسخ النص',
      copiedBtn: 'تم النسخ',
      openGoogleBtn: 'الانتقال إلى تقييم جوجل',
      helperNote:
        'في حال كتابة تعليق، سيتم نسخه تلقائياً عند الضغط ثم تُفتح صفحة لو سبا على جوجل لنشر تقييمكم.',
    },
    footer: {
      description: 'فضاء مخصص للحمام والتدليك والرفاهية في مدينة الجديدة، المغرب.',
      navigationTitle: 'التنقل',
      servicesTitle: 'الخدمات',
      contactTitle: 'التواصل',
      hoursTitle: 'أوقات العمل',
      hoursSummary: 'كل يوم · 10:00 – 21:00',
      whatsappLinkLabel: 'الحجز عبر واتساب',
      reviewLinkLabel: 'تقييم جوجل',
      copyright: '© 2026 لو سبا حمام وتدليك. جميع الحقوق محفوظة.',
    },
    floatingWhatsapp: {
      label: 'واتساب',
      ariaLabel: 'احجز جلسة في لو سبا عبر واتساب',
    },
  },

  en: {
    dir: 'ltr',
    htmlLang: 'en',
    mapLang: 'en',
    metaDescription:
      'Lou Spa Hammam Massage in El Jadida, Morocco — A calm sanctuary dedicated to hammam, massage, and wellbeing. Open every day from 10:00 to 21:00. Simple booking on WhatsApp.',
    nav: {
      home: 'Home',
      services: 'Services',
      about: 'About',
      contact: 'Contact',
      bookCta: 'Book Now',
      menuOpenLabel: 'Open menu',
      menuCloseLabel: 'Close menu',
      languageSwitcherLabel: 'Choose language',
    },
    hero: {
      eyebrow: 'LOU SPA HAMMAM MASSAGE · EL JADIDA',
      heading: 'Hammam & massage in El Jadida. A pause of pure wellbeing.',
      description:
        'Treat yourself to a moment of relaxation and discover the world of hammam and massage at Lou Spa.',
      primaryCta: 'Book on WhatsApp',
      secondaryCta: 'Explore Our Services',
      scrollLabel: 'Scroll',
      imageAlt: 'Tranquil interior of Lou Spa Hammam Massage in El Jadida',
    },
    servicesSection: {
      eyebrow: 'EXPERIENCES',
      heading: 'Our Services',
      subtitle: 'Discover our relaxation and wellbeing experiences.',
      items: [
        {
          id: 'hammam',
          number: '01',
          title: 'Hammam',
          description:
            'Experience the serenity of the traditional hammam in a calm, warm setting. An invitation to slow down, breathe deeply, and enjoy a genuine ritual of relaxation.',
          priceNote: '',
          durationNote: '',
          ctaLabel: 'Book Hammam',
          whatsappServiceName: 'Hammam',
          imageAlt: 'Traditional Hammam sanctuary at Lou Spa in El Jadida',
        },
        {
          id: 'massage',
          number: '02',
          title: 'Massage',
          description:
            'A dedicated moment of calm and release. Unwind in a quiet, softly lit atmosphere crafted to offer a restorative pause away from the pace of daily life.',
          priceNote: '',
          durationNote: '',
          ctaLabel: 'Book Massage',
          whatsappServiceName: 'Massage',
          imageAlt: 'Minimalist massage suite at Lou Spa',
        },
        {
          id: 'spa',
          number: '03',
          title: 'Spa & Wellbeing',
          description:
            'Step into the world of spa and give yourself an unhurried interlude devoted to comfort and calm, right in the heart of El Jadida.',
          priceNote: '',
          durationNote: '',
          ctaLabel: 'Book Spa & Wellbeing',
          whatsappServiceName: 'Spa & Wellbeing',
          imageAlt: 'Spa and wellbeing lounge at Lou Spa El Jadida',
        },
      ],
    },
    about: {
      eyebrow: 'ABOUT · EL JADIDA',
      heading: 'Welcome to Lou Spa',
      paragraphs: [
        'Located on Avenue Chaibia Talal in El Jadida, Lou Spa Hammam Massage is a sanctuary created for those seeking quiet, simplicity, and unhurried wellbeing.',
        'Set within an understated, soothing interior, every visit is an invitation to pause and recharge. Whether you join us for a hammam, a massage, or a spa experience, we welcome you every day for a peaceful moment of relaxation.',
      ],
      locationNote: '251 Av Chaibia Talal · El Jadida, Morocco',
      ctaLabel: 'Arrange Your Visit on WhatsApp',
      imageAlt: 'Calm architectural interior of Lou Spa in El Jadida',
    },
    whyVisit: {
      eyebrow: 'THE LOU SPA EXPERIENCE',
      heading: 'Designed around quiet simplicity',
      items: [
        {
          number: '01',
          title: 'A space dedicated to relaxation.',
          detail:
            'A calm, refined environment created to help you unwind from the moment you arrive.',
        },
        {
          number: '02',
          title: 'A wellbeing experience.',
          detail:
            'Hammam, massage, and spa rituals brought together in one tranquil setting.',
        },
        {
          number: '03',
          title: 'A convenient location in El Jadida.',
          detail:
            'Easy to reach at 251 Avenue Chaibia Talal in El Jadida, Morocco.',
        },
        {
          number: '04',
          title: 'Simple, fast booking on WhatsApp.',
          detail:
            'Message us directly on WhatsApp to confirm your preferred day and time in moments.',
        },
      ],
    },
    hoursSection: {
      eyebrow: 'OPENING HOURS',
      openEveryDayLabel: 'Open every day',
      heading: 'We are at your service',
      summaryDays: 'Monday – Sunday',
      summaryHours: '10:00 – 21:00',
      note: 'Advance booking on WhatsApp is recommended to confirm your preferred time.',
      ctaLabel: 'Book on WhatsApp',
      dayNames: {
        monday: 'Monday',
        tuesday: 'Tuesday',
        wednesday: 'Wednesday',
        thursday: 'Thursday',
        friday: 'Friday',
        saturday: 'Saturday',
        sunday: 'Sunday',
      },
    },
    contact: {
      eyebrow: 'CONTACT & LOCATION',
      heading: 'Find Us',
      subtitle:
        'Reach out directly on WhatsApp or by phone to book your session or ask about availability.',
      addressLabel: 'Address',
      addressValue: BUSINESS_INFO.address,
      phoneLabel: 'Phone',
      hoursLabel: 'Opening Hours',
      hoursValue: 'Every day, 10:00 – 21:00',
      websiteLabel: 'Website',
      whatsappBtn: 'Book on WhatsApp',
      callBtn: 'Call Now',
      directionsBtn: 'Get Directions',
      mapTitle: 'Lou Spa Hammam Massage location on Google Maps',
      composer: {
        heading: 'Prepare your WhatsApp message',
        subtitle:
          'Add your details below to launch WhatsApp with your reservation request ready to send.',
        nameLabel: 'Your name',
        namePlaceholder: 'e.g. Salma Benali',
        serviceLabel: 'Desired service',
        servicePlaceholder: 'Select a service',
        dateLabel: 'Preferred date',
        timeLabel: 'Preferred time',
        timePlaceholder: '10:00 – 21:00',
        submitBtn: 'Send Request on WhatsApp',
      },
    },
    googleReview: {
      eyebrow: 'YOUR FEEDBACK · GOOGLE',
      heading: 'Share your experience at Lou Spa',
      description:
        'Recently visited Lou Spa Hammam Massage in El Jadida? Leaving a brief review on Google means a great deal to us and helps future guests discover our space.',
      primaryCta: 'Leave a Google Review',
      privateFeedbackLabel: 'Prefer to share private feedback?',
      privateFeedbackCta: 'Message us on WhatsApp',
      draftHeading: 'Draft your review (optional)',
      ratingLabel: 'Your experience',
      ratingLabels: ['Needs improvement', 'Fair', 'Good', 'Very good', 'Wonderful experience'],
      commentLabel: 'Your note',
      commentPlaceholder: 'Share what you enjoyed during your visit at Lou Spa...',
      copyBtn: 'Copy text',
      copiedBtn: 'Copied',
      openGoogleBtn: 'Continue to Google Reviews',
      helperNote:
        'If you write a note, it will be copied to your clipboard as Lou Spa’s Google page opens so you can paste it directly.',
    },
    footer: {
      description:
        'A calm sanctuary dedicated to hammam, massage, and wellbeing in El Jadida, Morocco.',
      navigationTitle: 'Navigation',
      servicesTitle: 'Services',
      contactTitle: 'Contact',
      hoursTitle: 'Hours',
      hoursSummary: 'Every day · 10:00 – 21:00',
      whatsappLinkLabel: 'Book on WhatsApp',
      reviewLinkLabel: 'Google Review',
      copyright: '© 2026 Lou Spa Hammam Massage. All rights reserved.',
    },
    floatingWhatsapp: {
      label: 'Book',
      ariaLabel: 'Book a session at Lou Spa on WhatsApp',
    },
  },
};
