import { test, expect } from "@playwright/test";

for (const action of ["Anuluj", "Wyślij zaproszenie"]) {
  test(`invitation closing keeps its recipient and preview after ${action}`, async ({ page }) => {
    await page.goto("/#/auth/sign-in?audience=employer");
    await page.getByRole("button", { name: "Wejdź jako Karolina Wiśniewska" }).click();
    await page.goto("/#/app/kandydaci?search=Iga");
    const card = page.getByRole("article", { name: "Iga Zielińska" });
    await card.getByRole("link", { name: "Zaproś na rozmowę" }).click();
    await page.getByText("Podgląd wiadomości", { exact: true }).click();
    const popup = page.locator('[data-slot="dialog-content"]');
    const description = popup.locator('[data-slot="dialog-description"]');
    await expect(description).toHaveText("Iga Zielińska · AI Product Manager");
    const preview = await popup.locator(".invitation-body").innerText();
    // Slow the real exit animation so CI can inspect the still-mounted popup.
    await page.addStyleTag({
      content: '[data-slot="dialog-content"][data-closed] { animation-duration: 2s !important; }',
    });
    await page.evaluate(() => {
      const observed = window as typeof window & {
        invitationExitSamples: string[];
        invitationExitObserver: MutationObserver;
      };
      observed.invitationExitSamples = [
        document.querySelector('[data-slot="dialog-content"]')?.textContent ?? "",
      ];
      observed.invitationExitObserver = new MutationObserver(() => {
        const content = document.querySelector('[data-slot="dialog-content"]');
        if (content) observed.invitationExitSamples.push(content.textContent ?? "");
      });
      observed.invitationExitObserver.observe(document.body, {
        subtree: true,
        childList: true,
        characterData: true,
      });
    });
    await page.getByRole("button", { name: action, exact: true }).click();
    await expect(popup).toHaveAttribute("data-closed", "");
    await expect(description).toHaveText("Iga Zielińska · AI Product Manager");
    await expect(popup.locator(".invitation-body")).toHaveText(preview);
    await expect(popup).not.toContainText("undefined");
    await expect(popup).not.toContainText("Ten etap zgłoszenia");
    await expect(popup).toHaveCount(0);
    const intermediateContent = await page.evaluate(() => {
      const observed = window as typeof window & {
        invitationExitSamples: string[];
        invitationExitObserver: MutationObserver;
      };
      observed.invitationExitObserver.disconnect();
      return observed.invitationExitSamples;
    });
    expect(intermediateContent.length).toBeGreaterThan(0);
    expect(
      intermediateContent.filter((text) => /undefined|Ten etap zgłoszenia/.test(text)),
    ).toEqual([]);
    await expect(card.getByRole("heading")).toBeFocused();
    await expect(card.locator(".screen-stage")).toHaveText(
      action === "Anuluj" ? "Do oceny" : "Zaproszenie na rozmowę",
    );
  });
}

test("template closing keeps the editor until the animation finishes", async ({ page }) => {
  await page.goto("/#/auth/sign-in?audience=employer");
  await page.getByRole("button", { name: "Wejdź jako Karolina Wiśniewska" }).click();
  await page.goto("/#/app/kandydaci");
  await page.getByRole("link", { name: "Szablon zaproszenia" }).click();
  await page.getByLabel("Temat zaproszenia").fill("Niezapisany temat — {imie}");
  await page.addStyleTag({
    content: '[data-slot="dialog-content"][data-closed] { animation-duration: 2s !important; }',
  });
  await page.keyboard.press("Escape");
  const popup = page.locator('[data-slot="dialog-content"]');
  await expect(popup).toHaveAttribute("data-closed", "");
  await expect(popup.locator('[data-slot="dialog-title"]')).toHaveText("Szablon zaproszenia");
  await expect(popup.getByLabel("Temat zaproszenia")).toHaveValue("Niezapisany temat — {imie}");
  await expect(popup).not.toContainText("undefined");
  await expect(popup).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Zgłoszenia", exact: true })).toBeFocused();
  await page.getByRole("link", { name: "Szablon zaproszenia" }).click();
  await expect(page.getByLabel("Temat zaproszenia")).not.toHaveValue("Niezapisany temat — {imie}");
});

