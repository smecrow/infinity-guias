import { expect, test, type Page } from "@playwright/test";

const routes = [
  ["/", "Guias dos seus serviços em um só lugar"],
  ["/contato", "Fale com a gente"],
  ["/tutoriais/minhainfinitygo", "Como usar o Minha Infinity Go"],
  ["/tutoriais/ittv-plus", "Como usar o ITTV Plus"],
  ["/tutoriais/ittv-plus/criacao", "Como criar e ativar sua conta ITTV Plus"],
  ["/tutoriais/speedtest", "Como fazer o teste de velocidade"],
  ["/tutoriais/watchtv", "Como ativar sua conta Watch Brasil"],
  ["/tutoriais/clube-infinitygo", "Como usar o Clube InfinityGO"],
  ["/tutoriais/mediquo", "Como usar o MediQuo"],
] as const;

test.describe("rotas públicas", () => {
  for (const [route, heading] of routes) {
    test(`${route} responde e exibe seu título`, async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.ok()).toBeTruthy();
      await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    });
  }
});

test("home oferece os guias principais", async ({ page }) => {
  await page.goto("/");
  const guides = page.getByRole("region", { name: "Escolha um guia" });
  await expect(guides.getByRole("link", { name: /Minha Infinity Go/ })).toBeVisible();
  await expect(guides.getByRole("link", { name: /ITTV Plus/ })).toBeVisible();
  await expect(guides.getByRole("link", { name: /Teste de velocidade/ })).toBeVisible();
  await expect(guides.getByRole("link", { name: /WatchTV/ })).toBeVisible();
  await expect(guides.getByRole("link", { name: /Clube InfinityGO/ })).toBeVisible();
  await expect(guides.getByRole("link", { name: /MediQuo/ })).toBeVisible();
});

test("sitemap lista as rotas públicas dos guias", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.ok()).toBeTruthy();
  expect(await response.text()).toContain("/tutoriais/mediquo</loc>");
});

test("guia do Clube InfinityGO mostra os 7 passos com imagens", async ({ page }) => {
  await page.goto("/tutoriais/clube-infinitygo");
  await expect(page.getByRole("article")).toHaveCount(7);
  await expect(page.getByRole("img", { name: /Captura de tela do passo/ })).toHaveCount(7);
  await expect(page.getByRole("link", { name: "como instalar o Minha Infinity Go" })).toHaveAttribute("href", "/tutoriais/minhainfinitygo");
});

test("guia do MediQuo mostra os passos de cada aba", async ({ page }) => {
  await page.goto("/tutoriais/mediquo");
  await expect(page.getByRole("article")).toHaveCount(5);
  await expect(page.getByRole("img", { name: /Captura de tela do passo/ })).toHaveCount(3);
  await expect(page.getByRole("link", { name: "como instalar o Minha Infinity Go" })).toHaveAttribute("href", "/tutoriais/minhainfinitygo");

  await page.goto("/tutoriais/mediquo?tab=ja-possui-cadastro");
  await expect(page.getByRole("article")).toHaveCount(4);
  await expect(page.getByRole("img", { name: /Captura de tela do passo/ })).toHaveCount(2);
});

test("guia Imagina Só foi descontinuado", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: /Imagina Só/ })).toHaveCount(0);
  const response = await page.goto("/tutoriais/imagina-so");
  expect(response?.status()).toBe(404);
});

// O HTML do servidor já mostra os botões antes de o React ligar os cliques; um clique
// nessa janela se perde. O botão de tema só é renderizado após a montagem no cliente,
// então sua presença indica que a página foi hidratada.
async function waitForHydration(page: Page) {
  await expect(page.getByRole("button", { name: /^Ativar tema/ })).toBeVisible();
}

test("seletores alternam o tutorial e expõem o estado", async ({ page }) => {
  await page.goto("/tutoriais/speedtest");
  await waitForHydration(page);
  const android = page.getByRole("button", { name: "Android", exact: true });
  await android.click();
  await expect(android).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText("Abra a loja de aplicativos do seu celular (Play Store).", { exact: true })).toBeVisible();
});

test("subguia pode ser acessado e compartilhado por URL", async ({ page }) => {
  await page.goto("/tutoriais/minhainfinitygo?tab=faturas");
  await expect(page.getByRole("heading", { level: 1, name: "Como pagar minhas faturas?" })).toBeVisible();
  await waitForHydration(page);
  await page.getByRole("button", { name: "Voltar ao tutorial principal" }).click();
  await expect(page).toHaveURL(/\/tutoriais\/minhainfinitygo$/);
});

test("menu móvel informa estado aberto e navega", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Fluxo exclusivo do viewport móvel");
  await page.goto("/");
  await waitForHydration(page);
  const menu = page.getByRole("button", { name: "Abrir menu" });
  await menu.click();
  await expect(page.getByRole("button", { name: "Fechar menu" })).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("link", { name: "Contato", exact: true }).click();
  await expect(page).toHaveURL(/\/contato$/);
});

test("página de contato rotula o mapa", async ({ page }) => {
  await page.goto("/contato");
  await expect(page.getByTitle("Localização da loja InfinityGO em Caldas Novas")).toBeVisible();
});

test("rota inexistente apresenta recuperação", async ({ page }) => {
  const response = await page.goto("/guia-inexistente");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: "Página não encontrada" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Voltar aos guias" })).toBeVisible();
});
