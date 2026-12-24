/**
 * Projetos — fonte única de verdade para a mesa, o álbum e o modo direto.
 * Regra: nada de números, resultados ou histórias inventadas.
 * Tudo aqui veio do próprio Kaike ou dos READMEs públicos no GitHub.
 */

export type ProjetoId = "campus-link" | "nemo" | "levels";

export interface Projeto {
  id: ProjetoId;
  faixa: number;
  nome: string;
  contexto: string;
  papel: string;
  /** A lição que liga este projeto ao próximo — espinha dorsal da narrativa. */
  licao: string;
  problema: string;
  oQueE: string;
  /** Rótulo do bloco "difícil" (no Levels, a história é outra). */
  rotuloDesafio: string;
  desafio: string;
  orgulho: string;
  tags: string[];
  /** Carimbo exibido sobre a pasta (opcional). */
  carimbo?: string;
  /** Pipeline mostrado no "raio-X" (só onde a arquitetura foi descrita). */
  raioX?: string[];
}

export const projetos: Projeto[] = [
  {
    id: "campus-link",
    faixa: 1,
    nome: "Campus Link",
    contexto: "Web Academy · UFAM + Motorola",
    papel: "Líder do time",
    licao: "aprendi a liderar",
    problema:
      "Os documentos internos da UFAM eram difíceis de consultar para alunos, professores, colaboradores e setores administrativos.",
    oQueE:
      "Um chatbot com RAG sobre os documentos da universidade. A ideia parece simples; a complexidade estava em volta: perfis de usuário, quem insere os documentos e de que forma, qualidade das respostas da IA e testes de carga. Foi meu primeiro projeto com modelo em nuvem (Gemini), uma perspectiva bem diferente de baixar, configurar e avaliar modelos locais.",
    rotuloDesafio: "O que foi difícil",
    desafio:
      "As pessoas, mais do que a técnica. Foi a primeira vez que entrei em uma equipe formada ao acaso, e o professor orientador me definiu como líder, com apoio unânime do time. Eu não queria o posto, mas fiz por onde. Projetar foi a parte tranquila, porque a UFAM me deu uma base muito boa de engenharia e arquitetura de software. Aprender a conduzir pessoas foi o desafio de verdade.",
    orgulho:
      "Percebi o quanto eu tinha a aprender como líder, e cresci com isso. Essa experiência me preparou para as equipes do Nemo e do Levels.",
    tags: ["RAG", "Gemini", "perfis de acesso", "testes de carga"],
  },
  {
    id: "nemo",
    faixa: 2,
    nome: "Nemo",
    contexto: "ClearIT",
    papel: "Desenvolvedor e gerente do projeto",
    licao: "mergulhei no desconhecido",
    problema:
      "O time fiscal perdia tempo pesquisando mudanças da reforma tributária, de notas fiscais, tributos e impostos, e como cada uma afetaria a empresa. Muita informação se perdia no caminho.",
    oQueE:
      "Uma plataforma que reúne notícias que já saíram, que estão para sair ou em votação, vindas de fontes oficiais, não oficiais e portais externos. Um agente de IA faz a pesquisa, e uma IA com RAG responde perguntas com base no que foi coletado. A base se atualiza continuamente, e tudo usa modelos locais.",
    rotuloDesafio: "O que foi difícil",
    desafio:
      "Foi o projeto que mais fugiu do meu escopo, um dos poucos em que pensei: “ok, eu não tenho noção de nada do que está acontecendo aqui”. Eram muitas siglas e muita informação; tive que estudar bastante do fiscal para validar as respostas da IA e, principalmente, para saber o que valia a pena coletar. Também eram muitas plataformas: onde não havia API, usamos scraping, o que exigiu analisar os termos de uso e o robots.txt de cada site.",
    orgulho:
      "O time não precisa mais ficar caçando informação, e eu aprendi um domínio que era totalmente novo para mim.",
    tags: ["agente de IA", "RAG", "modelos locais", "scraping responsável"],
    raioX: [
      "Fontes oficiais, não oficiais e portais externos",
      "Coleta por API — ou scraping, respeitando termos de uso e robots.txt",
      "Agente de IA pesquisa e filtra o que vale coletar",
      "Base atualizada continuamente",
      "RAG + modelo local",
      "Time fiscal pergunta; a IA responde com base no coletado",
    ],
  },
  {
    id: "levels",
    faixa: 3,
    nome: "Levels",
    contexto: "ClearIT",
    papel: "Orientador do projeto — não desenvolvedor",
    licao: "orientei sem estar no código",
    problema:
      "A empresa não tinha nada estruturado para PDI e feedback, e isso era uma dificuldade do RH.",
    oQueE:
      "Um sistema de feedback em ciclos, com autoavaliação e avaliação do gestor, dois tipos de atores (avaliador e avaliado) e gráficos para o RH.",
    rotuloDesafio: "Como foi",
    desafio:
      "Mais tranquilo que os outros. Como eu estava na gestão, consegui ter uma visão clara do todo, mesmo sem estar envolvido diretamente no desenvolvimento.",
    orgulho:
      "O que seria disperso e caótico ficou organizado, e o RH consegue ter conversas mais próximas com avaliadores e avaliados.",
    tags: ["PDI", "feedback em ciclos", "dashboards para RH", "orientação"],
    carimbo: "ORIENTADOR",
  },
];

