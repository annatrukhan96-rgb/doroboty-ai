import { expect, it } from "vitest";
import { initialState, transition, invitationTemplateSchema } from "./model";
import { personalizeInvitation } from "./invitation-content";
import { parseState, serializeState } from "./storage";

const template = {
  subject: "Rozmowa — {stanowisko}",
  body: "Cześć {imie}! Zapraszamy do {firma}. {rekruter}",
};
it("persists only the owning company's template and renders placeholders", () => {
  const state = initialState();
  for (const activePersonId of ["candidate-marek", null])
    expect(() =>
      transition({ ...state, activePersonId }, { type: "invitation_template", template }),
    ).toThrow();
  const saved = transition(
    { ...state, activePersonId: "employer-brightlabs" },
    { type: "invitation_template", template },
  );
  const company = saved.companies.find(
    (c) => c.id === saved.people.find((p) => p.id === saved.activePersonId)!.companyId,
  )!;
  expect(company.invitationTemplate).toEqual(template);
  expect(
    saved.companies.filter((c) => c.id !== company.id).every((c) => !c.invitationTemplate),
  ).toBe(true);
  expect(parseState(serializeState(saved))).toEqual(saved);
  expect(
    personalizeInvitation(
      template,
      saved.applications.find((a) => a.id === "application-iga")!,
      company.name,
      { name: "Karolina" },
    ).body,
  ).toBe("Cześć Iga! Zapraszamy do BrightLabs. Karolina");
  for (const bad of [
    { ...template, subject: " " },
    { ...template, body: " " },
    { ...template, body: "Cześć {email}" },
  ])
    expect(invitationTemplateSchema.safeParse(bad).success).toBe(false);
});
it("stores an immutable simulated invitation, carries the note, and rejects duplicate or foreign invitations", () => {
  const state = { ...initialState(), activePersonId: "employer-brightlabs" };
  const action = {
    type: "invite",
    applicationId: "application-example",
    message: { subject: "Rozmowa", body: "Cześć Marek!" },
    note: "Sprawdzić wynik projektu",
  } as const;
  expect(() => transition({ ...state, activePersonId: "employer-northstar" }, action)).toThrow();
  const sent = transition(state, action, "2026-12-20T12:00:00.000Z");
  const record = sent.applications.find((a) => a.id === action.applicationId)!;
  expect(record.invitation).toEqual({
    ...action.message,
    recipientName: "Marek Nowak",
    at: "2026-12-20T12:00:00.000Z",
    delivery: "simulated",
  });
  expect(record.events.at(-1)?.note).toBe(action.note);
  expect(() => transition(sent, action)).toThrow();
  const updated = transition(sent, { type: "invitation_template", template });
  expect(updated.applications.find((a) => a.id === record.id)?.invitation).toEqual(
    record.invitation,
  );
});
