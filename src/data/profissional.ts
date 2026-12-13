// Fonte única dos dados da Aline. Rodapé, schema e páginas leem daqui.
// Mudou algo? Edite só este arquivo.

export const profissional = {
  nome: 'Aline Saraiva Ribeiro', // proposta do briefing; confirmar com a Aline
  profissao: 'Psicóloga',
  abordagem: 'Psicologia analítica (junguiana)',
  crp: '06/151486',
  atendimento: ['Presencial', 'Online'],
  publico: {
    foco: 'Adolescentes e jovens adultos',
    tambem: ['Adultos', 'Terceira idade'],
    naoAtende: ['Crianças'],
  },
  endereco: {
    local: 'Santo Yoga',
    rua: 'R. Clay Presgrave do Amaral, 14',
    bairro: 'Gonzaga',
    cidade: 'Santos',
    uf: 'SP',
    cep: '11045-551',
  },
  contato: {
    whatsapp: '5513981221182',
    whatsappExibicao: '(13) 98122-1182',
    email: 'alinescribeiro@gmail.com',
  },
  formacao: [
    { titulo: 'Pós-graduação lato sensu em Psicologia Analítica (junguiana)', instituicao: 'UNIMES', exibir: true },
    { titulo: 'Especialização em Neurociência', instituicao: 'Anhanguera', exibir: false }, // aguardando decisão da Aline
    { titulo: 'Graduação em Psicologia', instituicao: 'UNISANTOS', ano: 2018, exibir: true },
  ],
  sameAs: ['https://www.instagram.com/alineribeiro.psi/'],
  dominio: '', // [TEXTO PENDENTE] definido na Fase 4
} as const;

export const linkWhatsApp = `https://wa.me/${profissional.contato.whatsapp}`;
