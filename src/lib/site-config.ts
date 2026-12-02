export type Locale = "pt" | "en";

export const LOCALES: Locale[] = ["pt", "en"];

export const SITE_LINKS = {
  paypalDonate:
    "https://www.paypal.com/donate/?cmd=_s-xclick&hosted_button_id=6ARCU5Q493VV4&ssrt=1711016222217",
  sisterDomingas: "https://sisterdomingas.org/",
  youtubeInstitutionalId: "lq-0as-iHmM",
  youtubeInstitutionalUrl: "https://www.youtube.com/watch?v=lq-0as-iHmM",
  youtubeChannel: "https://www.youtube.com/@CasaDaCriancaSantaIsabel",
  youtubeCoral1Id: "TFqHZrqdBE0",
  youtubeCoral2Id: "iiZCLbckxEc",
  youtubeTrainingRoomsId: "UkInjfX-blo",
  youtubeSisterDomingasInterviewId: "wLMdO0kc_rE",
  facebook:
    "https://web.facebook.com/people/Obra-De-Caridade-Da-Crian%C3%A7a/pfbid0oqpN7j9rkDaKBMbEyZuxT2T2aUttY7EMXG1wJX4HTU4gCYKuLoph8t31w53pAZnVl/",
  instagram: "https://www.instagram.com/casadacriancasantaisabel/",
  linkedin: "https://www.linkedin.com/in/sister-domingas-ba113a2a6",
  whatsappNumber: "244991525310",
  whatsappDisplay: "+244 991 52 53 10",
  whatsappUrl: "https://wa.me/244991525310",
  phoneSecretaria: "+244 991 52 53 10",
  phoneDiretoria: "+244 923 52 53 10",
  emails: [
    "casadacrianca1996@gmail.com",
    "ocsiorg@yahoo.com.br",
    "sisterdomingas@gmail.com",
  ],
  address:
    "Estrada de Catete – Rua da Combal, Bairro Ndolela – Viana – Luanda – Angola",
};

export const BANK_ACCOUNTS = {
  angola: {
    countryCode: "AO",
    bank: "Banco Fomento Angola (BFA)",
    accountName: "OBRA DE CARIDADE CRIANÇA SANTA ISABEL",
    accountNumber: "794656930001",
    iban: "AO06000600000794656930109",
    nif: "5000360210",
  },
  portugal: {
    countryCode: "PT",
    bank: "Banco BIC",
    accountName: "Domingas Loureiro",
    accountNumber: "7954088710001",
    iban: "PT50 0079 0000 7954 0887 10192",
    swift: "BPNPPTPL",
  },
  usa: {
    countryCode: "US",
    organization: "The Sister Domingas and Friends Foundation",
    taxStatus: "501(c)(3) Tax-Deductible Non-Profit (USA)",
    mailingAddress: "2237 Edinburg Avenue, Cardiff by the Sea, CA 92007, USA",
    website: "https://sisterdomingas.org/",
  },
};

export const PARTNER_LOGOS = [
  {
    name: "Sonangol",
    src: "/images/06_parcerias_e_voluntariado/logos_parceiros/parceiro-01.webp",
  },
  {
    name: "Esso Angola",
    src: "/images/06_parcerias_e_voluntariado/logos_parceiros/parceiro-02.webp",
  },
  {
    name: "AfriCare",
    src: "/images/06_parcerias_e_voluntariado/logos_parceiros/parceiro-03.webp",
  },
  {
    name: "International S.O.S.",
    src: "/images/06_parcerias_e_voluntariado/logos_parceiros/parceiro-04.webp",
  },
  {
    name: "Fraternidade Missões Humanitárias Internacionais",
    src: "/images/06_parcerias_e_voluntariado/logos_parceiros/parceiro-05.webp",
  },
  {
    name: "ALVD – Associação dos Leigos Voluntários Dehonianos",
    src: "/images/06_parcerias_e_voluntariado/logos_parceiros/parceiro-06.webp",
  },
];

export const YOUTUBE_CORAL_SONGS = [
  { id: "TFqHZrqdBE0", titlePt: "Coral Flor do Imbondeiro — Canção em Destaque I", titleEn: "Flor do Imbondeiro Choir — Featured Song I", poster: "/images/04_o_que_fazemos/nossa_voz_coral/coral-destaque-01.webp" },
  { id: "iiZCLbckxEc", titlePt: "Coral Flor do Imbondeiro — Canção em Destaque II", titleEn: "Flor do Imbondeiro Choir — Featured Song II", poster: "/images/04_o_que_fazemos/nossa_voz_coral/coral-destaque-02.webp" },
  { id: "--6pOOhtxUo", titlePt: "Vou Falar", titleEn: "Vou Falar (I Will Speak)" },
  { id: "BVPnnZYirxs", titlePt: "Além de Amar", titleEn: "Além de Amar (Beyond Love)" },
  { id: "yLD4KXvJQyc", titlePt: "Pedro", titleEn: "Pedro" },
  { id: "Wa8JGupIvBg", titlePt: "Está Consumado", titleEn: "Está Consumado (It Is Finished)" },
  { id: "PGyrbSxD7hg", titlePt: "Pai, perdoa-lhes", titleEn: "Pai, perdoa-lhes (Father, Forgive Them)" },
];

export const YOUTUBE_CORAL_INTERVIEWS = [
  { id: "wLMdO0kc_rE", titlePt: "Misericórdia és Tu — Entrevista Amélia de Jesus e Domingas Loureiro", titleEn: "Misericórdia és Tu — Interview with Amélia de Jesus & Sister Domingas" },
  { id: "HkCs24osLC0", titlePt: "Grande e Poderoso — Entrevista Conceição Miguel", titleEn: "Grande e Poderoso — Interview with Conceição Miguel" },
  { id: "KI5yagFp93Q", titlePt: "Aleluia — Entrevista Naviel Neves", titleEn: "Aleluia — Interview with Naviel Neves" },
  { id: "k19XoONO6U0", titlePt: "Além de Amar — Entrevista Atanásio Haimbodi e Raul Cabedal", titleEn: "Além de Amar — Interview with Atanásio Haimbodi & Raul Cabedal" },
];
