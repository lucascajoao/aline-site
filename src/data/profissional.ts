// Fonte única dos dados da Aline. Rodapé, schema e páginas leem daqui.
// Mudou algo? Edite só este arquivo.

export const profissional = {
  nome: 'Aline Campos Ribeiro', // escolhido pela Aline em 13/12/2026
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
  instagram: '@alineribeiro.psi',
  sameAs: ['https://www.instagram.com/alineribeiro.psi/'],
} as const;

export const linkWhatsApp = `https://wa.me/${profissional.contato.whatsapp}`;

export const descricaoPadrao =
  `Psicoterapia junguiana com ${profissional.nome}, psicóloga (CRP ${profissional.crp}), no Gonzaga, em Santos/SP, e online. Adolescentes, jovens adultos, adultos e idosos.`;

export const linkInstagram = profissional.sameAs[0];

const e = profissional.endereco;
export const enderecoCompleto = `${e.rua}, ${e.bairro}, ${e.cidade}/${e.uf}, ${e.cep}`;
export const linkMapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${e.local}, ${e.rua}, ${e.cidade}`)}`;

// Frase-entidade (docs/02): igual em todo lugar, para Google e IAs reconhecerem a mesma pessoa.
export const fraseEntidade =
  `${profissional.nome} é psicóloga (CRP ${profissional.crp}) de abordagem junguiana, formada pela UNISANTOS em 2018, ` +
  `que atende adolescentes, jovens adultos, adultos e idosos, presencialmente no Gonzaga, em Santos/SP, e online.`;

// Abas do menu, na ordem em que aparecem.
export const menu = [
  { rotulo: 'Início', href: '/' },
  { rotulo: 'Sobre', href: '/sobre' },
  { rotulo: 'Abordagem junguiana', href: '/psicoterapia-junguiana' },
  { rotulo: 'Adolescentes e jovens', href: '/terapia-para-adolescentes-e-jovens' },
  { rotulo: 'Como funciona', href: '/como-funciona' },
  { rotulo: 'Escritos', href: '/conteudos' },
  { rotulo: 'Contato', href: '/contato' },
];
