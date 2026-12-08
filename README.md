# DevaNews (front-end)

Portal de notícias feito em grupo no desafio da Devaria: home com as notícias agrupadas por categoria, página da notícia, seções, busca e área administrativa (notícias, categorias e usuários).

Consome a API do DevaNews (repositório separado).

## Stack

Next.js 16 (Pages Router), React 19, React Bootstrap, Sass, Axios, Vitest.

## Como rodar

Requisito: Node 22+ e a API rodando.

```bash
npm install
```

```bash
cp .env.example .env.local
```

Em `.env.local`, `NEXT_PUBLIC_API_URL` aponta para a API, sem `/api` no final.

```bash
npm run dev
```

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm start` | Roda o build |
| `npm test` | Testes unitários (Vitest) |

## Rotas

| Rota | Conteúdo |
| --- | --- |
| `/` | Notícias agrupadas por categoria |
| `/article/[id]` | Notícia |
| `/section/[id]` | Notícias de uma categoria |
| `/source/[busca]` | Resultado da busca, com o termo destacado |
| `/admin` | Login e gestão de notícias e categorias |
| `/users` | Gestão de usuários |

## Comportamento

- O texto das notícias é sempre exibido como texto: HTML gravado numa matéria ou digitado na busca não é interpretado.
- Token expirado ou inválido (401) encerra a sessão e volta para o login.
