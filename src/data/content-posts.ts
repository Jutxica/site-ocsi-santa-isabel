export interface LocalizedPost {
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  author: string;
  body: string[];
}

export interface ContentPost {
  slug: string;
  date: string;
  image: string;
  youtubeId?: string;
  relatedHref?: string;
  pt: LocalizedPost;
  en: LocalizedPost;
}

export const NEWS_ITEMS: ContentPost[] = [
  {
    slug: "gala-solidaria-2026-agua-horta-infraestruturas",
    date: "2026-04-15",
    image: "/images/06_parcerias_e_voluntariado/atividades_parceiros/parceiros-atividade-01.webp",
    relatedHref: "/gala-solidaria",
    pt: {
      title: "Gala Solidária 2026 mobiliza apoio para água, horta sustentável e novos dormitórios",
      excerpt:
        "A campanha anual da O.C.S.I. reúne benfeitores e parceiros em torno de três prioridades estruturantes para a autonomia da Casa da Criança Santa Isabel.",
      category: "Eventos",
      readTime: "3 min de leitura",
      author: "Comunicação O.C.S.I.",
      body: [
        "A Obra de Caridade da Criança Santa Isabel (O.C.S.I.) lançou os três eixos prioritários da sua campanha Gala Solidária (Giving Gala 2026), voltados para investimentos duradouros que fortalecem a autossustentabilidade da Casa da Criança em Viana, Luanda.",
        "No pilar da Nutrição e Agricultura, um terreno anteriormente inutilizado ao lado do centro de acolhimento foi limpo e transformado numa horta e pomar comunitário com bananeiras, limoeiros e mangueiras. A campanha procura agora viabilizar sistemas de irrigação e armazenamento de água.",
        "No eixo de Água e Infraestruturas, a prioridade passa pela perfuração de um poço de água sustentável para superar a escassez histórica, bem como pela ampliação do berçário e renovação de dormitórios, camas e colchões.",
        "Por fim, o pilar de Educação e Formação Profissional reforça bolsas de estudo por mérito, alfabetização e certificações técnicas para preparar os jovens para a vida adulta.",
      ],
    },
    en: {
      title: "Giving Gala 2026 rallies support for clean water, sustainable garden, and dormitories",
      excerpt:
        "O.C.S.I.'s annual campaign unites benefactors and partners around three structural priorities for Casa da Criança Santa Isabel's long-term sustainability.",
      category: "Events",
      readTime: "3 min read",
      author: "O.C.S.I. Communications",
      body: [
        "Saint Isabel's Children's Charity (O.C.S.I.) has outlined three priority goals for its Giving Gala 2026 campaign, focused on structural investments that build lasting self-sufficiency in Viana, Luanda.",
        "Under Nutrition & Agriculture, previously unusable land next to the orphanage has been cleared and turned into a thriving garden with banana, lemon, and mango trees. The campaign now seeks funding for proper irrigation and water storage.",
        "Under Water & Infrastructure, funds are directed toward a sustainable water well to end recurring scarcity, alongside nursery upgrades and new dormitory beds and mattresses.",
        "Finally, Education & Vocational Training expands literacy, merit-based scholarships, and vocational certifications so young residents transition smoothly into independent adulthood.",
      ],
    },
  },
  {
    slug: "construcao-salas-formacao-profissional",
    date: "2025-08-21",
    image: "/images/04_o_que_fazemos/programa_educacao_flor_do_saber/flor-do-saber-foto-02.webp",
    youtubeId: "UkInjfX-blo",
    relatedHref: "/o-que-fazemos/flor-do-saber",
    pt: {
      title: "Projecto de construção de salas de formação profissional avança na O.C.S.I.",
      excerpt:
        "Novo vídeo oficial apresenta o progresso das futuras salas dedicadas à capacitação técnica e profissional de jovens em Viana.",
      category: "Projectos",
      readTime: "2 min de leitura",
      author: "Setor de Projectos O.C.S.I.",
      body: [
        "A formação profissional é uma das chaves mais importantes para garantir que os adolescentes e jovens acolhidos pela O.C.S.I. construam um futuro independente e digno.",
        "O canal oficial da Casa da Criança Santa Isabel partilhou o registo em vídeo do Projecto de construção de salas de formação profissionais, uma iniciativa que integra o Programa Educativo Flor do Saber.",
        "Com salas próprias e equipadas, jovens a partir dos 14 anos — tanto da Casa da Criança como das comunidades vizinhas de Jindungo, Robaldina e Grafanil Bar — poderão combinar o ensino regular com ofícios práticos geradores de rendimento.",
      ],
    },
    en: {
      title: "Vocational training classrooms construction project moves forward at O.C.S.I.",
      excerpt:
        "An official video highlights the progress of dedicated classrooms designed to equip youth in Viana with practical career skills.",
      category: "Projects",
      readTime: "2 min read",
      author: "O.C.S.I. Projects Team",
      body: [
        "Vocational training is one of the strongest pathways to help adolescents and young adults cared for by O.C.S.I. build independent, dignified futures.",
        "The official Casa da Criança Santa Isabel YouTube channel shared a video update on the Vocational Training Classrooms Construction Project, part of the Flor do Saber Education Program.",
        "With dedicated, well-equipped training spaces, young people aged 14 and above — from both Casa da Criança and the neighboring communities of Jindungo, Robaldina, and Grafanil Bar — will be able to pair regular schooling with income-generating trades.",
      ],
    },
  },
  {
    slug: "coral-flor-do-imbondeiro-novas-cancoes-youtube",
    date: "2025-05-06",
    image: "/images/04_o_que_fazemos/nossa_voz_coral/banner-coral-flor-do-imbondeiro.webp",
    youtubeId: "--6pOOhtxUo",
    relatedHref: "/o-que-fazemos/nossa-voz",
    pt: {
      title: "Coral Flor do Imbondeiro publica série de canções autorais e entrevistas no YouTube",
      excerpt:
        "Com composições como “Vou Falar”, “Além de Amar” e “Está Consumado”, o coral partilha música e testemunhos com participação da Irmã Domingas.",
      category: "Cultura",
      readTime: "3 min de leitura",
      author: "Comunicação O.C.S.I.",
      body: [
        "O Coral Flor do Imbondeiro — formado por crianças e jovens dos 4 aos 21 anos da Casa da Criança Santa Isabel — disponibilizou no canal oficial do YouTube uma nova série de canções e entrevistas de bastidores.",
        "Entre os lançamentos estão “Vou Falar”, “Além de Amar”, “Pedro”, “Está Consumado” e “Pai, perdoa-lhes”, acompanhados por conversas emocionantes com os jovens intérpretes e com a própria Irmã Domingas Loureiro sobre a canção “Misericórdia és Tu”.",
        "Na O.C.S.I., a música é um instrumento diário de expressão, autoestima e fortalecimento cultural. Todas as canções podem ser ouvidas diretamente na página do Coral aqui no site.",
      ],
    },
    en: {
      title: "Flor do Imbondeiro Choir releases original songs and interviews on YouTube",
      excerpt:
        "Featuring songs such as “Vou Falar,” “Além de Amar,” and “Está Consumado,” the choir shares music and stories including an interview with Sister Domingas.",
      category: "Culture",
      readTime: "3 min read",
      author: "O.C.S.I. Communications",
      body: [
        "The Flor do Imbondeiro Choir — bringing together children and youth aged 4 to 21 at Casa da Criança Santa Isabel — has published a new series of songs and behind-the-scenes interviews on its official YouTube channel.",
        "Releases include “Vou Falar,” “Além de Amar,” “Pedro,” “Está Consumado,” and “Pai, perdoa-lhes,” alongside heartfelt interviews with the young singers and Sister Domingas Loureiro reflecting on “Misericórdia és Tu.”",
        "At O.C.S.I., music is a daily instrument of healing, self-esteem, and cultural pride. You can watch and share all recordings directly on our Choir page.",
      ],
    },
  },
  {
    slug: "ocsi-celebra-30-anos-de-missao-em-angola",
    date: "2026-01-18",
    image: "/images/02_quem_somos/ocsi_e_historico/historico-01.webp",
    relatedHref: "/quem-somos/historico",
    pt: {
      title: "30 anos a proteger e educar a infância em Angola (1996–2026)",
      excerpt:
        "De 15 crianças acolhidas na casa da mãe de Irmã Domingas a uma rede que já impactou mais de 24.000 vidas em Luanda.",
      category: "Institucional",
      readTime: "3 min de leitura",
      author: "Direção Geral O.C.S.I.",
      body: [
        "Em 2026, a Obra de Caridade da Criança Santa Isabel assinala três décadas desde os primeiros acolhimentos iniciados em 1996 em Viana, Luanda.",
        "O que começou como uma resposta urgente ao abandono e às consequências da guerra civil tornou-se uma instituição de referência: hoje a O.C.S.I. organiza-se nos programas Renascer e Crescer e Flor do Saber, operando a Casa da Criança, o C.I.C., as escolas comunitárias Esperança e Camosse e diversas oficinas formativas.",
        "Ao longo destes 30 anos, milhares de crianças encontraram abrigo, educação e família graças à fidelidade dos colaboradores, da comunidade local, de parceiros empresariais e de benfeitores em Angola, Portugal e nos Estados Unidos.",
      ],
    },
    en: {
      title: "30 years protecting and educating children in Angola (1996–2026)",
      excerpt:
        "From 15 abandoned children welcomed into Sister Domingas's mother's home to a charity that has impacted over 24,000 lives in Luanda.",
      category: "Institutional",
      readTime: "3 min read",
      author: "O.C.S.I. General Management",
      body: [
        "In 2026, Saint Isabel's Children's Charity (O.C.S.I.) marks three decades since its first children were welcomed in Viana, Luanda in 1996.",
        "What began as an urgent response to orphanhood and the aftermath of civil war has grown into a trusted pillar of care: today O.C.S.I. operates through the Renascer e Crescer and Flor do Saber programs, running Casa da Criança, the C.I.C. early learning center, the Esperança and Camosse community schools, and ten daily workshops.",
        "Over these 30 years, thousands of children have found shelter, schooling, and family thanks to dedicated staff, local communities, corporate partners, and benefactors across Angola, Portugal, and the United States.",
      ],
    },
  },
];

