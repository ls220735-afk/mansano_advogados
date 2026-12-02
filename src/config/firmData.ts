/**
 * ============================================================================
 * DADOS EDITÁVEIS — MANSANO ADVOGADOS
 * ============================================================================
 * Centralize aqui todas as alterações de textos, números de OAB, telefone,
 * WhatsApp, endereço, horários, áreas de atuação e caminhos de fotografias.
 *
 * Ética OAB (Provimento 205/2021):
 * Mantenha a redação informativa, sóbria e técnica, sem promessas de
 * resultado, menção a honorários ou expressões mercantilistas.
 * ============================================================================
 */

export interface MetricItem {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
}

export interface PracticeArea {
  number: string;
  title: string;
  summary: string;
  topics: string[];
}

export interface LawyerProfile {
  id: string;
  name: string;
  role: string;
  oab: string; // Substituir pelo número oficial da OAB/SP
  education: string;
  focus: string;
  bio: string;
  photoUrl: string; // Substituir pelo caminho ou URL da foto oficial (ex: /fotos/isaque.jpg)
  photoAlt: string;
}

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
}

export const FIRM_INFO = {
  brandName: 'MANSANO ADVOGADOS',
  logoUrl: '/assets/aistudio/642b82ae-3f1e-485c-a346-c2354b0106a8_c55b262c.jpg',
  city: 'Marília',
  state: 'SP',
  tagline: 'Marília · São Paulo',

  // Telefone e WhatsApp (somente dígitos com DDI 55 e DDD 14 para links wa.me)
  whatsappDigits: '5514991054360', // EDITÁVEL: substitua pelo número oficial do escritório
  phoneDisplay: '(14) 99105-4360', // EDITÁVEL: formato exibido na página
  whatsappDefaultMessage:
    'Olá, gostaria de agendar um atendimento jurídico com a equipe do escritório Mansano Advogados.',

  // E-mail institucional (EDITÁVEL)
  email: 'contato@mansanoadvogados.com.br',

  // Endereço físico em Marília/SP (EDITÁVEL)
  address: {
    street: 'Rua Quatro de Abril, 552',
    complement: 'Centro',
    cityState: 'Marília · SP',
    cep: 'CEP 17500-030',
    fullInline: 'Rua Quatro de Abril, 552 · Centro · Marília/SP',
    // Link direto para abrir localização e rotas no Google Maps
    googleMapsLink:
      'https://www.google.com/maps/search/?api=1&query=Rua+Quatro+de+Abril,+552,+Centro,+Marilia+-+SP',
    googleMapsDirectionsLink:
      'https://www.google.com/maps/dir/?api=1&destination=Rua+Quatro+de+Abril,+552,+Centro,+Marilia+-+SP',
    // URL de incorporação do Google Maps (sem necessidade de chave de API)
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=Rua+Quatro+de+Abril,+552,+Centro,+Marilia+-+SP&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },

  // Horário de atendimento (EDITÁVEL)
  hours: {
    weekdays: 'Segunda a Sexta-feira',
    schedule: '08h30 às 18h00',
    note: 'Atendimento presencial em Marília e consultas por videoconferência mediante agendamento.',
  },

  // Redes sociais (EDITÁVEL)
  instagram: {
    handle: '@mansanoadvogados',
    url: 'https://www.instagram.com/mansanoadvogados',
  },

  // Registro institucional da sociedade / referência OAB (EDITÁVEL)
  oabSocietyNotice: 'Sociedade de Advogados inscrita na OAB/SP',
  copyrightYear: '2026',
};

export const HERO_CONTENT = {
  eyebrow: 'Marília · São Paulo',
  headline: 'Defender seus direitos com estratégia, ética e proximidade.',
  subtitle:
    'Atuação jurídica em Marília e região com análise técnica rigorosa, escuta acolhedora e condução transparente em cada etapa.',
  primaryCta: 'Agendar atendimento',
  secondaryCta: 'Conheça o escritório',
  portraitUrl: '/assets/aistudio/975f99c1-b329-4a2a-89d4-af1b4f41a796_48ead234.jpg',
  portraitAlt: 'Dr. Isaque Mansano e Dra. Monica Mansano em traje talar no escritório Mansano Advogados',
  portraitCaption: 'Dr. Isaque Mansano e Dra. Monica Mansano · Sócios',
};

