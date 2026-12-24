# A Mesa do Kaike

Portfólio pessoal de Kaike Maciel (Assistente de IA na ClearIT).
Conceito: a mesa de trabalho vista de cima, onde **tudo pode ser arrastado**. Uma pasta solta embaixo da luminária revela a história do projeto.

## Rodar

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de produção
npm run typecheck && npm run lint
```

## Onde fica cada coisa

| O quê | Onde |
|---|---|
| Textos dos projetos, artigo e secundários | `src/content/projetos.ts` |
| Nome, cargo, links (GitHub, LinkedIn, e-mail) | `src/content/perfil.ts` |
| Fotos, playlists e arquibancada (Caprichoso + Fluminense) | `src/content/midia.ts` |
| Tokens de design (cores, fontes, espaços) | `src/app/globals.css` |
| A mesa e os objetos | `src/components/desk/` |
| Painéis (dossiê, álbum, arquibancada, Rorschach, fotos, fichário) | `src/components/panels/` |
| Versão em texto para recrutadores | `src/app/direto/page.tsx` → `/direto` |

Um único conteúdo alimenta a mesa, o álbum e o modo direto: edite só em `src/content/`.

## Adicionar o material íntimo

**Fotos (5 a 7 pares antes/depois):** coloque os arquivos em `public/fotos/` com o padrão `foto-01-antes.jpg` / `foto-01-depois.jpg`. Cada par precisa ter **o mesmo tamanho em pixels e o mesmo enquadramento**. Depois registre o par em `fotos` (`src/content/midia.ts`):

```ts
{ antes: "/fotos/foto-01-antes.jpg", depois: "/fotos/foto-01-depois.jpg", alt: "o que aparece na foto", largura: 2000, altura: 1333, legenda: "opcional" }
```

**Playlists:** cole o link de compartilhamento do Spotify em `playlists`:

```ts
{ titulo: "nome da playlist", url: "https://open.spotify.com/playlist/..." }
```

Enquanto as listas estiverem vazias, o site mostra estados em branco ("revelando…", "fita ainda sem gravação").

## Links diretos

Abrem a mesa já com um painel aberto. São bons para mandar a alguém:

`/?abrir=campus-link` · `/?abrir=nemo` · `/?abrir=levels` · `/?abrir=artigo` · `/?abrir=lado-a` · `/?abrir=lado-b` · `/?abrir=95` · `/?abrir=arquibancada` · `/?abrir=rorschach` · `/?abrir=fotos` · `/?abrir=fichas`

## Easter eggs

- **Teia** (canto superior esquerdo): liga as três pastas com fios, na ordem liderar → mergulhar → orientar.
- **Adesivo 95**: leva direto à faixa oculta do Lado B.
- **Mancha de tinta na mesa**: o teste de Rorschach. Cada resposta abre o site por uma porta diferente (inclusive "um boi").

## Acessibilidade

- Todo objeto é um `<button>` com nome acessível, e tudo funciona por teclado (Tab + Enter).
- Os painéis usam `<dialog>` nativo: o foco fica preso dentro do painel, Esc fecha e o foco volta para o objeto que o abriu.
- A preferência de reduzir movimento é respeitada.
- O modo direto (`/direto`) traz o conteúdo completo em texto.