export const BLOG_POSTS: ContentPost[] = [
  {
    slug: "tudo-e-pelas-criancas-legado-mana-titi",
    date: "2026-03-25",
    image: "/images/03_mana_titi/banner-mana-titi.webp",
    relatedHref: "/mana-titi",
    pt: {
      title: "“Tudo é pelas Crianças”: a promessa de infância que deu origem à Casa da Criança",
      excerpt:
        "Como a experiência pessoal da Irmã Domingas Loureiro transformou dor em acolhimento e inspirou benfeitores em três continentes.",
      category: "Inspiração",
      readTime: "4 min de leitura",
      author: "Equipa Editorial O.C.S.I.",
      body: [
        "Quando era ainda criança em Kuanza-Norte e depois em Luanda, Domingas Loureiro conheceu de perto as dificuldades e o peso da vulnerabilidade. Em vez de se endurecer, fez uma promessa silenciosa a si mesma: quando crescesse, faria tudo ao seu alcance para que pelo menos uma criança não tivesse de sofrer o abandono que ela conheceu.",
        "Anos depois, durante um tratamento médico em Portugal em 1989, ficou profundamente marcada ao observar crianças de diferentes origens sociais a estudarem lado a lado na mesma sala de aula. Prometeu levar essa visão de igualdade, saúde e dignidade de volta a Angola.",
        "O nome da instituição — Obra de Caridade da Criança Santa Isabel — carrega uma dupla homenagem: à figura bíblica de Santa Isabel e à sua própria mãe, Isabel, em cuja casa viveram as primeiras 15 crianças acolhidas.",
        "Trinta anos depois, o lema da Mana Titi permanece inalterado: “Enquanto existirem crianças necessitando de cuidados, acredito que meu trabalho ainda não está completo.” Cada sala de aula, cada refeição e cada abraço na O.C.S.I. é o cumprimento vivo dessa promessa.",
      ],
    },
    en: {
      title: "“It Is All About the Children”: the childhood promise behind Casa da Criança",
      excerpt:
        "How Sister Domingas Loureiro turned personal hardship into a sanctuary of care that has inspired supporters across three continents.",
      category: "Inspiration",
      readTime: "4 min read",
      author: "O.C.S.I. Editorial Team",
      body: [
        "Growing up amid hardship in Kuanza-Norte and Luanda, young Domingas Loureiro made a quiet promise to herself: when she grew up, she would do everything she could so that at least one child would not have to endure abandonment.",
        "Years later, while receiving medical care in Portugal in 1989, she witnessed children from wealthy and humble backgrounds studying side by side. She vowed to bring that same vision of equality, health, and education back to Angola.",
        "The charity's name — Saint Isabel's Children's Charity (O.C.S.I.) — honors both the biblical Saint Elizabeth and Sister Domingas's own mother, Isabel, whose home sheltered the very first 15 children.",
        "Thirty years on, Mana Titi's motto remains unchanged: “As long as there are children in need of care, I believe my work is not yet complete.” Every classroom, shared meal, and smile at O.C.S.I. is the living fulfillment of that promise.",
      ],
    },
  },
  {
    slug: "mbolo-yetu-pao-que-nutre-e-ensina-oficio",
    date: "2026-02-12",
    image: "/images/04_o_que_fazemos/nosso_pao_mbolo_yetu/mbolo-yetu-galeria-01.webp",
    relatedHref: "/o-que-fazemos/nosso-pao",
    pt: {
      title: "M’Bolo Yetu: como o pão de cada dia ensina um ofício e constrói autonomia",
      excerpt:
        "No idioma Kimbundu, M’Bolo Yetu significa “O Nosso Pão”. Na O.C.S.I., a padaria alimenta quase 200 pessoas e forma jovens padeiros.",
      category: "Autonomia",
      readTime: "4 min de leitura",
      author: "Equipa Editorial O.C.S.I.",
      body: [
        "Duas vezes por semana, no contraturno escolar, o aroma de pão acabado de sair do forno percorre a Casa da Criança Santa Isabel. São cerca de 500 a 650 pães de trigo e fubá preparados pelas mãos de jovens entre os 14 e os 22 anos.",
        "O projecto M’Bolo Yetu vai muito além de resolver a primeira refeição do dia para quase 200 pessoas entre crianças, jovens e colaboradores: ele é uma escola prática de responsabilidade, higiene alimentar, trabalho em equipa e matemática aplicada às receitas e fermentação.",
        "Ao dominar o ofício da panificação, cada jovem ganha uma competência real para o mercado de trabalho ou para empreender na sua comunidade. E o nosso grande sonho é simples e concreto: expandir a produção para que o nosso pão chegue à mesa todos os dias da semana.",
      ],
    },
    en: {
      title: "M’Bolo Yetu: how daily bread teaches a trade and builds self-sufficiency",
      excerpt:
        "In Kimbundu, M’Bolo Yetu means “Our Bread.” At O.C.S.I., the bakery feeds nearly 200 people while training young bakers.",
      category: "Self-Sufficiency",
      readTime: "4 min read",
      author: "O.C.S.I. Editorial Team",
      body: [
        "Twice a week outside school hours, the warm scent of freshly baked bread fills Casa da Criança Santa Isabel. Between 500 and 650 wheat and cornmeal loaves are crafted by young men and women aged 14 to 22.",
        "The M’Bolo Yetu project does far more than provide morning bread for nearly 200 children, youth, and staff: it is a hands-on classroom for food safety, measurements, fermentation, teamwork, and responsibility.",
        "By mastering professional baking, youth gain a real livelihood skill for employment or entrepreneurship. Our next goal is clear: expand production so fresh bread reaches every child's table every single day of the week.",
      ],
    },
  },
  {
    slug: "quem-ajuda-e-ajudado-circulo-de-cuidado",
    date: "2026-01-28",
    image: "/images/04_o_que_fazemos/quem_ajuda_e_ajudado/quem-ajuda-galeria-01.webp",
    relatedHref: "/o-que-fazemos/quem-ajuda-e-ajudado",
    pt: {
      title: "Quem Ajuda é Ajudado: o círculo de cuidado entre jovens educadores e os mais novos",
      excerpt:
        "Ao completarem 18 anos, jovens crescidos na O.C.S.I. tornam-se Educadores dos 9 grupos enquanto recebem apoio para prosseguir os estudos.",
      category: "Educação",
      readTime: "3 min de leitura",
      author: "Coordenação Pedagógica O.C.S.I.",
      body: [
        "Um dos maiores desafios de qualquer casa de acolhimento é o momento em que um jovem conclui o Ensino Médio ou atinge os 18 anos. Como apoiar essa transição sem cortar os laços de família?",
        "A O.C.S.I. encontrou uma resposta profundamente humana: o projecto Quem Ajuda é Ajudado. Jovens que cresceram na casa assumem o papel de Educadores de um dos nove grupos — acompanhando as crianças mais novas nas tarefas escolares, na higiene diária, nas brincadeiras e nos valores.",
        "Em contrapartida, a instituição articula padrinhos e benfeitores que financiam a continuidade dos estudos destes jovens no Ensino Superior ou técnico. Quem foi acolhido torna-se referência para os mais pequenos, criando uma cadeia de gratidão que transforma gerações.",
      ],
    },
    en: {
      title: "Who Helps Is Helped: a circle of care between young educators and younger children",
      excerpt:
        "Upon turning 18, young adults raised at O.C.S.I. step in as group Educators while receiving sponsorship to continue higher education.",
      category: "Education",
      readTime: "3 min read",
      author: "O.C.S.I. Pedagogical Team",
      body: [
        "One of the greatest challenges for any children's home is supporting young adults when they graduate high school or turn 18 — ensuring they do not step into adulthood alone.",
        "O.C.S.I. answered this with a deeply human model: Who Helps Is Helped (Quem Ajuda é Ajudado). Young adults raised in the home become Educators for one of the nine children's groups, guiding younger boys and girls in homework, daily routines, and values.",
        "In return, O.C.S.I. connects each Educator with sponsors who fund university or technical studies and a living stipend. Those who were once sheltered become role models for the next generation.",
      ],
    },
  },
  {
    slug: "primeira-infancia-papel-do-cic-bairro-ndolela",
    date: "2025-11-14",
    image: "/images/04_o_que_fazemos/cic_centro_infantil/cic-imagem-ilustrativa.webp",
    relatedHref: "/o-que-fazemos/cic",
    pt: {
      title: "A força da primeira infância: por que o pré-escolar muda o futuro em Angola",
      excerpt:
        "Entre os 3 e os 5 anos formam-se as bases da socialização e da aprendizagem. Conheça como o C.I.C. no Bairro Ndolela prepara crianças para vencer na escola.",
      category: "Primeira Infância",
      readTime: "3 min de leitura",
      author: "Equipa Editorial O.C.S.I.",
      body: [
        "Estudos educacionais em todo o mundo confirmam aquilo que vivemos diariamente no Bairro Ndolela: quando uma criança frequenta o pré-escolar entre os 3 e os 5 anos, os índices de reprovação e desistência no Ensino Primário diminuem drasticamente.",
        "No Centro Infantil Comunitário (C.I.C.), cada actividade lúdica e organizada ajuda a criança a reconhecer-se, expressar-se e conviver em grupo — enquanto as famílias recebem orientação em saúde materno-infantil, nutrição, registo de nascimento e protecção contra maus-tratos.",
        "Investir na primeira infância não é apenas preparar uma criança para a 1ª classe: é dar à família inteira a tranquilidade e a base sólida para romper o ciclo da vulnerabilidade.",
      ],
    },
    en: {
      title: "The power of early childhood: why preschool changes futures in Angola",
      excerpt:
        "Ages 3 to 5 lay the foundation for socialization and lifelong learning. See how the C.I.C. in Bairro Ndolela prepares children to thrive in primary school.",
      category: "Early Childhood",
      readTime: "3 min read",
      author: "O.C.S.I. Editorial Team",
      body: [
        "Global education research confirms what we see every day in Bairro Ndolela: when a child attends preschool between ages 3 and 5, primary school dropout and repetition rates plummet.",
        "At the Community Children's Center (C.I.C.), structured play helps each child build confidence and social skills, while families receive support on maternal-child health, nutrition, birth registration, and child protection.",
        "Investing in early childhood does more than prepare a five-year-old for first grade — it equips entire families to break the cycle of vulnerability.",
      ],
    },
  },
];
