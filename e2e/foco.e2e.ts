/* Foco visível em todas as tabulações, axe (WCAG 2.2 AA, inclui contraste) e filtros na URL, no navegador real */
import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

/* Descreve o foco atual: elemento visível que mostra o indicador e a espessura do contorno */
async function focoAtual(page: Page) {
  return page.evaluate(() => {
    const a = document.activeElement as HTMLElement | null;
    if (!a || a === document.body) return null;
    /* Caixa de seleção: input invisível, foco no botão que a envolve; campo e seletor: foco na moldura */
    const alvo = getComputedStyle(a).opacity === "0" ? (a.closest(".MuiButtonBase-root") as HTMLElement)
      : ((a.closest(".MuiInputBase-root") as HTMLElement | null) ?? a);
    const s = getComputedStyle(alvo);
    return {
      nome: a.getAttribute("aria-label") || a.textContent?.trim().slice(0, 40) || a.tagName,
      estilo: s.outlineStyle,
      largura: parseFloat(s.outlineWidth),
      cor: s.outlineColor,
    };
  });
}

test("toda tabulação mostra contorno de foco de pelo menos 2 px", async ({ page }) => {
  await page.goto("./");
  await expect(page.getByRole("status")).toHaveText("8 vagas encontradas.");
  const vistos: string[] = [];
  for (let i = 0; i < 25; i++) {
    await page.keyboard.press("Tab");
    /* Espera transições de estilo terminarem antes de medir */
    await page.waitForTimeout(350);
    const f = await focoAtual(page);
    if (!f) break;
    /* "auto" é o anel padrão do navegador, sem contraste garantido; o MUI ainda zera o outline */
    expect(f.estilo, `sem contorno próprio em "${f.nome}"`).toBe("solid");
    expect(f.largura, `contorno fino em "${f.nome}"`).toBeGreaterThanOrEqual(2);
    vistos.push(f.nome);
  }
  /* Logotipo, busca, empresa, "Só salvas" e os botões das vagas */
  expect(vistos.length).toBeGreaterThanOrEqual(6);
  expect(vistos).toContain("Oxe Online — início");
});

test("axe sem violações WCAG 2.2 AA, com e sem filtro", async ({ page }) => {
  await page.goto("./");
  const tags = ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"];
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations).toEqual([]);
  await page.goto("./?q=cobol");
  await expect(page.getByRole("status")).toHaveText("Nenhuma vaga encontrada.");
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations).toEqual([]);
});

test("filtros da URL abrem a mesma lista e a busca atualiza a URL", async ({ page }) => {
  await page.goto("./?empresa=twitch");
  await expect(page.getByRole("status")).toHaveText("2 vagas encontradas.");
  await page.getByLabel("Procure por uma vaga de emprego").fill("android");
  await expect(page).toHaveURL(/q=android/);
  await expect(page).toHaveURL(/empresa=twitch/);
});

test("link com remoto abre só as vagas remotas, e o axe segue sem violações", async ({ page }) => {
  await page.goto("./?empresa=twitch&remoto=1");
  await expect(page.getByRole("status")).toHaveText("2 vagas encontradas.");
  await expect(page.getByLabel("Aceita remoto")).toBeChecked();
  await page.goto("./?remoto=1&q=ios");
  await expect(page.getByRole("status")).toHaveText("Nenhuma vaga encontrada.");
  const tags = ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"];
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations).toEqual([]);
});

