import AxeBuilder from "@axe-core/playwright";
import { test, expect } from "@playwright/test";

test("BrightLabs can check a source, save a question and confirm a simulated invitation", async ({
  page,
}) => {
  await page.goto("/#/auth/sign-in?audience=employer");
  await page.getByRole("button", { name: "Wejdź jako Karolina Wiśniewska" }).click();
  await page
    .getByRole("article")
    .filter({ hasText: "AI Product Manager" })
    .getByRole("link", { name: "Kandydaci" })
    .click();
  await expect(page.getByRole("article")).toHaveCount(4);
  const card = page.getByRole("article", { name: "Iga Zielińska" });
  const source = card.getByRole("button", { name: /portfolio/i });
  await source.press("Enter");
  await expect(page.getByRole("dialog").locator("mark")).toHaveText(
    "Mediana czasu kontroli faktury spadła z 8 do 5 minut.",
  );
  await page.keyboard.press("Escape");
  await expect(source).toBeFocused();
  await card.getByRole("button", { name: "Odłóż" }).click();
  await expect(card).toContainText("Odłożono");
  await card.getByRole("button", { name: "Cofnij decyzję" }).click();
  await card.getByRole("button", { name: "Potrzebuję wyjaśnienia" }).click();
  const question = "Jak dobrano grupę do pilotażu?";
  await page.getByLabel("Pytanie do kandydata").fill(question);
  await page.getByRole("button", { name: "Zapisz pytanie" }).click();
  await expect(card.getByRole("button", { name: "Edytuj pytanie" })).toBeFocused();
  await page.reload();
  await expect(card).toContainText(question);
  await card.getByRole("link", { name: "Zaproś na rozmowę" }).click();
  await page.getByRole("button", { name: "Anuluj" }).click();
  await expect(card.getByRole("link", { name: "Zaproś na rozmowę" })).toBeVisible();
  await card.getByRole("link", { name: "Zaproś na rozmowę" }).click();
  await page.getByRole("button", { name: "Wyślij zaproszenie" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByRole("tab", { name: "Zaproszeni", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await page.reload();
  await expect(page.locator("main")).toContainText("Iga");
  await card.getByRole("link", { name: "Iga Zielińska", exact: true }).click();
  await expect(page.getByRole("region", { name: "Historia procesu" })).toContainText(question);
  await page.goto("/#/auth/sign-in");
  await page.getByRole("button", { name: "Wejdź jako Iga Zielińska" }).click();
  await page.goto("/#/app/aplikacje/application-iga");
  await expect(page.locator("main")).toContainText("Zaproszenie na rozmowę");
  await expect(page.locator("main")).not.toContainText(question);
});

test("screening cards wrap at narrow widths and recover from empty searches", async ({ page }) => {
  await page.goto("/#/auth/sign-in");
  await page.getByRole("button", { name: "Wejdź jako Karolina Wiśniewska" }).click();
  await page.goto("/#/app/kandydaci");
  const cards = page.getByRole("article");
  await expect(cards).toHaveCount(8);
  for (const width of [
    1280, 1101, 1100, 1099, 950, 900, 851, 850, 849, 768, 767, 701, 700, 699, 601, 600, 599, 390,
    320,
  ]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(
      () =>
        new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        ),
    );
    expect(
      await cards.evaluateAll((items) =>
        items.every(
          (item) =>
            item.scrollWidth <= item.clientWidth + 1 &&
            item.getBoundingClientRect().right <= innerWidth &&
            Array.from(item.querySelectorAll("button")).every(
              (b) => b.getBoundingClientRect().right <= item.getBoundingClientRect().right + 1,
            ),
        ),
      ),
    ).toBe(true);
    if ([1280, 390, 320].includes(width))
      await page.screenshot({ path: `artifacts/screening-${width}.png`, fullPage: true });
  }
  await page.getByRole("searchbox").fill("Domański");
  await expect(cards).toHaveCount(1);
  await cards.getByRole("button", { name: /Wymagania i cytaty/ }).click();
  await expect(cards.getByText("Brak informacji w zgłoszeniu")).toBeVisible();
  await page.getByRole("searchbox").fill("zzz");
  await page.getByRole("button", { name: "Wyczyść filtry" }).click();
  await expect(cards).toHaveCount(8);
});

test("filtering keeps the job and search on return, and announces a decision leaving the results", async ({
  page,
}) => {
  await page.goto("/#/auth/sign-in?audience=employer");
  await page.getByRole("button", { name: "Wejdź jako Karolina Wiśniewska" }).click();
  await page
    .getByRole("article")
    .filter({ hasText: "AI Product Manager" })
    .getByRole("link", { name: "Kandydaci" })
    .click();
  const status = page.getByRole("tab", { selected: true });
  const query = page.getByRole("searchbox");
  await page.getByRole("tab", { name: "Wszystkie", exact: true }).press("ArrowRight");
  await expect(status).toHaveText("Do oceny");
  await query.fill("Domański");
  const card = page.getByRole("article", { name: "Jan Domański" });
  await card.getByRole("link", { name: /Zgłoszenie i CV/ }).click();
  await page
    .getByRole("navigation", { name: "Ścieżka nawigacji" })
    .getByRole("link", { name: "Kandydaci" })
    .click();
  await expect(query).toHaveValue("Domański");
  await expect(status).toHaveText("Do oceny");
  await expect(page.getByRole("combobox", { name: "Ogłoszenie" })).toHaveValue(
    "20000000-0000-4000-8000-000000000001",
  );
  await card.getByRole("button", { name: "Odłóż" }).press("Enter");
  await expect(page.getByRole("heading", { name: "Zgłoszenia" })).toBeFocused();
  await expect(page.getByRole("status").filter({ hasText: "Jan Domański" })).toContainText(
    "Odłożono",
  );
  await page.getByRole("tab", { name: "Odłożone", exact: true }).click();
  await expect(card).toBeVisible();
  await page.goBack();
  await expect(status).toHaveText("Do oceny");
  await page.goForward();
  await expect(status).toHaveText("Odłożone");
  await page.getByRole("button", { name: "Wyczyść filtry" }).click();
  await expect(query).toHaveValue("");
  await expect(page.getByRole("article")).toHaveCount(4);
});

test("mobile evidence and editable questions are accessible and protected against accidental deletion", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 680 });
  await page.goto("/#/auth/sign-in?audience=employer");
  await page.getByRole("button", { name: "Wejdź jako Karolina Wiśniewska" }).click();
  await page.goto("/#/app/kandydaci");
  const filters = page.getByRole("button", { name: /Filtry ·/ });
  await filters.press("Enter");
  await expect(page.getByRole("tab", { name: "Do oceny", exact: true })).toBeVisible();
  await expect(page.getByRole("combobox", { name: "Sortuj zgłoszenia" })).toBeVisible();
  await filters.press("Enter");
  await page.getByRole("button", { name: "Do zgłoszeń", exact: true }).press("Enter");
  await expect(page.getByRole("article").first().getByRole("heading")).toBeFocused();
  await expect(page.getByRole("article").first().getByRole("heading")).toBeInViewport();
  const card = page.getByRole("article", { name: "Ewa Wójcik" });
  const expand = card.getByRole("button", { name: /Wymagania i cytaty/ });
  await expect(expand).toHaveAttribute("aria-expanded", "false");
  await expect(card.getByText("Własny wkład", { exact: true })).toBeVisible();
  await expand.press("Enter");
  const source = card.getByRole("button", { name: /CV .*Badanie potrzeb/ });
  await source.press("Enter");
  await expect(page.getByRole("dialog").locator("mark")).toContainText("600 wiadomościach");
  await page.getByRole("dialog").evaluate(async (dialog) => {
    await Promise.all(dialog.getAnimations().map((animation) => animation.finished));
  });
  const dialogAudit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(dialogAudit.violations).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(source).toBeFocused();
  // Base UI restores focus before the exiting dialog has finished fading out.
  await expect(page.locator('[data-slot="dialog-content"]')).toHaveCount(0);
  const audit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(audit.violations).toEqual([]);
  await card.getByRole("button", { name: "Potrzebuję wyjaśnienia" }).click();
  const question = page.getByLabel("Pytanie do kandydata");
  await question.fill(" ");
  await expect(page.getByRole("alert")).toContainText("Wpisz pytanie");
  await expect(page.getByRole("button", { name: "Zapisz pytanie" })).toBeDisabled();
  await question.fill("Jak wyglądał pomiar? ".repeat(50));
  await page.getByRole("button", { name: "Zapisz pytanie" }).click();
  await expect(card.getByRole("status")).toContainText("Jak wyglądał pomiar?");
  await card.getByRole("button", { name: "Cofnij decyzję" }).click();
  await page.keyboard.press("Escape");
  await expect(card.getByRole("status")).toContainText("Jak wyglądał pomiar?");
  await card.getByRole("button", { name: "Cofnij decyzję" }).click();
  await page.getByRole("button", { name: "Usuń pytanie" }).click();
  await expect(card.getByRole("button", { name: "Odłóż" })).toBeFocused();
});

