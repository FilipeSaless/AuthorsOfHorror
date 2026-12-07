# AuthorsOfHorror

Site estático (HTML/CSS/JS puro), servido a partir da pasta `public/`.

## Rodar localmente

```bash
npx serve public
```

## Deploy na Vercel

O arquivo `vercel.json` já configura o projeto (sem build, saída em `public/`).

- **Pelo painel:** importe o repositório em https://vercel.com/new — não é preciso alterar nenhuma configuração.
- **Pela CLI:**
  ```bash
  npm i -g vercel
  vercel          # preview
  vercel --prod   # produção
  ```

## Créditos

Ícones de bandeira (`public/images/icons/flags/`) do [Noto Emoji](https://github.com/googlefonts/noto-emoji), do Google, licença [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0).
