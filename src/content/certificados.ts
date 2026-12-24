/**
 * Certificados em destaque (copiados do LinkedIn). Do mais recente para o mais antigo.
 * `url`: link "Exibir credencial", quando houver; sem ele, o painel mostra só o código.
 */
export interface Certificado {
  titulo: string;
  emissor: string;
  /** Mês de emissão, como no LinkedIn. */
  emitido: string;
  competencias: readonly string[];
  credencial?: string;
  url?: string;
}

export const certificados: readonly Certificado[] = [
  {
    titulo: "Claude Academy: Building effective human-agent teams (beta)",
    emissor: "Anthropic",
    emitido: "out. 2026",
    competencias: ["IA generativa"],
    credencial: "c61b06948a26281ddf76131fbe84ba70",
  },
  {
    titulo: "Site Reliability Engineer Associate (SRE)",
    emissor: "Quode",
    emitido: "jul. 2026",
    competencias: [
      "Kubernetes",
      "Computação em nuvem",
      "Amazon Web Services",
      "AWS CloudFormation",
      "AWS Lambda",
      "Docker",
      "Gestão de projetos",
    ],
  },
  {
    titulo: "Web Academy: FullStack Development",
    emissor: "Web Academy · UFAM + Motorola",
    emitido: "mar. 2026",
    competencias: [
      "Desenvolvimento web",
      "Engenharia de sistemas",
      "Scrumban",
      "Versionamento",
      "Conteinerização",
      "TypeScript",
      "React Native",
      "Inteligência artificial",
      "Geração aumentada de recuperação (RAG)",
      "API REST",
      "Liderança de equipe",
      "Trabalho em equipe",
      "MySQL",
      "Testes manuais",
      "Git",
      "Docker",
      "JavaScript",
      "HTML",
      "CSS",
      "Node.js",
      "Ciência de dados",
      "Aprendizado de máquina",
      "Cibersegurança",
    ],
  },
  {
    titulo: "EF SET 62/100: inglês C1 (proficiente)",
    emissor: "EF SET",
    emitido: "set. 2025",
    competencias: ["Inglês"],
  },
];
