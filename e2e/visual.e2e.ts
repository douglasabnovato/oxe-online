/* Visual do topo, da busca e das vagas (#47), medido no navegador a 1280 e a 375 px */
import { test, expect, type Locator } from "@playwright/test";

const caixa = async (l: Locator) => (await l.boundingBox())!;

test("a 320 px o selo com as vagas da empresa aparece inteiro, sem rolagem lateral (#53)", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("./");
  const selo = page.getByText("2 VAGAS · 2 ACEITAM REMOTO");
  await expect(selo).toBeVisible();
  expect(await selo.evaluate((el) => el.scrollWidth <= el.clientWidth), "texto do selo cortado").toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

for (const largura of [1280, 375]) {
  test.describe(`${largura} px`, () => {
    test.use({ viewport: { width: largura, height: 800 } });

    test("rótulo da busca fica acima do campo: vazio, em foco e preenchido", async ({ page }) => {
      await page.goto("./");
      const campo = page.getByLabel("Procure por uma vaga de emprego");
      const rotulo = page.getByText("Procure por uma vaga de emprego").first();
      const moldura = page.locator(".MuiInputBase-root").first();
      const acima = async () => {
        const [r, m] = [await caixa(rotulo), await caixa(moldura)];
        /* O contorno de foco ocupa 5 px para fora da moldura (2 de afastamento e 3 de traço) */
        expect(r.y + r.height, "o rótulo encosta no contorno de foco").toBeLessThanOrEqual(m.y - 5);
      };
      await acima();
      await campo.focus();
      await acima();
      await campo.fill("android");
      await acima();
    });

    test("sem faixa vazia entre o aviso e a foto, e logo centralizado na barra", async ({ page }) => {
      await page.goto("./");
      const aviso = await caixa(page.getByTestId("aviso-estudo"));
      const foto = await caixa(page.locator("main > div").first());
      expect(Math.abs(foto.y - (aviso.y + aviso.height))).toBeLessThanOrEqual(1);
      const barra = await caixa(page.locator("header"));
      const logo = await caixa(page.locator("header svg"));
      expect(Math.abs(logo.y + logo.height / 2 - (barra.y + barra.height / 2))).toBeLessThanOrEqual(1);
    });

    test("cargo, cidade e salário em linhas próprias, só uma ação cheia e sem rolagem lateral", async ({ page }) => {
      await page.goto("./");
      const vaga = page.getByRole("listitem").filter({ hasText: "Senior Android Engineer" });
      const linhas = [vaga.getByRole("heading"), vaga.getByText(/^San Francisco$/), vaga.getByText(/^US\$ 130 mil/)];
      const topos = await Promise.all(linhas.map(async (l) => (await caixa(l)).y));
      expect(topos[0]).toBeLessThan(topos[1]);
      expect(topos[1]).toBeLessThan(topos[2]);
      const fundo = (l: Locator) => l.evaluate((el) => getComputedStyle(el).backgroundColor);
      expect(await fundo(vaga.getByRole("link"))).toBe("rgb(194, 65, 12)");
      expect(await fundo(vaga.getByRole("button"))).toBe("rgba(0, 0, 0, 0)");
      const { scrollWidth, innerWidth } = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth }));
      expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
    });
  });
}

/* "Candidatar-se" quebrava no hífen a 360 px */
for (const largura of [320, 360, 375]) {
  test(`a ${largura} px o texto dos botões da vaga cabe em uma linha`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: 800 });
    await page.goto("./");
    const vaga = page.getByRole("listitem").filter({ hasText: "Senior Android Engineer" });
    for (const botao of [vaga.getByRole("link"), vaga.getByRole("button")]) {
      const linhas = await botao.evaluate((el) => {
        const texto = [...el.childNodes].filter((n) => n.nodeType === Node.TEXT_NODE)[0];
        const faixa = document.createRange();
        faixa.selectNodeContents(texto);
        return new Set([...faixa.getClientRects()].map((r) => Math.round(r.top))).size;
      });
      expect(linhas).toBe(1);
    }
    const [conteudo, tela] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    expect(conteudo).toBe(tela);
  });
}
/* Fim de visual.e2e.ts */