export const OFFICE_CONTENT = {
  sectionNumber: '01',
  sectionLabel: 'O Escritório',
  heading: 'Rigor técnico e atendimento pessoal em cada demanda.',
  paragraphs: [
    'O escritório Mansano Advogados nasceu com o propósito de oferecer uma advocacia pautada pela seriedade técnica, pelo estudo aprofundado de cada caso e pela relação direta com quem confia em nosso trabalho.',
    'Sediado em Marília/SP, o escritório é conduzido diretamente pelos sócios Dr. Isaque Mansano e Dra. Monica Mansano, assegurando que cada cliente seja ouvido com atenção e receba orientação jurídica clara, realista e livre de formalismos distantes.',
  ],
  quote:
    'A advocacia exige serenidade na escuta, precisão no estudo e firmeza ética na condução de cada direito confiado ao escritório.',
  photoUrl: '/src/assets/images/escritorio_arquitetura_1796227815959.jpg',
  photoAlt: 'Ambiente interno contemporâneo do escritório Mansano Advogados em tons escuros e madeira.',
  photoCaption: 'Atendimento reservado em Marília/SP e suporte jurídico em todo o Estado de São Paulo.',
  // Números editáveis exibidos com contagem animada
  metrics: [
    {
      id: 'anos',
      value: 12,
      suffix: '+',
      label: 'Anos de atuação',
      detail: 'Experiência consolidada na advocacia consultiva e contenciosa.',
    },
    {
      id: 'atendimentos',
      value: 1400,
      suffix: '+',
      label: 'Atendimentos realizados',
      detail: 'Consultas técnicas e acompanhamentos conduzidos com sigilo.',
    },
    {
      id: 'areas',
      value: 6,
      prefix: '0',
      label: 'Áreas de atuação',
      detail: 'Atuação coordenada entre frentes cíveis, familiares e corporativas.',
    },
  ] as MetricItem[],
};

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    number: '01',
    title: 'Direito Civil',
    summary:
      'Assessoria consultiva e atuação contenciosa em contratos, responsabilidade civil, cobranças, obrigações e proteção patrimonial.',
    topics: [
      'Elaboração e revisão de contratos civis',
      'Responsabilidade civil e reparação de danos',
      'Ações possessórias, usucapião e regularização de imóveis',
    ],
  },
  {
    number: '02',
    title: 'Direito de Família e Sucessões',
    summary:
      'Condução sensível e estratégica em divórcios, guarda, pensão alimentícia, inventários e planejamento sucessório.',
    topics: [
      'Divórcios consensuais e litigiosos',
      'Inventários judiciais e extrajudiciais em cartório',
      'Regulamentação de guarda, convivência e alimentos',
    ],
  },
  {
    number: '03',
    title: 'Direito Trabalhista',
    summary:
      'Orientação técnica para trabalhadores e empresas na prevenção de passivos, negociações e defesa de direitos trabalhistas.',
    topics: [
      'Reclamações trabalhistas e análise de verbas rescisórias',
      'Assessoria preventiva para empregadores e conformidade legal',
      'Reconhecimento de vínculo e revisão de jornadas',
    ],
  },
  {
    number: '04',
    title: 'Direito Previdenciário',
    summary:
      'Análise de histórico contributivo, requerimentos administrativos junto ao INSS e medidas judiciais para benefícios previdenciários.',
    topics: [
      'Planejamento previdenciário e cálculo de tempo de contribuição',
      'Aposentadorias, auxílios por incapacidade e BPC/LOAS',
      'Revisões de benefícios e pensões por morte',
    ],
  },
  {
    number: '05',
    title: 'Direito do Consumidor',
    summary:
      'Tutela das relações de consumo diante de falhas na prestação de serviços, cláusulas abusivas e negativações indevidas.',
    topics: [
      'Revisão de cláusulas contratuais e cobranças indevidas',
      'Negativação irregular e proteção ao crédito',
      'Questões envolvendo planos de saúde e serviços bancários',
    ],
  },
  {
    number: '06',
    title: 'Direito Empresarial',
    summary:
      'Suporte jurídico contínuo para a segurança das operações societárias, contratuais e comerciais de empresas da região.',
    topics: [
      'Contratos mercantis e estruturação societária',
      'Gestão jurídica preventiva e recuperação de créditos',
      'Consultoria para sócios e governança empresarial',
    ],
  },
];

