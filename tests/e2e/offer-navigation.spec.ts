import { test, expect } from "@playwright/test";

const offer = "/#/oferty/ai-product-manager";
const recommendations = "Może też Cię zainteresować";

test("the owning company can move between an offer, its candidates and its own listings", async ({
  page,
}) => {
  await page.goto("/#/auth/sign-in?audience=employer");
  await page.getByRole("button", { name: "Wejdź jako Karolina Wiśniewska" }).click();
  const jobs = page.getByRole("article");
  await jobs
    .filter({ hasText: "AI Product Manager" })
    .getByRole("link", { name: "Zobacz ofertę" })
    .click();
  await expect(page).toHaveURL(offer);
  const panel = page.getByRole("complementary");
  const candidates = panel.getByRole("link", { name: "Kandydaci" });
  const edit = panel.getByRole("link", { name: "Edytuj ofertę" });
  const mine = page.getByRole("link", { name: "Wróć do moich ofert" });
  await expect(page.getByRole("heading", { name: recommendations })).toHaveCount(0);
  await expect(panel).not.toContainText(/kandydata|Prototyp|Moje oferty|Kandydaci \(/);
  await expect(page.getByRole("link", { name: "Wróć do moich ofert" })).toHaveAttribute(
    "href",
    "#/app/oferty",
  );
  for (const width of [
    1280, 1101, 1100, 1099, 851, 850, 849, 701, 700, 699, 601, 600, 599, 390, 320,
  ]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    });
    const first = (await candidates.boundingBox())!;
    const second = (await edit.boundingBox())!;
    expect(second.y - first.y - first.height).toBeGreaterThanOrEqual(9.9);
    expect(second.x + second.width).toBeLessThanOrEqual(width);
    expect(await panel.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    if ([1280, 390, 320].includes(width))
      await page.screenshot({
        path: `artifacts/offer-navigation/owner-${width}.png`,
        fullPage: true,
      });
  }
  await candidates.press("Enter");
  await expect(page.getByRole("heading", { name: "Zgłoszenia" })).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(4);
  await expect(page.getByRole("link", { name: "Zobacz ofertę" })).toHaveAttribute(
    "href",
    "#/oferty/ai-product-manager",
  );
  await page.getByRole("link", { name: "Zobacz ofertę" }).click();
  await mine.click();
  await expect(page.getByRole("heading", { name: "Moje oferty" })).toBeVisible();
  await jobs
    .filter({ hasText: "AI Operations Specialist" })
    .getByRole("link", { name: "Zobacz ofertę" })
    .click();
  await candidates.click();
  await expect(page.getByRole("article")).toHaveCount(4);
  await expect(page.getByRole("article", { name: "Alicja Wilk" })).toBeVisible();
  await page.getByRole("link", { name: "Zobacz ofertę" }).click();
  await page.getByRole("link", { name: "Wróć do moich ofert" }).press("Enter");
  await expect(page).toHaveURL("/#/app/oferty");
});

test("a newly published job still opens an empty candidate list", async ({ page }) => {
  await page.goto("/#/auth/sign-in?audience=employer");
  await page.getByRole("button", { name: "Wejdź jako Karolina Wiśniewska" }).click();
  await page.getByRole("link", { name: "Dodaj ofertę" }).click();
  const title = "Specjalista ds. rozliczeń";
  await page.getByLabel("Nazwa stanowiska").fill(title);
  await page
    .getByLabel("Brief — kogo szukasz i do jakiego zadania?")
    .fill("Szukamy osoby do automatyzacji rozliczeń i obsługi wyjątków w płatnościach.");
  await page.getByRole("button", { name: "Przygotuj opis z AI" }).click();
  await page.getByRole("button", { name: "Użyj propozycji" }).click();
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Opublikuj ofertę" }).click();
  await page
    .getByRole("article")
    .filter({ hasText: title })
    .getByRole("link", { name: "Zobacz ofertę" })
    .click();
  await page.reload();
  await page.getByRole("complementary").getByRole("link", { name: "Kandydaci" }).click();
  await expect(page.getByText("Nie ma jeszcze zgłoszeń.")).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(0);
  await page.getByRole("link", { name: "Zobacz ofertę" }).click();
  await page.getByRole("link", { name: "Wróć do moich ofert" }).press("Enter");
  await expect(page).toHaveURL("/#/app/oferty");
});