for (const employer of [
  {
    name: "Karolina Wiśniewska",
    roles: [
      ["AI Product Manager", "Badanie potrzeb"],
      ["AI Operations Specialist", "Opis procesu"],
    ],
  },
  {
    name: "Tomasz Zieliński",
    roles: [
      ["Staff AI Engineer", "Integracje modeli"],
      ["Growth Lead — AI Products", "Wybór segmentu"],
    ],
  },
  {
    name: "Julia Bukowska",
    roles: [
      ["Senior Product Designer — AI", "Badania"],
      ["Machine Learning Engineer", "Dane i narzędzia"],
    ],
  },
]) {
  test(`${employer.name} can verify job-specific evidence on both offers`, async ({ page }) => {
    await page.goto("/#/auth/sign-in?audience=employer");
    await page.getByRole("button", { name: "Wejdź jako " + employer.name }).click();
    for (const [title, criterion] of employer.roles) {
      await page.goto("/#/app/oferty");
      const jobs = page.getByRole("article");
      await expect(jobs).toHaveCount(2);
      await jobs.filter({ hasText: title }).getByRole("link", { name: "Kandydaci" }).click();
      const cards = page.getByRole("article").filter({ hasText: title });
      await expect(cards).toHaveCount(4);
      await expect(page.getByRole("article")).toHaveCount(4);
      await expect(cards.getByRole("button", { name: /Wymagania i cytaty/ })).toHaveCount(4);
      await expect(cards.filter({ hasText: "Projekt w CV" })).toHaveCount(2);
      await expect(cards.filter({ hasText: "brak przykładu w CV" })).toHaveCount(1);
      const withoutProject = cards.filter({ hasText: "Brak przykładu projektu w zgłoszeniu" });
      await expect(withoutProject).toHaveCount(1);
      await expect(withoutProject.getByText("Wynik projektu")).toHaveCount(0);
      await expect(withoutProject.getByRole("button", { name: /portfolio/i })).toHaveCount(0);
      await withoutProject.getByRole("button", { name: /CV .*Umiejętności/ }).press("Enter");
      await expect(page.getByRole("dialog").locator("mark")).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(page.getByRole("dialog")).toHaveCount(0);
      const card = cards.filter({ hasText: "Projekt w CV" }).first();
      await card.getByRole("button", { name: /Wymagania i cytaty/ }).click();
      await expect(card.getByText(criterion, { exact: true })).toBeVisible();
      await card.getByRole("button", { name: new RegExp("CV .*" + criterion) }).press("Enter");
      await expect(page.getByRole("dialog").locator("mark")).toBeVisible();
      await page.keyboard.press("Escape");
    }
  });
}