export const LAWYERS_CONTENT = {
  sectionNumber: '03',
  sectionLabel: 'Os Advogados',
  heading: 'Condução direta pelos sócios.',
  subtitle:
    'Cada processo e consulta é acompanhado pessoalmente pelos advogados titulares, unindo especialidades complementares para uma visão integral de cada caso.',
  profiles: [
    {
      id: 'isaque-mansano',
      name: 'Dr. Isaque Mansano',
      role: 'Sócio · Advogado',
      oab: 'OAB/SP 000.000', // EDITÁVEL: insira o número de inscrição na OAB/SP
      education: 'Bacharel em Direito · Pós-graduado em Direito Processual e Prática Jurídica',
      focus: 'Atuação estratégica em Direito Civil, Empresarial, Trabalhista e Contencioso',
      bio: 'Dedica-se à estruturação de estratégias jurídicas sólidas e à defesa técnica em demandas complexas, com foco em previsibilidade, análise documental minuciosa e diálogo direto com o cliente.',
      photoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_14.09.25__1__d15d1af9.jpeg',
      photoAlt: 'Retrato do advogado Dr. Isaque Mansano no Tribunal do Júri',
    },
    {
      id: 'monica-mansano',
      name: 'Dra. Monica Mansano',
      role: 'Sócia · Advogada',
      oab: 'OAB/SP 000.000', // EDITÁVEL: insira o número de inscrição na OAB/SP
      education: 'Bacharel em Direito · Especialista em Direito de Família, Sucessões e Cível',
      focus: 'Atuação em Direito de Família, Sucessões, Previdenciário e Consumidor',
      bio: 'Atua com olhar atento às particularidades humanas e patrimoniais de cada situação, conduzindo mediações, inventários e demandas cíveis e previdenciárias com rigor técnico e acolhimento.',
      photoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_14.09.25_f8acfb32.jpeg',
      photoAlt: 'Retrato da advogada Dra. Monica Mansano',
    },
  ] as LawyerProfile[],
};

export const WORKFLOW_CONTENT = {
  sectionNumber: '04',
  sectionLabel: 'Como Trabalhamos',
  heading: 'Clareza metodológica do primeiro contato ao encerramento.',
  steps: [
    {
      number: '01',
      title: 'Primeiro contato',
      description:
        'Escuta inicial reservada, presencialmente em Marília ou por canal digital, para compreender sua dúvida e urgência com atenção.',
    },
    {
      number: '02',
      title: 'Análise do caso',
      description:
        'Exame criterioso de documentos, prazos, jurisprudência aplicável e riscos envolvidos antes de qualquer recomendação.',
    },
    {
      number: '03',
      title: 'Estratégia',
      description:
        'Apresentação transparente das alternativas extrajudiciais ou judiciais disponíveis para tomada de decisão consciente.',
    },
    {
      number: '04',
      title: 'Acompanhamento',
      description:
        'Monitoramento constante de movimentações e comunicação acessível, sem jargões desnecessários, durante toda a tramitação.',
    },
  ] as WorkflowStep[],
};

export const FINAL_CTA_CONTENT = {
  eyebrow: 'Atendimento em Marília e Região',
  statement: 'Cada demanda exige análise criteriosa, sigilo profissional e condução responsável.',
  buttonLabel: 'Conversar pelo WhatsApp',
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || FIRM_INFO.whatsappDefaultMessage);
  return `https://wa.me/${FIRM_INFO.whatsappDigits}?text=${text}`;
}