test("template and invitation modals return to the list and update status on two offers", async ({
  page,
}) => {
  await page.goto("/#/auth/sign-in?audience=employer");
  await page.getByRole("button", { name: "Wejdź jako Karolina Wiśniewska" }).click();
  await page.goto("/#/app/kandydaci?oferta=20000000-0000-4000-8000-000000000001&sort=scoreDesc");
  await page.getByRole("link", { name: "Szablon zaproszenia" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByLabel("Treść zaproszenia")).toHaveValue(/Dzień dobry/);
  await page.getByLabel("Temat zaproszenia").fill("Spotkanie w {firma} — {stanowisko}");
  await page
    .getByLabel("Treść zaproszenia")
    .fill("Dzień dobry {imie}, uprzejmie prosimy o wskazanie terminu rozmowy. {rekruter}");
  await page.getByRole("button", { name: "Zapisz szablon" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.reload();
  await page.getByRole("link", { name: "Szablon zaproszenia" }).click();
  await expect(page.getByLabel("Temat zaproszenia")).toHaveValue(
    "Spotkanie w {firma} — {stanowisko}",
  );
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  for (const title of ["AI Product Manager", "AI Operations Specialist"]) {
    await page.getByRole("combobox", { name: "Ogłoszenie" }).selectOption({ label: title });
    await page.getByRole("tab", { name: "Wszystkie", exact: true }).click();
    const card = page.getByRole("article").first();
    const name = await card.getByRole("heading").innerText();
    await card.getByRole("link", { name: "Zaproś na rozmowę" }).click();
    await page.getByText("Podgląd wiadomości", { exact: true }).click();
    await expect(page.getByRole("region", { name: "Treść zaproszenia" })).toContainText(
      "Dzień dobry " + name.split(" ")[0],
    );
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(card.locator(".screen-stage")).toHaveText("Do oceny");
    await card.getByRole("link", { name: "Zaproś na rozmowę" }).click();
    await page.getByRole("button", { name: "Zamknij", exact: true }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await card.getByRole("link", { name: "Zaproś na rozmowę" }).click();
    await page.getByRole("button", { name: "Wyślij zaproszenie" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.getByRole("tab", { name: "Zaproszeni", exact: true })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    const invited = page.getByRole("article", { name });
    await expect(invited.locator(".screen-stage")).toHaveText("Zaproszenie na rozmowę");
    await expect(page.getByRole("status").filter({ hasText: "Zaproszenie wysłane" })).toContainText(
      name,
    );
    await expect(invited.getByRole("heading")).toBeFocused();
    await page.reload();
    await expect(invited.locator(".screen-stage")).toHaveText("Zaproszenie na rozmowę");
    await expect(invited.getByRole("link", { name: "Zaproś na rozmowę" })).toHaveCount(0);
    await expect(page.getByRole("combobox", { name: "Sortuj zgłoszenia" })).toHaveValue(
      "scoreDesc",
    );
  }
  await page.goto("/#/auth/sign-in");
  await page.getByRole("button", { name: "Wejdź jako Tomasz Zieliński" }).click();
  await page.goto("/#/app/szablon-zaproszenia");
  await expect(page.getByLabel("Temat zaproszenia")).not.toHaveValue(
    "Spotkanie w {firma} — {stanowisko}",
  );
  await page.keyboard.press("Escape");
  await page.goto("/#/app/kandydaci/application-iga/zaproszenie");
  await expect(page.getByRole("heading", { name: "Nie znaleziono strony" })).toBeVisible();
});

test("cancel returns from a record to the list, retaining its note and handling invalid templates", async ({
  page,
}) => {
  await page.goto("/#/auth/sign-in?audience=employer");
  await page.getByRole("button", { name: "Wejdź jako Karolina Wiśniewska" }).click();
  await page.goto("/#/app/kandydaci/application-example");
  const note = page.getByLabel("Notatka rekrutacyjna (widoczna pracodawcy)");
  await page.getByRole("button", { name: "W przeglądzie", exact: true }).click();
  await note.fill("Dopytać o pomiar po wdrożeniu.");
  await page.getByRole("link", { name: "Zaproszenie na rozmowę", exact: true }).click();
  await page.getByRole("button", { name: "Anuluj", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Kandydaci", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Marek Nowak", exact: true }).click();
  await expect(note).toHaveValue("Dopytać o pomiar po wdrożeniu.");
  await page.getByRole("link", { name: "Zaproszenie na rozmowę", exact: true }).click();
  await page.getByRole("button", { name: "Edytuj szablon" }).click();
  await page.getByLabel("Treść zaproszenia").fill("Dzień dobry {email}");
  await page.getByRole("button", { name: "Zapisz szablon" }).click();
  await expect(page.getByRole("alert")).toContainText("{imie}");
  await page.getByLabel("Treść zaproszenia").fill("Dzień dobry, zapraszamy na rozmowę.");
  await page.getByRole("button", { name: "Zapisz szablon" }).click();
  await page.getByRole("button", { name: "Wyślij zaproszenie" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("link", { name: "Marek Nowak", exact: true }).click();
  await expect(page.getByRole("region", { name: "Historia procesu" })).toContainText(
    "Dopytać o pomiar po wdrożeniu.",
  );
});