test("only guests and candidates get related jobs and neither can manage the offer", async ({
  page,
}) => {
  for (const name of [null, "Anna Kowalska", "Tomasz Zieliński", "Prowadzący"]) {
    if (name) {
      await page.goto("/#/auth/sign-in");
      await page.getByRole("button", { name: "Wejdź jako " + name, exact: true }).click();
    }
    await page.goto(offer);
    await expect(page.getByRole("heading", { name: "AI Product Manager", level: 1 })).toBeVisible();
    const isPublic = name === null || name === "Anna Kowalska";
    await expect(page.getByRole("heading", { name: recommendations })).toHaveCount(
      isPublic ? 1 : 0,
    );
    await expect(page.locator(".pp-offer-related .pp-job-list > *")).toHaveCount(isPublic ? 3 : 0);
    await expect(
      page
        .locator("main")
        .getByRole("link", { name: /Kandydaci|Moje oferty|Wróć do moich ofert|Edytuj ofertę/ }),
    ).toHaveCount(0);
    if (!name)
      await expect(page.getByRole("link", { name: "Wybierz osobę i aplikuj" })).toBeVisible();
    if (name === "Anna Kowalska") {
      await expect(page.getByRole("link", { name: "Aplikuj", exact: true })).toBeVisible();
      await expect(
        page.getByRole("complementary").getByRole("button", { name: "Zapisz ofertę" }),
      ).toBeVisible();
    }
  }
});

test("owner can edit, review and decide with score filters independently on two job offers", async ({
  page,
}) => {
  await page.goto("/#/auth/sign-in?audience=employer");
  await page.getByRole("button", { name: "Wejdź jako Karolina Wiśniewska" }).click();
  for (const [title, slug] of [
    ["AI Product Manager", "ai-product-manager"],
    ["AI Operations Specialist", "ai-operations-specialist"],
  ]) {
    await page.goto("/#/oferty/" + slug);
    const panel = page.getByRole("complementary");
    await expect(panel.getByRole("link", { name: "Moje oferty", exact: true })).toHaveCount(0);
    await panel.getByRole("link", { name: "Edytuj ofertę" }).click();
    await expect(page.getByLabel("Nazwa stanowiska")).toHaveValue(title);
    await page.getByRole("link", { name: "Wróć do podglądu" }).click();
    await panel.getByRole("link", { name: "Edytuj ofertę" }).click();
    const summary = "Prowadź usprawnienia produktu i sprawdzaj ich wyniki wspólnie z zespołem.";
    await page.getByLabel("Krótkie podsumowanie").fill(summary);
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: "Zapisz zmiany" }).click();
    await expect(page).toHaveURL("/#/oferty/" + slug);
    await expect(page.locator("main")).toContainText(summary);
    await panel.getByRole("link", { name: "Kandydaci", exact: true }).click();
    const job = await page.getByRole("combobox", { name: "Ogłoszenie" }).inputValue();
    const band = page.getByRole("combobox", { name: "Match Score", exact: true });
    const sort = page.getByRole("combobox", { name: "Sortuj zgłoszenia" });
    await band.selectOption("high");
    await sort.selectOption("scoreDesc");
    const scores = () =>
      page
        .locator(".screen-card .match-score")
        .allTextContents()
        .then((xs) => xs.map((x) => Number(x.match(/(\d+)%/)![1])));
    let values = await scores();
    expect(values.length).toBeGreaterThan(0);
    expect(values.every((v) => v >= 80)).toBe(true);
    expect(values).toEqual([...values].sort((a, b) => b - a));
    await sort.selectOption("scoreAsc");
    values = await scores();
    expect(values).toEqual([...values].sort((a, b) => a - b));
    const first = page.getByRole("article").first();
    const candidate = await first.getByRole("heading").innerText();
    await first.getByRole("link", { name: "Zgłoszenie i CV" }).click();
    await page
      .getByRole("navigation", { name: "Ścieżka nawigacji" })
      .getByRole("link", { name: "Kandydaci" })
      .click();
    await expect(band).toHaveValue("high");
    await expect(sort).toHaveValue("scoreAsc");
    await page.getByRole("tab", { name: "Do oceny", exact: true }).click();
    await page
      .getByRole("article", { name: candidate })
      .getByRole("button", { name: "Odłóż", exact: true })
      .click();
    await expect(page.getByRole("heading", { name: "Zgłoszenia", exact: true })).toBeFocused();
    await page.getByRole("tab", { name: "Odłożone", exact: true }).click();
    await expect(page.getByRole("article", { name: candidate })).toBeVisible();
    await page.reload();
    await expect(sort).toHaveValue("scoreAsc");
    await expect(page.getByRole("tab", { name: "Odłożone", exact: true })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await page.getByRole("button", { name: "Wyczyść filtry" }).click();
    await expect(page.getByRole("combobox", { name: "Ogłoszenie" })).toHaveValue(job);
    await expect(page.getByRole("article")).toHaveCount(4);
    await expect(page.locator(".screen-count")).not.toContainText(/\(\d+\)/);
    await page.getByRole("link", { name: "Zobacz ofertę" }).click();
    await page.getByRole("link", { name: "Wróć do moich ofert" }).click();
  }
});
