import type { Application, Person } from "./model";

const legacyInvitationTemplate = {
  subject: "Zaproszenie na rozmowę — {stanowisko}",
  body: "Cześć {imie},\n\ndziękujemy za zgłoszenie na stanowisko {stanowisko} w {firma}. Zapraszamy Cię na rozmowę rekrutacyjną. Odpowiedz na tę wiadomość i podaj dogodne terminy spotkania.\n\nPozdrawiam,\n{rekruter}",
};

export const defaultInvitationTemplate = {
  subject: "Zaproszenie na rozmowę — {stanowisko}",
  body: "Dzień dobry,\n\ndziękujemy za zgłoszenie na stanowisko {stanowisko}. Zapraszamy na rozmowę rekrutacyjną. Będziemy wdzięczni za wskazanie dogodnych terminów spotkania.\n\nZ poważaniem,\n{rekruter}\n{firma}",
};
export function getInvitationTemplate(template?: typeof defaultInvitationTemplate) {
  return !template ||
    (template.subject === legacyInvitationTemplate.subject &&
      template.body === legacyInvitationTemplate.body)
    ? defaultInvitationTemplate
    : template;
}

export function personalizeInvitation(
  template: typeof defaultInvitationTemplate,
  record: Pick<Application, "candidateName" | "jobTitle">,
  company: string,
  recruiter: Pick<Person, "name">,
) {
  const values: Record<string, string> = {
    imie: record.candidateName.trim().split(/\s+/)[0],
    stanowisko: record.jobTitle,
    firma: company,
    rekruter: recruiter.name,
  };
  const render = (text: string) =>
    text.replace(/\{(imie|stanowisko|firma|rekruter)\}/g, (_, key: string) => values[key]);
  return { subject: render(template.subject), body: render(template.body) };
}
