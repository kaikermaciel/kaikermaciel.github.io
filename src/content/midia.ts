/**
 * O lado íntimo. Tudo aqui começa vazio de propósito:
 * a interface mostra estados "em branco" até o material real chegar.
 */

/**
 * Um par antes/depois. Os dois arquivos precisam ter o MESMO tamanho em pixels
 * e o mesmo enquadramento, senão a régua de comparação "pula".
 */
export interface Foto {
  /** Original, ex.: "/fotos/foto-01-antes.jpg" */
  antes: string;
  /** Editada, ex.: "/fotos/foto-01-depois.jpg" */
  depois: string;
  /** O que aparece na foto, para leitores de tela (obrigatória). */
  alt: string;
  /** O que a edição mudou, quando muda o conteúdo (ex.: pessoas removidas). */
  notaEdicao?: string;
  /** Dimensões em pixels (iguais nos dois arquivos). */
  largura: number;
  altura: number;
  /** Frase curta escrita "à mão" embaixo da foto (opcional). */
  legenda?: string;
}

/**
 * Pares exportados sem metadados (sem EXIF/GPS), lado maior 2000px.
 * 03 e 04: o "depois" era um recorte; o "antes" foi recortado igual para alinhar.
 * Legendas: PENDENTE — só se o Kaike escrever.
 */
export const fotos: Foto[] = [
  {
    antes: "/fotos/foto-01-antes.jpg",
    depois: "/fotos/foto-01-depois.jpg",
    alt: "Show do Boi Caprichoso visto da plateia: palco iluminado em roxo, colunas de fumaça branca e a cabeça de um boi gigante na decoração do alto, sob o letreiro Ensaio dos Bumbás.",
    largura: 1500,
    altura: 2000,
  },
  {
    antes: "/fotos/foto-02-antes.jpg",
    depois: "/fotos/foto-02-depois.jpg",
    alt: "Abraço de mãe: duas pessoas sentadas de costas, abraçadas, à beira de um igarapé de água cor de chá, com mesas e guarda-sóis coloridos ao fundo.",
    notaEdicao: "as pessoas ao redor foram removidas, e ficou só o abraço.",
    largura: 2000,
    altura: 1126,
  },
  {
    antes: "/fotos/foto-03-antes.jpg",
    depois: "/fotos/foto-03-depois.jpg",
    alt: "Apresentação do Boi Caprichoso na Festa da Vitória: bandeiras azuis e brancas no alto, o boi preto com fitas coloridas no palco e a plateia com celulares erguidos.",
    largura: 1000,
    altura: 2000,
  },
  {
    antes: "/fotos/foto-04-antes.jpg",
    depois: "/fotos/foto-04-depois.jpg",
    alt: "Casamento: os noivos se beijam diante de um arco de flores, com um bolo de três andares em primeiro plano.",
    largura: 1126,
    altura: 2000,
  },
  {
    antes: "/fotos/foto-05-antes.jpg",
    depois: "/fotos/foto-05-depois.jpg",
    alt: "À noite, uma mulher com o braço tatuado faz carinho em um gato branco deitado entre o capim de um canteiro.",
    largura: 1500,
    altura: 2000,
  },
];

export interface Playlist {
  titulo: string;
  /** Link de compartilhamento do Spotify (open.spotify.com/playlist/...). */
  url: string;
  /** Rótulo escrito à mão na fita. */
  rotulo?: string;
}

/** Links limpos (sem o ?si= de rastreio do Spotify). */
export const playlists: Playlist[] = [
  { titulo: "Set Antidepressivo atualizado 2k27 vai drinking", url: "https://open.spotify.com/playlist/2dsPgM4Gryy6l7GDrPdcP0" },
  { titulo: "touro negro de veludo", url: "https://open.spotify.com/playlist/2gly4XSINJohCP5ssTpEJz" },
  { titulo: "finja que está em busca da copa pistão", url: "https://open.spotify.com/playlist/4DNPLi6f8MOGSrffJW9Mrh" },
  { titulo: "churras", url: "https://open.spotify.com/playlist/2DnLrHcjskIR87NRA0ynPr" },
];

/** Extrai o ID de uma playlist do Spotify para montar o player embutido. */
export function spotifyEmbed(url: string): string | null {
  const m = url.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?playlist\/([A-Za-z0-9]+)/);
  return m ? `https://open.spotify.com/embed/playlist/${m[1]}?theme=0` : null;
}

/** As duas arquibancadas do Kaike. Só o que ele disse — nada de história inventada. */
export const arquibancada = [
  {
    id: "caprichoso",
    nome: "Caprichoso",
    contexto: "Boi-bumbá · Parintins",
    frase: "Sou Caprichoso.",
    cores: "azul e branco",
  },
  {
    id: "fluminense",
    nome: "Fluminense",
    contexto: "Tricolor das Laranjeiras",
    frase: "Sou tricolor das Laranjeiras.",
    cores: "grená, verde e branco",
  },
] as const;
