export interface Dictionary {
  meta: {
    siteName: string;
    shortName: string;
    tagline: string;
    description: string;
  };
  nav: {
    home: string;
    about: string;
    aboutGroups: {
      identity: string;
      governance: string;
    };
    aboutItems: {
      ocsi: string;
      history: string;
      groups: string;
      team: string;
      orgChart: string;
      manaTiti: string;
    };
    actions: string;
    actionGroups: {
      renascer: string;
      education: string;
    };
    actionItems: {
      overview: string;
      casaDaCrianca: string;
      quemAjuda: string;
      nossaVoz: string;
      nossoPao: string;
      cic: string;
      florDoSaber: string;
      pastProjects: string;
      transparency: string;
      awards: string;
    };
    partners: string;
    donate: string;
    contact: string;
    menuLabel: string;
  };
  common: {
    donateNow: string;
    learnMore: string;
    talkToUs: string;
    watchVideo: string;
    copy: string;
    copied: string;
    whatsappSecretary: string;
    backToActions: string;
    illustrativeImage: string;
    visitYoutube: string;
    viewAllProjects: string;
    secretaria: string;
    diretoria: string;
    addressLabel: string;
  };
  home: {
    heroQuote: string;
    heroVerse: string;
    heroSubtitle: string;
    impactEyebrow: string;
    impactTitle: string;
    stats: {
      value: number;
      prefix?: string;
      suffix?: string;
      label: string;
    }[];
    unicefTitle: string;
    unicefText: string;
    unicefSource: string;
    differenceTitle: string;
    differenceText: string;
    aboutEyebrow: string;
    aboutTitle: string;
    aboutP1: string;
    aboutP2: string;
    videoLabel: string;
    manaTitiEyebrow: string;
    manaTitiQuote: string;
    manaTitiCta: string;
    pillarsEyebrow: string;
    pillarsTitle: string;
    pillarsSubtitle: string;
    pillars: {
      title: string;
      description: string;
      href: string;
      image: string;
      tag: string;
    }[];
    contactStripTitle: string;
    contactStripSubtitle: string;
  };
  about: {
    title: string;
    subtitle: string;
    introParagraphs: string[];
    missionTitle: string;
    missionText: string;
    valuesTitle: string;
    valuesText: string;
    historyEyebrow: string;
    historyTitle: string;
    historyParagraphs: string[];
    historyHighlight: string;
    groupsEyebrow: string;
    groupsTitle: string;
    groupsIntro: string[];
    groupsLinkText: string;
    groups: {
      name: string;
      age: string;
      colorName: string;
      colorDot: string;
      color: string;
      image: string;
      description: string;
    }[];
    teamEyebrow: string;
    teamTitle: string;
    teamIntro: string[];
    teamMembers: {
      role: string;
      name: string;
      bio: string;
      image?: string;
      initials: string;
      quote?: string;
    }[];
    teamStats: {
      value: string;
      label: string;
    }[];
    orgChartBannerTitle: string;
    orgChartBannerDesc: string;
    orgChartBannerCta: string;
  };
  orgChart: {
    eyebrow: string;
    title: string;
    subtitle: string;
    intro: string;
    legendTitle: string;
    levels: {
      directionTitle: string;
      directionName: string;
      directionDesc: string;
      advisoryLabel: string;
      secretary: { title: string; desc: string };
      communications: { title: string; desc: string };
      adminTitle: string;
      adminDepts: {
        id: string;
        title: string;
        desc: string;
        subItems?: string[];
      }[];
      unitsTitle: string;
      unitsSubtitle: string;
      escolaCamosse: {
        title: string;
        tag: string;
        desc: string;
      };
      escolaEsperanca: {
        title: string;
        tag: string;
        desc: string;
      };
      casaDaCrianca: {
        title: string;
        tag: string;
        desc: string;
        coordination: string;
        cicNursery: {
          title: string;
          items: string[];
        };
        supervision: {
          title: string;
          shifts: string[];
        };
        branches: {
          educator: { title: string; items: string[] };
          support: { title: string; items: string[] };
          publicRelations: { title: string; desc: string };
          health: { title: string; items: string[] };
        };
      };
      casaDePassagem: {
        title: string;
        tag: string;
        desc: string;
        educators: { title: string; items: string[] };
        operations: string;
        security: string;
      };
    };
    benefactorTitle: string;
    benefactorText: string;
    benefactorCtaDonate: string;
    benefactorCtaContact: string;
  };
  manaTiti: {
    title: string;
    subtitle: string;
    bioTitle: string;
    bioParagraphs: string[];
    foundationTitle: string;
    foundationText: string;
    foundationCta: string;
    legacyStats: string;
    closingParagraph: string;
    galleryTitle: string;
  };
  actions: {
    title: string;
    subtitle: string;
    intro: string;
    programsLabel: string;
    programs: {
      name: string;
      badge: string;
      description: string;
      projects: {
        title: string;
        summary: string;
        href: string;
        image: string;
      }[];
    }[];
    specialInitiativesTitle: string;
    specialInitiatives: {
      title: string;
      subtitle: string;
      summary: string;
      href: string;
      image: string;
    }[];
  };
  casaDaCrianca: {
    programBadge: string;
    title: string;
    intro: string;
    measuresTitle: string;
    measures: string[];
    dailyLife: string;
    activitiesEyebrow: string;
    activitiesTitle: string;
    activitiesSubtitle: string;
    activities: {
      title: string;
      description: string;
      image: string;
      linkHref?: string;
      linkLabel?: string;
    }[];
  };
  quemAjuda: {
    programBadge: string;
    title: string;
    paragraphs: string[];
    ctaTitle: string;
    ctaSubtitle: string;
    galleryTitle: string;
  };
  nossaVoz: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    videosTitle: string;
    videosSubtitle: string;
    supportTitle: string;
    supportText: string;
    galleryTitle: string;
  };
  nossoPao: {
    eyebrow: string;
    title: string;
    subtitle: string;
    paragraphs: string[];
    needsTitle: string;
    needsText: string;
    impactBanner: string;
    ctaTitle: string;
    galleryTitle: string;
  };
  cic: {
    programBadge: string;
    title: string;
    paragraphs: string[];
    pillarsTitle: string;
    pillars: string[];
    closingNote: string;
  };
  florDoSaber: {
    programBadge: string;
    title: string;
    intro: string;
    initiatives: {
      title: string;
      description: string;
      icon: string;
    }[];
    galleryTitle: string;
  };
  pastProjects: {
    title: string;
    subtitle: string;
    developedTitle: string;
    developed: string[];
    managedTitle: string;
    managed: string[];
    communityTitle: string;
    community: string[];
  };
  transparency: {
    title: string;
    subtitle: string;
    statusBadge: string;
    heading: string;
    description: string;
    items: string[];
    contactNote: string;
  };
  awards: {
    title: string;
    subtitle: string;
    statusBadge: string;
    heading: string;
    description: string;
    highlights: string[];
  };
  partners: {
    title: string;
    subtitle: string;
    introParagraphs: string[];
    logosTitle: string;
    becomePartnerTitle: string;
    becomePartnerText: string;
    becomePartnerCta: string;
    partnerGalleryTitle: string;
    becomeVolunteerTitle: string;
    becomeVolunteerText: string;
    becomeVolunteerCta: string;
    volunteerGalleryTitle: string;
  };
  donate: {
    title: string;
    subtitle: string;
    introParagraphs: string[];
    tiersTitle: string;
    tiersSubtitle: string;
    tiers: {
      usd: string;
      kz: string;
      impact: string;
    }[];
    otherAmountTitle: string;
    otherAmountDesc: string;
    donatePaypalCta: string;
    bankSectionTitle: string;
    bankSectionSubtitle: string;
    angolaTitle: string;
    portugalTitle: string;
    bankLabels: {
      bank: string;
      accountName: string;
      accountNumber: string;
      iban: string;
      nif: string;
      swift: string;
    };
    paypalNoteTitle: string;
    paypalNoteText: string;
    closingMessage: string;
  };
  contact: {
    title: string;
    subtitle: string;
    phonesTitle: string;
    emailsTitle: string;
    addressTitle: string;
    socialTitle: string;
    whatsappCardTitle: string;
    whatsappCardDesc: string;
    whatsappCardCta: string;
  };
  footer: {
    aboutColumn: string;
    actionsColumn: string;
    partColumn: string;
    contactColumn: string;
    copyright: string;
    beVolunteer: string;
    bePartner: string;
  };
}
