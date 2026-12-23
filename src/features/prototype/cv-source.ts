import people from "./data/people.json" with { type: "json" };

// Only attach versioned PDFs to their original snapshots. The stored profile
// text can be shorter than the PDF, so quotes use the transcribed section.
const files: Record<string, { filename: string; passage?: string }> = {
  "candidate-anna": { filename: "anna-kowalska-cv-v1.pdf" },
  "candidate-marek": {
    filename: "marek-nowak-cv-v1.pdf",
    passage: [
      "Product Owner",
      "Relatio Software, Kraków | 06.2021 - obecnie",
      "- Odpowiadam za backlog platformy B2B do obsługi klientów: zbieram wymagania, porządkuję priorytety i przygotowuję zakres kolejnych iteracji.",
      "- Prowadzę warsztaty z użytkownikami i zespołem obsługi. Opisuję procesy, historyjki użytkownika oraz kryteria akceptacji.",
      "- Wspólnie z zespołem wdrożeniowym uruchomiłem automatyzację obsługi zgłoszeń: reguły kierowania spraw i szablony odpowiedzi. Czas odpowiedzi skrócił się o 25%.",
      "- Uzgadniam zależności z interesariuszami, uczestniczę w odbiorach i zbieram uwagi po udostępnieniu zmian klientom.",
    ].join("\n"),
  },
};

export function submittedCvFile(candidateId: string, text: string) {
  if (!Object.hasOwn(files, candidateId)) return;
  const source = people.find((person) => person.id === candidateId);
  return source?.cv === text ? files[candidateId] : undefined;
}