test("CV and answer tabs reflect the source shown on the card", async ({ page }) => {
  await page.goto("/#/auth/sign-in?audience=employer");
  await page.getByRole("button", { name: "Wejdź jako Karolina Wiśniewska" }).click();
  for (const [name, label, content] of [
    ["Ewa Wójcik", "Projekt w CV", "Projekt · Klasyfikacja wiadomości od klientów"],
    ["Iga Zielińska", "Projekt w odpowiedzi", "Odpowiadałam za pilotaż asystenta do faktur."],
    ["Jan Domański", "Brak przykładu projektu", "Pracuję przy produktach B2B"],
  ]) {
    await page.goto("/#/app/kandydaci");
    const card = page.getByRole("article", { name });
    await expect(card).toContainText(label);
    await card.getByRole("link", { name: "Zgłoszenie i CV" }).click();
    if (name !== "Ewa Wójcik")
      await expect(page.getByRole("tabpanel", { name: "Odpowiedź" })).toContainText(content);
    await page.getByRole("tab", { name: "CV", exact: true }).click();
    const cv = page.getByRole("tabpanel", { name: "CV", exact: true });
    await expect(cv).toContainText("Umiejętności");
    if (name === "Ewa Wójcik") await expect(cv).toContainText(content);
    else await expect(cv).not.toContainText(/Projekt ·|pilotaż asystenta|wyszukiwarki procedur/i);
  }
});

