/* Cartão do link: quem compartilha lê estas marcas sem rodar JavaScript, então a imagem precisa de endereço completo e tem de existir no build */
import { test, expect } from "@playwright/test";

test("o cartão do link aponta para uma imagem que o build publica, e o manifesto tem o nome do site", async ({ page, request }) => {
  await page.goto("");
  const site = await page.locator('meta[property="og:url"]').getAttribute("content");
  expect(site).toBe("https://douglasabnovato.github.io/oxe-online/");
  expect(await page.locator('meta[property="og:image"]').getAttribute("content")).toBe(`${site}cartao.jpg`);
  const imagem = await request.get("cartao.jpg");
  expect(imagem.status()).toBe(200);
  expect(imagem.headers()["content-type"]).toContain("image/jpeg");
  const manifesto = await (await request.get("manifest.json")).json();
  expect(manifesto.short_name).toBe("Oxe Online");
});
/* Fim de cartao.e2e.ts */
