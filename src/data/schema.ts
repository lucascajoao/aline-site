// Dados estruturados (JSON-LD) do docs/02 e docs/05 §5. Tudo vem de profissional.ts.
import { profissional as p, fraseEntidade } from './profissional';

const e = p.endereco;

export const schemaPessoa = (site: string) => ({
  '@type': 'Person',
  '@id': `${site}/#aline`,
  name: p.nome,
  jobTitle: p.profissao,
  description: fraseEntidade,
  url: `${site}/sobre`,
  email: `mailto:${p.contato.email}`,
  telephone: `+${p.contato.whatsapp}`,
  knowsAbout: ['Psicologia Analítica', 'Psicoterapia junguiana', 'Psicoterapia de adolescentes', 'Psicoterapia de jovens adultos'],
  hasCredential: {
    '@type': 'EducationalOccupationalCredential',
    credentialCategory: 'Registro profissional',
    name: `CRP ${p.crp}`,
    recognizedBy: { '@type': 'Organization', name: 'Conselho Regional de Psicologia de São Paulo (CRP-06)' },
  },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Universidade Católica de Santos (UNISANTOS)' },
    { '@type': 'CollegeOrUniversity', name: 'Universidade Metropolitana de Santos (UNIMES)' },
  ],
  workLocation: { '@id': `${site}/#consultorio` },
  sameAs: [...p.sameAs],
});

export const schemaConsultorio = (site: string) => ({
  '@type': 'ProfessionalService',
  '@id': `${site}/#consultorio`,
  name: `${p.nome} · ${p.profissao}`,
  description: fraseEntidade,
  url: `${site}/`,
  telephone: `+${p.contato.whatsapp}`,
  email: p.contato.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${e.rua} (${e.local})`,
    addressLocality: e.cidade,
    addressRegion: e.uf,
    postalCode: e.cep,
    addressCountry: 'BR',
  },
  areaServed: [{ '@type': 'City', name: 'Santos' }, { '@type': 'Country', name: 'Brasil' }],
  employee: { '@id': `${site}/#aline` },
  sameAs: [...p.sameAs],
});

// FAQPage só com perguntas já respondidas (respostas pendentes não entram no Google).
export const schemaFaq = (itens: { pergunta: string; resposta: string }[]) => {
  const respondidas = itens.filter((i) => !/PENDENTE|CONFIRMAR/.test(i.resposta));
  if (respondidas.length === 0) return [];
  return [{
    '@type': 'FAQPage',
    mainEntity: respondidas.map((i) => ({
      '@type': 'Question',
      name: i.pergunta,
      acceptedAnswer: { '@type': 'Answer', text: i.resposta },
    })),
  }];
};