test("the requirement, summary and verbatim excerpt remain distinct through CV navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 680 });
  await page.goto("/#/auth/sign-in?audience=employer");
  await page.getByRole("button", { name: "Wejdź jako Karolina Wiśniewska" }).click();
  await page
    .getByRole("article")
    .filter({ hasText: "AI Product Manager" })
    .getByRole("link", { name: "Kandydaci" })
    .click();
  const card = page.getByRole("article", { name: "Ewa Wójcik" });
  const expand = card.getByRole("button", { name: /Wymagania i cytaty/ });
  await expect(card.getByText("Podsumowanie zgłoszenia", { exact: true })).toBeVisible();
  await expand.press("Enter");
  const row = card.locator(".screen-evidence > div").first();
  const quote = "Analizowałam błędne przekierowania i wyjątki w 600 wiadomościach.";
  await expect(row.locator(".source-label")).toHaveText(["Wymaganie z oferty", "Cytat z CV"]);
  await expect(row.locator("dd").first()).toContainText("Poprowadzisz discovery");
  await expect(row.locator(".evidence-summary")).toContainText("Przeanalizowała błędy");
  await expect(row.locator(".evidence-summary .sr-only")).toHaveText("Podsumowanie.");
  await expect(row.locator(".evidence-summary")).not.toHaveCSS(
    "background-color",
    "rgba(0, 0, 0, 0)",
  );
  await expect(row.locator("blockquote")).toHaveText("„" + quote + "”");
  const source = row.getByRole("button", { name: /Zobacz w kontekście .*CV/ });
  await page.keyboard.press("Tab");
  await expect(source).toBeFocused();
  for (const back of ["browser", "link"]) {
    await source.press("Enter");
    const dialog = page.getByRole("dialog", { name: "Ewa Wójcik" });
    await expect(dialog.getByRole("heading")).toBeFocused();
    await expect(dialog.getByRole("heading")).toBeInViewport({ ratio: 1 });
    await expect(dialog.getByText(/Poprowadzisz discovery/)).toBeInViewport({ ratio: 1 });
    await expect(dialog.locator("mark")).toHaveText(quote);
    await expect(dialog.locator("mark")).toBeInViewport({ ratio: 0.98 });
    await dialog.getByRole("link", { name: "Otwórz pełne CV" }).press("Enter");
    const mark = page.getByRole("tabpanel", { name: "CV", exact: true }).locator("mark");
    await expect(mark).toHaveText(quote);
    await expect(mark).toBeFocused();
    await expect(mark).toBeInViewport();
    if (back === "browser") await page.goBack();
    else
      await page
        .getByRole("navigation", { name: "Ścieżka nawigacji" })
        .getByRole("link", { name: "Kandydaci" })
        .press("Enter");
    await expect(expand).toHaveAttribute("aria-expanded", "true");
    await expect(source).toBeFocused();
    await expect(source).toBeInViewport();
    await expect(page.getByRole("article")).toHaveCount(4);
  }
});

