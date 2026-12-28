# Oxe Online

Lista de vagas agrupadas por empresa, com busca, filtros e vagas salvas no navegador.

**Veja no ar:** [douglasabnovato.github.io/oxe-online](https://douglasabnovato.github.io/oxe-online/)

<p align="center">
  <img alt="Oxe Online no computador, com o aviso de projeto de estudo, a busca, os filtros e as vagas por empresa" src="./.github/tela-computador-2026-12-26.jpg" width="560">
  <img alt="Oxe Online no celular, com a busca e os filtros em uma coluna" src="./.github/tela-celular-2026-12-26.jpg" width="200">
</p>

*Telas do site no ar em 26/12/2026, a 1366 e a 375 px.*

> **Projeto de estudo.** As empresas são reais, mas as vagas são de exemplo. "Candidatar-se" abre a página de carreiras da empresa, e nada é enviado por aqui.

## O que ele faz

- Busca por palavras, em qualquer ordem, sem diferenciar acento nem maiúscula.
- Filtra por empresa, por trabalho remoto e só pelas vagas salvas.
- Guarda as vagas salvas no próprio navegador.
- Põe os filtros no endereço, para compartilhar a mesma lista.

## Como rodar

Você precisa do Git e do Node 22.

```bash
git clone https://github.com/douglasabnovato/oxe-online.git
cd oxe-online
npm ci
npm run dev
```

Abra http://localhost:5173. Para parar, use Ctrl+C.

## Como testar

```bash
npm run lint
npm test
npm run build
npx playwright install chromium
npx playwright test
```

O `npx playwright install` baixa o navegador e só é preciso uma vez. Os mesmos testes rodam no [CI](https://github.com/douglasabnovato/oxe-online/actions/workflows/ci.yml).

## Tecnologias

React 18, TypeScript, Material UI 9 e Vite. Testes com Vitest, Playwright e axe. O site fica no GitHub Pages.

## O que aprendi

> Proposta de 01/11/2026, escrita a partir do código e das dependências. Ajuste com a sua experiência.

- Montar interfaces com React, TypeScript e Material UI.
- Estilizar componentes com Emotion.
- Gerar build com verificação de tipos (`tsc --noEmit && vite build`).
- Testar a interface com Vitest.

## Próximos passos

- [#43](https://github.com/douglasabnovato/oxe-online/issues/43) Migrar para o React 19 e o TypeScript 7.
- [#50](https://github.com/douglasabnovato/oxe-online/issues/50) Mostrar a data real de publicação da vaga.
- [#52](https://github.com/douglasabnovato/oxe-online/issues/52) Explicar o link de "só salvas" quando outra pessoa abre.
- [#53](https://github.com/douglasabnovato/oxe-online/issues/53) Trocar o selo "Contratando agora", igual em todas as empresas.

## Documentação

| Documento | O que tem |
|---|---|
| [MVP.md](docs/MVP.md) | Os critérios do projeto, com a prova de cada um |
| [ARQUITETURA.md](docs/ARQUITETURA.md) | Estrutura e decisões |
| [DEPLOY.md](docs/DEPLOY.md) | Como o site é publicado |
| [PLANO-DE-ACAO.md](docs/PLANO-DE-ACAO.md) | O plano de cada ciclo |
| [HISTORICO.md](docs/HISTORICO.md) | O que já foi feito |

---

Feito por [@douglasabnovato](https://github.com/douglasabnovato), a partir de um [layout no Figma](https://www.figma.com/files/team/1171829626239227287/Jamboo?fuid=850142401757702475).