export const artigo = {
  titulo:
    "Análise de desempenho de LLMs usando técnicas de RAG em cenários de hardware com recursos limitados",
  evento: "SBESC 2025 — Simpósio Brasileiro de Engenharia de Sistemas Computacionais (SBC)",
  autores: [
    "Gabriela Malveira",
    "Kaike Maciel",
    "João Alfredo Bessa",
    "Ricardo Miranda Filho",
    "Rosiane de Freitas",
  ],
  pergunta: "Dá para rodar LLMs em casa, sem GPU, só com um computador comum?",
  oQueFizemos: "Testamos e validamos modelos com CPU e RAM limitadas, sem GPU.",
  resposta: "Dá — mas depende do modelo. Às vezes, o menor é o que funciona.",
  url: "https://sol.sbc.org.br/index.php/sbesc_estendido/article/view/39480",
  doi: "10.5753/sbesc_estendido.2025.15675",
} as const;

export interface Secundario {
  nome: string;
  resumo: string;
  stack: string[];
  repo: string;
  site?: string;
}

export const secundarios: Secundario[] = [
  {
    nome: "payme-bot",
    resumo:
      "Cobra a mensalidade do Spotify Família sozinho: todo dia 05, o GitHub Actions dispara e-mails com os dados do Pix para os membros do plano. A lista de pessoas fica em secrets, fora do código.",
    stack: ["Python", "GitHub Actions", "SMTP"],
    repo: "https://github.com/kaikermaciel/payme-bot",
  },
  {
    nome: "personalTrainer-bot",
    resumo:
      "Um personal trainer digital: roda todo dia no GitHub Actions, gera treinos por perfil com IA (Gemma 3 27B via API do Gemini) e envia por e-mail. Se a IA cair ou estourar a cota, entra uma rotina de backup.",
    stack: ["Python", "Gemini API", "GitHub Actions"],
    repo: "https://github.com/kaikermaciel/personalTrainer-bot",
  },
  {
    nome: "dag-kubernetes",
    resumo:
      "Trabalho de Teoria dos Grafos (UFAM): modela a ordem de deploy de microsserviços no Kubernetes como um DAG e usa Simulated Annealing para reduzir a janela de instabilidade de um rolling update, comparando com Kahn e com ordem aleatória.",
    stack: ["Python", "NetworkX", "Simulated Annealing"],
    repo: "https://github.com/kaikermaciel/dag-kubernetes",
  },
  {
    nome: "Cortezão Tattoo",
    resumo: "Site de um estúdio de tatuagem, feito como freela e no ar.",
    stack: ["TypeScript"],
    repo: "https://github.com/kaikermaciel/cortezao-tattoo",
    site: "https://cortezao-tattoo.vercel.app",
  },
];