test("Marek's quote follows the submitted PDF wording and keeps keyboard tab focus", async ({
  page,
}) => {
  await page.goto("/#/auth/sign-in?audience=employer");
  await page.getByRole("button", { name: "Wejdź jako Karolina Wiśniewska" }).click();
  await page.goto("/#/app/kandydaci");
  const card = page.getByRole("article", { name: "Marek Nowak" });
  await card.getByRole("button", { name: /Wymagania i cytaty/ }).click();
  const pdfQuote = "Prowadzę warsztaty z użytkownikami i zespołem obsługi.";
  await expect(card.getByText("Cytat z CV (PDF)", { exact: true })).toBeVisible();
  await card.getByRole("button", { name: /Zobacz w kontekście .*PDF/ }).press("Enter");
  await expect(page.getByRole("dialog").locator("mark")).toHaveText(pdfQuote);
  await page.getByRole("link", { name: "Otwórz pełne CV" }).press("Enter");
  await expect(page.getByTitle("Podgląd CV (PDF)")).toBeVisible();
  await expect(page.locator("mark")).toHaveText(pdfQuote);
  await expect(page.locator("mark")).toBeFocused();
  const cvTab = page.getByRole("tab", { name: "CV", exact: true });
  await cvTab.press("ArrowLeft");
  await expect(page.getByRole("tabpanel", { name: "Odpowiedź" })).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("mark")).toBeVisible();
  await expect(cvTab).toBeFocused();
});

test("answer quotes expand independently inline and keep their original context", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 680 });
  await page.goto("/#/auth/sign-in?audience=employer");
  await page.getByRole("button", { name: "Wejdź jako Karolina Wiśniewska" }).click();
  await page.goto("/#/app/kandydaci?status=pending");
  const card = page.getByRole("article", { name: "Ewa Wójcik" });
  await card.getByRole("button", { name: /Wymagania i cytaty/ }).press("Enter");
  const rows = card.locator(".screen-evidence > div");
  const row = rows.nth(1);
  const toggle = row.getByRole("button", { name: /Pokaż cytat z odpowiedzi/ });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(row.getByRole("blockquote")).toHaveCount(0);
  await toggle.press("Enter");
  const quote =
    "Wspólnie z zespołem przetestowaliśmy klasyfikator, a ja ustaliłam reguły ręcznej kontroli.";
  await expect(row.getByRole("blockquote")).toHaveText("„" + quote + "”");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(rows.first().getByRole("blockquote")).toBeVisible();
  await expect(rows.last().getByRole("blockquote")).toHaveCount(0);
  const context = row.getByRole("button", { name: /Zobacz w kontekście/ });
  await context.press("Enter");
  await expect(page.getByRole("dialog").locator("mark")).toHaveText(quote);
  await page.keyboard.press("Escape");
  await expect(context).toBeFocused();
  await row.getByRole("button", { name: /Ukryj cytat z odpowiedzi/ }).press("Space");
  await expect(toggle).toBeFocused();
  await expect(row.getByRole("blockquote")).toHaveCount(0);
  const overview = page.getByRole("article", { name: "Iga Zielińska" }).locator(".screen-summary");
  await overview.getByRole("button", { name: /Pokaż cytat z odpowiedzi/ }).click();
  await expect(overview.getByRole("blockquote")).toContainText("Ustaliłam z księgowością");
});
