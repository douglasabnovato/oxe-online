# MVP — oxe-online

> Revisto em 16/11/2026. Nível: **Estudo (N1)**. Critérios 5 e 7 não se aplicam em N1 e saem da conta. Testado no Windows (Node 24) e no CI (Ubuntu, Node 22). Não houve teste com pessoas nem em aparelho real.

**Resumo:** 9 de 10 aplicáveis atendidos

**Finalizado:** não, desde 21/12/2026: o critério 9 está Parcial. Os 3 alertas abertos foram corrigidos na `main` em 26/12/2026, e o `ws` sai com esta versão. Falta o `parse5` 7.3.0, só dos testes. O `jsdom` 26 não aceita a versão corrigida (8.1.1), e o GitHub fechou o alerta sozinho, sem decisão do responsável. A saída é aceitar o risco numa ADR ou subir o `jsdom` para o 31, e a decisão é do responsável; o PR do `jsdom` 31.0.1 está aberto (#33). Site no ar desde 16/11/2026: https://douglasabnovato.github.io/oxe-online/. Em 18/11/2026, `curl` no site devolveu 200, com o aviso de estudo no ar.

## 1. Critérios: 9 de 10 aplicáveis atendidos

| # | Critério | Como verificar | Situação | Evidência (comando, data e resultado) |
|---|---|---|---|---|
| 1 | Problema e público claros | Dá para explicar em uma frase | Atende | README e seção 2: quem procura vaga vê as oportunidades por empresa, filtra e salva. Conferido em 15/11/2026. |
| 2 | Hipótese a validar | Aposta escrita, com meta | Atende | Seção 2, com meta e "saberemos quando". Sem validação com pessoas (N1). |
| 3 | Fluxo principal completo | Teste no navegador no CI | Atende | `npx playwright test`, 15/11/2026: 8 passaram. `e2e/fluxo.e2e.ts` busca, salva, recarrega, marca "Só salvas", confere o "Candidatar-se" e remove; `e2e/foco.e2e.ts` cobre os filtros na URL, inclusive `?remoto=1`. Roda no job `raiz` do CI. |
| 4 | Escopo enxuto | O que não entra está registrado | Atende | Seção 3. |
| 5 | Medição de uso | A métrica principal é coletada | Não se aplica (N1) | Projeto de estudo sem coleta de uso. |
| 6 | Falhas tratadas | Erro, vazio e carregamento têm resposta | Atende | `npm test`, 15/11/2026: 11 passaram, com "Nenhuma vaga encontrada.", "Nenhuma vaga salva ainda." e "Limpar filtros"; filtro inválido na URL cai em "todas". `npx playwright test`, 15/11/2026: sem `localStorage` (modo privado bloqueado) a página abre e salvar segue na sessão. Não há rede nem carregamento: os dados são locais. |
| 7 | Desempenho aceitável | LCP de até 2,5 s no celular | Não se aplica (N1) | N1. O site está no ar, mas não houve medição de LCP. |
| 8 | Acessibilidade básica | axe e teclado | Atende | `npx playwright test`, 16/11/2026: axe sem violações também com o aviso de estudo, a 375 px e a 1280 px ([run verde do PR #35](https://github.com/douglasabnovato/oxe-online/actions/runs/43884744359)). `npx playwright test`, 15/11/2026: axe WCAG 2.2 AA sem violações em 1280 px e em 375 px (o app não tem tema escuro próprio: só a tela clara existe), com e sem filtro e com "Só salvas"; contorno de 2 px ou mais em todas as tabulações. |
| 9 | Segurança e conformidade | Riscos decididos | Parcial | Desde 21/12/2026. Falta decidir o `parse5` 7.3.0 (nº 5, alto), só dos testes; o `jsdom` 26 não aceita a versão corrigida (8.1.1). `gh api "repos/douglasabnovato/oxe-online/dependabot/alerts?state=open&per_page=100"`, 26/12/2026: 0 abertos; os 3 alertas (`cross-spawn`, nº 1 e 4; `minimatch`, nº 2) foram corrigidos na `main` em 26/12/2026. O `ws` (nº 3) sai com o 8.23.4 desta versão. O GitHub fechou sozinho o nº 3 e o nº 5, por regra automática para desenvolvimento, sem decisão do responsável. `npm audit --omit=dev --package-lock-only`, 26/12/2026: 0 vulnerabilidades. Busca por formatos de chave, token e senha na árvore e no histórico, 26/12/2026: nenhum segredo; nenhum `.env` versionado. No CI, o padrão das permissões é só leitura; só o `deploy` recebe escrita. A URL guarda só os filtros, e as vagas salvas ficam no navegador da pessoa |
| 10 | Entrega confiável | CI verde antes de entrar na principal | Atende | `gh api repos/douglasabnovato/oxe-online/rules/branches/main`, 15/11/2026: `deletion`, `non_fast_forward`, `pull_request` e `required_status_checks` (ruleset `principal-protegida`). Workflow `CI` roda nos PRs para `main` e `developer/**`. |
| 11 | Testes dos fluxos críticos | Testes automatizados no CI | Atende | Job `raiz` do `.github/workflows/ci.yml` roda `npm test` (12 em 16/11/2026) e `npx playwright test` (10 em 16/11/2026), sem testes pulados. [run verde do PR #35](https://github.com/douglasabnovato/oxe-online/actions/runs/43884744359), 16/11/2026. |
| 12 | Documentação honesta | Qualquer pessoa roda o projeto | Atende | Comandos do README conferidos com o `package.json` em 15/11/2026 (`dev`, `test`, `build`, `preview`). Link publicado: `curl -s -o /dev/null -w "%{http_code}" https://douglasabnovato.github.io/oxe-online/` devolveu 200 em 16/11/2026 às 11:17, depois do [CI verde da main 70f7957](https://github.com/douglasabnovato/oxe-online/actions/runs/43882553749). |

## 2. Hipótese

Acreditamos que filtros combináveis (texto, empresa, "Aceita remoto" e "Só salvas"), guardados na URL, deixam a pessoa achar e compartilhar uma vaga sem instruções.
Meta: chegar à lista "vagas remotas da Twitch" em até 3 ações.
Saberemos quando o teste Playwright fizer esse caminho no CI e o link copiado (`?empresa=twitch&remoto=1`) abrir a mesma lista. Em N1, não há validação com pessoas.

## 3. Fora do MVP

Backend, candidatura e contas; as vagas são dados de exemplo. Ordenar por data (#12) é funcionalidade nova e não entra em N1 (fechada como não planejada em 18/11/2026).

## 4. Neste ciclo (15/11/2026)

Teste Playwright do fluxo principal com axe em 1280 px e no celular (sem tema escuro próprio); página sem `localStorage`; filtro "Aceita remoto" (#13); `npm audit fix` nas dependências de desenvolvimento; Dependabot semanal; arquivos sem uso apagados. Plano em [`PLANO-DE-ACAO.md`](PLANO-DE-ACAO.md#ciclo-de-15112026).

## 5. Neste ciclo (16/11/2026)

O responsável ligou o Pages e os alertas do Dependabot e mesclou o #18: o site está no ar. Aviso de projeto de estudo no topo da página (#19), com teste Vitest do texto e Playwright de "visível sem rolar" no celular e no desktop.

## 6. Neste ciclo (18/11/2026)

Manutenção, sem funcionalidade nova. ESLint com `react-hooks` e `jsx-a11y` no CI (`npm run lint`, sem avisos), da #14. MUI 7 → 9 com `@mui/material` e `@mui/icons-material` juntos, da #37 e da #21: lint, 12 testes Vitest, build e 10 testes Playwright verdes em 18/11/2026; `npm audit --omit=dev` com 0 vulnerabilidades. React 19 segue na #21.

## Histórico

- 26/12/2026: os 3 alertas (`cross-spawn`, nº 1 e 4; `minimatch`, nº 2) foram corrigidos na `main`, e o `ws` 8.23.4 entra nesta versão. Falta decidir o `parse5` (nº 5). Critério 9: segue Parcial. Resumo: segue 9 de 10; Finalizado: segue não.
- 21/12/2026: 3 alertas abertos do Dependabot sem decisão (3 de desenvolvimento). Critério 9: Atende → Parcial. Resumo: 10 → 9 de 10; Finalizado: sim → não.
- 03/11/2026: 9 de 10 (critério 10 "Parcial" até a proteção da `main`).
- 10/11/2026: 10 de 10, com o ruleset `principal-protegida` (#10).
- 15/11/2026: 9 de 10, com o critério 9 Parcial até os alertas do Dependabot serem ligados (passou a Atende em 16/11/2026, com os alertas ligados).