test("limpar filtros pelo teclado leva o foco para a busca (#51)", async ({ page }) => {
  await page.goto("./?q=cobol");
  await page.getByRole("button", { name: "Limpar filtros" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toHaveText("8 vagas encontradas.");
  await expect(page.getByLabel("Procure por uma vaga de emprego")).toBeFocused();
});

test("remover salvas pelo teclado leva o foco para a vaga seguinte e, na última, para Só salvas (#51)", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("oxe-online.saved", JSON.stringify(["n1", "n2", "t1"])));
  await page.goto("./?salvas=1");
  const status = page.getByRole("status");
  const botoes = page.getByRole("button", { name: /^Remover dos salvos:/ });
  await expect(status).toHaveText("3 vagas encontradas.");
  await botoes.first().focus();

  /* A seguinte pode estar na mesma empresa ou na próxima */
  for (const sobra of ["2 vagas encontradas.", "1 vaga encontrada."]) {
    await page.keyboard.press("Enter");
    await expect(status).toHaveText(sobra);
    await expect(botoes.first()).toBeFocused();
  }
  await page.keyboard.press("Enter");
  await expect(status).toHaveText("Nenhuma vaga salva ainda.");
  const caixa = page.getByLabel("Só salvas (0)");
  await expect(caixa).toBeFocused();

  /* Dali o teclado continua: desmarcar traz a lista de volta */
  await page.keyboard.press("Space");
  await expect(status).toHaveText("8 vagas encontradas.");
  await expect(caixa).toBeFocused();
});

test("remover a salva do fim da lista pelo teclado leva o foco para a anterior (#51)", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("oxe-online.saved", JSON.stringify(["n1", "n2", "t1"])));
  await page.goto("./?salvas=1");
  const botoes = page.getByRole("button", { name: /^Remover dos salvos:/ });
  await expect(botoes).toHaveCount(3);
  const anterior = await botoes.nth(1).getAttribute("aria-label");
  await botoes.last().focus();
  await page.keyboard.press("Enter");
  await expect(botoes).toHaveCount(2);
  await expect(page.getByRole("button", { name: anterior!, exact: true })).toBeFocused();
});

test("link de só salvas sem vaga salva explica o motivo, e ver todas mantém os outros filtros (#52)", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("./?salvas=1&empresa=twitch&remoto=1&q=commerce");
  await expect(page.getByRole("status")).toHaveText("Nenhuma vaga salva ainda.");
  await expect(page.getByText("As vagas salvas ficam só no navegador de cada pessoa.")).toBeVisible();
  const tags = ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"];
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

  await page.getByRole("button", { name: "Ver todas as vagas" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toHaveText("1 vaga encontrada.");
  await expect(page.getByRole("heading", { level: 1, name: "Vagas agrupadas por empresas" })).toBeFocused();
  await expect(page.getByLabel("Procure por uma vaga de emprego")).toHaveValue("commerce");
  await expect(page.getByLabel("Aceita remoto")).toBeChecked();
  await expect(page.getByLabel(/^Só salvas/)).not.toBeChecked();
  await expect(page).toHaveURL(/\?q=commerce&empresa=twitch&remoto=1$/);
});

test("link de só salvas com vaga salva mostra a lista de quem abre, sem a explicação (#52)", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("oxe-online.saved", JSON.stringify(["n1", "t1"])));
  await page.goto("./?salvas=1&empresa=twitch");
  await expect(page.getByRole("status")).toHaveText("1 vaga encontrada.");
  await expect(page.getByText(/ficam só no navegador de cada pessoa/)).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Ver todas as vagas" })).toHaveCount(0);
});

test("depois de salvar a primeira vaga, a explicação do link não volta (#52)", async ({ page }) => {
  await page.goto("./?salvas=1");
  await page.getByRole("button", { name: "Ver todas as vagas" }).click();
  await page.getByRole("button", { name: /^Salvar/ }).first().click();
  await page.getByLabel(/^Só salvas/).check();
  await expect(page.getByRole("status")).toHaveText("1 vaga encontrada.");
  await page.getByRole("button", { name: /^Remover dos salvos/ }).click();
  await expect(page.getByRole("status")).toHaveText("Nenhuma vaga salva ainda.");
  await expect(page.getByText(/ficam só no navegador de cada pessoa/)).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Limpar filtros" })).toBeVisible();
});

test.describe("no toque", () => {
  test.use({ hasTouch: true });
  test("limpar filtros leva o foco ao título da lista, sem abrir o teclado do celular (#51)", async ({ page }) => {
    await page.goto("./?q=cobol");
    await page.getByRole("button", { name: "Limpar filtros" }).tap();
    await expect(page.getByRole("status")).toHaveText("8 vagas encontradas.");
    await expect(page.getByRole("heading", { level: 1, name: "Vagas agrupadas por empresas" })).toBeFocused();
  });
});
/* Fim de foco.e2e.ts */
