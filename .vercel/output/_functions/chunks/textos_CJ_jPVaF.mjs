import { createClient } from "@supabase/supabase-js";
// src/data/campos.ts
var CONFIRMAR = "Trechos com [CONFIRMAR] precisam da resposta da Aline antes do lançamento.";
var paginasEditaveis = [
	{
		pagina: "inicio",
		rotulo: "Início",
		endereco: "/",
		campos: [
			{
				chave: "titulo",
				rotulo: "Título principal",
				tipo: "linha",
				padrao: "Psicoterapia junguiana em Santos e online"
			},
			{
				chave: "apresentacao",
				rotulo: "Apresentação (abaixo do título)",
				tipo: "texto",
				ajuda: "Esta frase também é lida pelo Google e pelas IAs. Mantenha nome, CRP, abordagem, público e local.",
				padrao: "Aline Campos Ribeiro é psicóloga (CRP 06/151486) de abordagem junguiana, formada pela UNISANTOS em 2018, que atende adolescentes, jovens adultos, adultos e idosos, presencialmente no Gonzaga, em Santos/SP, e online."
			},
			{
				chave: "foto",
				rotulo: "Foto principal",
				tipo: "imagem",
				ajuda: "Retrato com luz natural, de preferência vertical. JPG ou PNG, até 5 MB.",
				padrao: ""
			},
			{
				chave: "adolescentes",
				rotulo: "Cartão \"Adolescentes\"",
				tipo: "texto",
				padrao: "A adolescência traz mudanças no corpo, nas amizades, na família e no jeito de se ver. A terapia é um espaço próprio para falar disso, com sigilo."
			},
			{
				chave: "jovens",
				rotulo: "Cartão \"Jovens adultos\"",
				tipo: "texto",
				padrao: "Escolhas de estudo, trabalho, relações, sair de casa. Um lugar para pensar o que é seu nessas decisões."
			},
			{
				chave: "adultos",
				rotulo: "Cartão \"Adultos e idosos\"",
				tipo: "texto",
				padrao: "Para quem quer compreender momentos de mudança, perdas ou situações que se repetem ao longo da vida."
			},
			{
				chave: "abordagem",
				rotulo: "Seção \"O que é a psicoterapia junguiana\"",
				tipo: "texto",
				padrao: "A psicoterapia junguiana vem da psicologia analítica, criada pelo psiquiatra suíço Carl Gustav Jung. Ela entende que cada pessoa tem um caminho próprio de desenvolvimento.\n\nAlém da conversa sobre a vida e as relações, olha também para sonhos, imagens e símbolos que aparecem em cada fase. Tudo no seu ritmo."
			},
			{
				chave: "passo1",
				rotulo: "Passo 1: Primeiro contato",
				tipo: "texto",
				padrao: "Você me chama pelo WhatsApp ou por e-mail. Respondo para entender o que você procura e combinar um horário."
			},
			{
				chave: "passo2",
				rotulo: "Passo 2: Primeira conversa",
				tipo: "texto",
				padrao: "Conversamos sobre o que trouxe você até aqui e como a terapia pode funcionar no seu caso."
			},
			{
				chave: "passo3",
				rotulo: "Passo 3: Sessões",
				tipo: "texto",
				padrao: "Presenciais no Gonzaga, em Santos, ou online, em horário combinado entre nós."
			},
			{
				chave: "instagram",
				rotulo: "Texto sobre o Instagram",
				tipo: "texto",
				padrao: "Reflexões curtas sobre psicologia analítica, adolescência e vida adulta."
			}
		]
	},
	{
		pagina: "sobre",
		rotulo: "Sobre",
		endereco: "/sobre",
		campos: [{
			chave: "trajetoria",
			rotulo: "Trajetória",
			tipo: "texto",
			ajuda: CONFIRMAR,
			padrao: "Me formei em Psicologia pela UNISANTOS em 2018. Depois fiz pós-graduação (especialização) em Psicologia Analítica pela UNIMES, em Santos.\n\nHoje atendo no Santo Yoga, no Gonzaga, e online. [CONFIRMAR: outras experiências, como estágios, instituições e desde quando atende em consultório]"
		}, {
			chave: "porque",
			rotulo: "Por que a abordagem junguiana",
			tipo: "texto",
			ajuda: CONFIRMAR,
			padrao: "A abordagem junguiana olha para a pessoa inteira: a história, as relações e também as imagens e sonhos que acompanham cada fase da vida. É um trabalho sem pressa, que respeita o tempo de cada um. [CONFIRMAR: reescrever com as palavras da Aline]"
		}]
	},
	{
		pagina: "abordagem",
		rotulo: "Abordagem junguiana",
		endereco: "/psicoterapia-junguiana",
		campos: [{
			chave: "abertura",
			rotulo: "Abertura (resposta direta em 2 frases)",
			tipo: "texto",
			padrao: "A psicoterapia junguiana é a prática clínica da psicologia analítica, desenvolvida por Carl Gustav Jung. Nela, conversamos sobre a vida e as relações e também sobre sonhos e imagens, para compreender o que se passa por dentro."
		}, {
			chave: "secoes",
			rotulo: "Perguntas e respostas (cada uma vira um título na página)",
			tipo: "perguntas",
			padrao: [
				{
					pergunta: "O que é psicologia analítica?",
					resposta: "É a escola de psicologia criada por Carl Gustav Jung (1875–1961), psiquiatra suíço que trabalhou com Freud no início da carreira e depois seguiu um caminho próprio.\n\nEla estuda a personalidade como um todo, incluindo o que não percebemos de imediato, que Jung chamou de inconsciente. Um conceito central é o de individuação: o processo de cada pessoa se tornar mais ela mesma ao longo da vida."
				},
				{
					pergunta: "Como é uma sessão de psicoterapia junguiana?",
					resposta: "É uma conversa. Você fala do que está vivendo, e eu acompanho, pergunto e proponho reflexões.\n\nQuando faz sentido, trabalhamos também com sonhos, desenhos, histórias ou imagens que tenham significado para você. Não há receita: o processo se adapta a cada pessoa."
				},
				{
					pergunta: "Qual a diferença entre psicologia analítica e psicanálise?",
					resposta: "As duas nasceram próximas e se separaram cedo. A psicanálise, de Freud, dá grande peso à infância e à sexualidade na formação dos conflitos.\n\nA psicologia analítica, de Jung, amplia esse olhar: considera também imagens comuns a toda a humanidade, os arquétipos, e entende o sofrimento também como algo que aponta para um caminho de desenvolvimento. Na prática, as duas valorizam a escuta e os sonhos."
				},
				{
					pergunta: "Como os sonhos entram na terapia?",
					resposta: "Para Jung, o sonho mostra a situação interna da pessoa de forma simbólica. Na terapia, ele não é traduzido por um dicionário de símbolos: é compreendido a partir da sua vida e das associações que você faz.\n\nTrazer sonhos não é obrigatório."
				},
				{
					pergunta: "Quanto tempo dura a terapia junguiana?",
					resposta: "Não existe prazo fixo. Algumas pessoas vêm por um período mais curto, para atravessar um momento específico. Outras seguem por mais tempo. Isso é conversado ao longo do processo."
				}
			]
		}]
	},
	{
		pagina: "adolescentes",
		rotulo: "Adolescentes e jovens",
		endereco: "/terapia-para-adolescentes-e-jovens",
		campos: [
			{
				chave: "abertura",
				rotulo: "Abertura (resposta direta em 2 frases)",
				tipo: "texto",
				padrao: "Atendo adolescentes e jovens adultos presencialmente no Gonzaga, em Santos, e online. A terapia é um espaço com sigilo para falar do que está sendo vivido, no ritmo de cada um."
			},
			{
				chave: "adolescentes",
				rotulo: "Seção \"Adolescentes\"",
				tipo: "texto",
				padrao: "A adolescência traz mudanças rápidas: no corpo, nas amizades, na relação com a família, na escola e no jeito de se ver. Às vezes é difícil colocar isso em palavras em casa.\n\nNa terapia, o adolescente tem um lugar próprio, onde pode falar com liberdade e ser escutado sem julgamento."
			},
			{
				chave: "jovens",
				rotulo: "Seção \"Jovens adultos\"",
				tipo: "texto",
				padrao: "Entre os vinte e poucos e os trinta anos vêm escolhas importantes: curso, trabalho, relacionamentos, sair de casa. É comum sentir que todos esperam algo e não saber bem o que se quer.\n\nA terapia é um espaço para pensar essas escolhas a partir da sua própria história."
			},
			{
				chave: "duracao",
				rotulo: "Duração da sessão",
				tipo: "linha",
				ajuda: CONFIRMAR,
				padrao: "[CONFIRMAR: por exemplo, 50 minutos]"
			},
			{
				chave: "perguntas",
				rotulo: "Perguntas frequentes",
				tipo: "perguntas",
				ajuda: "Só as respostas sem [CONFIRMAR] entram nos dados para o Google.",
				padrao: [
					{
						pergunta: "Com que idade o adolescente pode começar terapia?",
						resposta: "Atendo a partir da adolescência [CONFIRMAR: idade mínima]. Para menores de 18 anos, o atendimento precisa da autorização de pelo menos um dos responsáveis, como prevê o Código de Ética do psicólogo."
					},
					{
						pergunta: "Os pais participam das sessões?",
						resposta: "Os responsáveis participam do primeiro contato e, quando necessário, de conversas combinadas ao longo do processo. As sessões em si são do adolescente. [CONFIRMAR: como a Aline trabalha com os pais]"
					},
					{
						pergunta: "Como funciona o sigilo na terapia do adolescente?",
						resposta: "O que o adolescente fala na sessão fica entre nós. Aos responsáveis, comunico só o estritamente necessário para proteger o adolescente, como prevê o Código de Ética do psicólogo, e sempre conversando antes com ele."
					},
					{
						pergunta: "E se o adolescente não quiser ir à terapia?",
						resposta: "É comum, e forçar costuma não ajudar. Uma possibilidade é vir a uma primeira conversa só para conhecer, sem compromisso de continuar. Também posso conversar antes com os responsáveis sobre como fazer esse convite."
					}
				]
			}
		]
	},
	{
		pagina: "como-funciona",
		rotulo: "Como funciona",
		endereco: "/como-funciona",
		campos: [
			{
				chave: "abertura",
				rotulo: "Abertura",
				tipo: "texto",
				padrao: "A terapia acontece em sessões individuais, presenciais no Gonzaga, em Santos, ou online, por videochamada."
			},
			{
				chave: "passo1",
				rotulo: "Passo 1: Primeiro contato",
				tipo: "texto",
				padrao: "Pelo WhatsApp ou por e-mail. Respondo para entender o que você procura e combinar um horário."
			},
			{
				chave: "passo2",
				rotulo: "Passo 2: Primeira conversa",
				tipo: "texto",
				padrao: "Conversamos sobre o que trouxe você até aqui e como a terapia pode funcionar no seu caso."
			},
			{
				chave: "passo3",
				rotulo: "Passo 3: Sessões",
				tipo: "texto",
				padrao: "Individuais, em horário combinado entre nós. A continuidade é conversada ao longo do processo."
			},
			{
				chave: "modalidades",
				rotulo: "Seção \"Presencial ou online\"",
				tipo: "texto",
				padrao: "Atendo presencialmente no Santo Yoga, no Gonzaga, em Santos, e online. As sessões online acontecem por videochamada, com a mesma duração e o mesmo sigilo das presenciais."
			},
			{
				chave: "perguntas",
				rotulo: "Perguntas frequentes",
				tipo: "perguntas",
				ajuda: "Regra do CRP: o valor da sessão não aparece no site.",
				padrao: [
					{
						pergunta: "Quanto tempo dura cada sessão?",
						resposta: "[CONFIRMAR: por exemplo, 50 minutos]"
					},
					{
						pergunta: "Com que frequência são as sessões?",
						resposta: "Em geral, uma vez por semana, em dia e horário fixos combinados entre nós. [CONFIRMAR]"
					},
					{
						pergunta: "A terapia online funciona do mesmo jeito que a presencial?",
						resposta: "Segue os mesmos princípios, com a mesma duração e o mesmo sigilo. O atendimento online é reconhecido pelo Conselho Federal de Psicologia. Basta um lugar reservado e uma conexão estável."
					},
					{
						pergunta: "Qual o valor da sessão?",
						resposta: "O valor é informado no primeiro contato, pelo WhatsApp."
					},
					{
						pergunta: "Atende por convênio?",
						resposta: "[CONFIRMAR: atende por convênio? Emite recibo para reembolso?]"
					}
				]
			}
		]
	},
	{
		pagina: "contato",
		rotulo: "Contato",
		endereco: "/contato",
		campos: [{
			chave: "abertura",
			rotulo: "Abertura",
			tipo: "texto",
			padrao: "O primeiro contato pode ser pelo WhatsApp ou por e-mail. Eu mesma respondo as mensagens."
		}]
	},
	{
		pagina: "escritos",
		rotulo: "Página Escritos",
		endereco: "/conteudos",
		campos: [{
			chave: "abertura",
			rotulo: "Abertura",
			tipo: "texto",
			padrao: "Textos curtos sobre psicologia analítica, adolescência e vida adulta, para ler com calma."
		}]
	}
];
var valoresPadrao = (pagina) => Object.fromEntries((paginasEditaveis.find((p) => p.pagina === pagina)?.campos ?? []).map((c) => [c.chave, c.padrao]));
var paragrafos = (texto) => texto.split(/\n\s*\n/).map((t) => t.trim()).filter(Boolean);
// src/data/supabase.ts
var SUPABASE_URL = "https://mrubuupanqcnnxymqrvc.supabase.co";
var SUPABASE_CHAVE_PUBLICA = "sb_publishable_8dnQvXkD0TrWIyhcPnwIuQ_0HGGYNmV";
var criarCliente = (opcoes) => createClient(SUPABASE_URL, SUPABASE_CHAVE_PUBLICA, { auth: opcoes?.navegador ? {
	persistSession: true,
	autoRefreshToken: true,
	detectSessionInUrl: true,
	flowType: "implicit"
} : {
	persistSession: false,
	autoRefreshToken: false,
	detectSessionInUrl: false
} });
// src/data/textos.ts
var supabase = criarCliente();
async function carregarPagina(pagina) {
	const padrao = valoresPadrao(pagina);
	const { data } = await supabase.from("conteudo").select("dados").eq("pagina", pagina).maybeSingle();
	const salvo = data?.dados ?? {};
	const t = {
		...padrao,
		...salvo
	};
	return {
		texto: (chave) => typeof t[chave] === "string" ? t[chave] : "",
		perguntas: (chave) => Array.isArray(t[chave]) ? t[chave].filter((p) => p.pergunta?.trim()) : []
	};
}
async function listarEscritos(limite) {
	let q = supabase.from("escritos").select("slug,titulo,tipo,data,resumo,corpo").eq("publicado", true).order("data", { ascending: false });
	if (limite) q = q.limit(limite);
	const { data } = await q;
	return data ?? [];
}
async function buscarEscrito(slug) {
	const { data } = await supabase.from("escritos").select("slug,titulo,tipo,data,resumo,corpo").eq("publicado", true).eq("slug", slug).maybeSingle();
	return data ?? null;
}
var dataBR = (iso) => iso.split("-").reverse().join("/");
export { paragrafos as a, listarEscritos as i, carregarPagina as n, dataBR as r, buscarEscrito as t };
