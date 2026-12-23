import { cvDetails } from "./data/cv-details";
import { roles } from "./data/role-examples";
import type { Application, State, Person } from "./model";
import marketplace from "./data/marketplace.json" with { type: "json" };
import people from "./data/people.json" with { type: "json" };

const marek = people.find((person) => person.id === "candidate-marek")!;

const productRequirements = [
  "Poprowadzisz discovery i zbierzesz dane o obecnym sposobie pracy: czasie obsługi, poprawkach i wyjątkach.",
  "Z zespołem wybierzesz rozwiązanie, przygotujesz eksperyment i ustalisz kryteria odbioru.",
  "Uzgodnisz priorytety i zależności, a po wdrożeniu wrócisz do użytkowników z pytaniami o wynik.",
];

type Evidence = {
  source: "answer" | "cv" | "portfolio";
  quote: string;
  contribution: string;
};
type Example = {
  location?: string;
  id: string;
  name: string;
  cv: string;
  answer: string;
  portfolio?: string;
  score: number;
  project: string;
  personal: string;
  personalQuote: string;
  gap: string;
  evidence: [Evidence | null, Evidence | null, Evidence | null];
  result: string;
  resultQuote?: string;
  question: string;
};

const productExamples: Example[] = [
  {
    id: "application-example",
    name: marek.name,
    cv: marek.cv,
    score: marek.exampleScore,
    answer:
      "Pracowałem nad automatyzacją obsługi zgłoszeń. Poprowadziłem badania z użytkownikami i wdrożenie, które skróciło czas odpowiedzi o 25%. Chętnie opowiem o decyzjach i ograniczeniach tego projektu.",
    project: "Automatyzacja obsługi zgłoszeń",
    personal: "Prowadził badania z użytkownikami i wdrożenie automatyzacji.",
    personalQuote: "Poprowadziłem badania z użytkownikami i wdrożenie",
    gap: "Nie podał, jak testował rozwiązanie ani jak mierzono czas odpowiedzi.",
    evidence: [
      {
        source: "cv",
        quote: "Prowadzę warsztaty z użytkownikami i zespołem obsługi.",
        contribution: "Prowadził warsztaty z użytkownikami platformy B2B.",
      },
      null,
      {
        source: "answer",
        quote:
          "Poprowadziłem badania z użytkownikami i wdrożenie, które skróciło czas odpowiedzi o 25%.",
        contribution: "Prowadził wdrożenie. Brakuje informacji o rozmowach po uruchomieniu.",
      },
    ],
    result: "Czas odpowiedzi krótszy o 25%",
    resultQuote: "wdrożenie, które skróciło czas odpowiedzi o 25%",
    question: "Jak ustaliłeś, po czym zespół pozna, że automatyzacja działa dobrze?",
  },
  {
    id: "application-iga",
    name: "Iga Zielińska",
    score: 83,
    project: "Asystent do weryfikacji faktur",
    personal:
      "Ustaliła próg błędów i porównała dwa warianty na 400 dokumentach. Model stworzyli inżynierowie.",
    personalQuote:
      "Ustaliłam z księgowością próg błędów i porównałam dwa warianty na 400 dokumentach. Model przygotowali inżynierowie.",
    gap: "Pomiar obejmował tylko faktury krajowe. Brakuje danych o liczbie błędów.",
    cv: "Iga Zielińska · Product Manager\n2023–2026 · Systemy finansowe B2B. Przeprowadziłam 12 wywiadów z księgowymi i zmierzyłam czas ręcznej kontroli faktur. Współpracowałam z inżynierami przy pilotażu.",
    answer:
      "Odpowiadałam za pilotaż asystenta do faktur. Ustaliłam z księgowością próg błędów i porównałam dwa warianty na 400 dokumentach. Model przygotowali inżynierowie. Po miesiącu wróciłam do księgowych i na podstawie ich uwag zmieniłam kolejność alertów.",
    portfolio:
      "Raport z pilotażu · 4 tygodnie. Mediana czasu kontroli faktury spadła z 8 do 5 minut. Zestawienie obejmowało tylko faktury krajowe.",
    evidence: [
      {
        source: "cv",
        quote:
          "Przeprowadziłam 12 wywiadów z księgowymi i zmierzyłam czas ręcznej kontroli faktur.",
        contribution: "Przeprowadziła 12 wywiadów i zmierzyła czas kontroli faktur.",
      },
      {
        source: "answer",
        quote: "Ustaliłam z księgowością próg błędów i porównałam dwa warianty na 400 dokumentach.",
        contribution: "Uzgodniła próg błędów i porównała dwa warianty.",
      },
      {
        source: "answer",
        quote:
          "Po miesiącu wróciłam do księgowych i na podstawie ich uwag zmieniłam kolejność alertów.",
        contribution: "Zmieniła kolejność alertów po rozmowach z księgowymi.",
      },
    ],
    result: "Mediana czasu kontroli faktury spadła z 8 do 5 minut.",
    question: "Jaki odsetek błędów odnotowaliście w pilotażu względem ustalonego progu?",
  },
  {
    id: "application-jan",
    name: "Jan Domański",
    score: 82,
    project: "Wyszukiwarka procedur dla konsultantów",
    personal: "Przygotował demo i scenariusze testowe. Kryteria odbioru ustalił lider techniczny.",
    personalQuote:
      "Przygotowałem demo i scenariusze testowe. Kryteria odbioru ustalał lider techniczny.",
    gap: "Pokaz oparto na fikcyjnych zapytaniach. Brakuje danych o późniejszym użyciu.",
    cv: "Jan Domański · Product Owner\n2022–2026 · Narzędzia dla obsługi klienta. Prowadziłem backlog wyszukiwarki procedur. Badania prowadziła projektantka UX.",
    answer:
      "Zespół budował wyszukiwarkę z AI. Na podstawie raportu projektantki wybrałem trzy najczęstsze problemy konsultantów. Przygotowałem demo i scenariusze testowe. Kryteria odbioru ustalał lider techniczny.",
    portfolio:
      "Pokaz dla 20 konsultantów. W demonstracji użyliśmy fikcyjnych zapytań. Nie mierzyliśmy czasu pracy po pokazie.",
    evidence: [
      {
        source: "answer",
        quote: "Na podstawie raportu projektantki wybrałem trzy najczęstsze problemy konsultantów.",
        contribution: "Wybrał problemy na podstawie badań projektantki.",
      },
      {
        source: "answer",
        quote:
          "Przygotowałem demo i scenariusze testowe. Kryteria odbioru ustalał lider techniczny.",
        contribution: "Przygotował demo i scenariusze testowe. Kryteria określił lider techniczny.",
      },
      null,
    ],
    result: "Pokaz dla 20 konsultantów.",
    question: "Czy po pokazie konsultanci korzystali z wyszukiwarki w codziennej pracy?",
  },
  {
    id: "application-ewa",
    name: "Ewa Wójcik",
    score: 76,
    project: "Klasyfikacja wiadomości od klientów",
    personal: "Ustaliła reguły ręcznej kontroli. Klasyfikator testowała razem z zespołem.",
    personalQuote:
      "Wspólnie z zespołem przetestowaliśmy klasyfikator, a ja ustaliłam reguły ręcznej kontroli.",
    gap: "Zmieniła się też liczba wiadomości. Nie wiadomo, czy spadł odsetek błędów.",
    cv: "Ewa Wójcik · Product Manager\n2021–2026 · Produkty dla działów operacyjnych. Analizowałam błędne przekierowania i wyjątki w 600 wiadomościach. Prowadziłam wdrożenia w dwóch zespołach.",
    answer:
      "Odpowiadałam za usprawnienie obsługi wiadomości. Wspólnie z zespołem przetestowaliśmy klasyfikator, a ja ustaliłam reguły ręcznej kontroli. Po starcie zebrałam uwagi konsultantów i wyłączyłam automatyczne przekierowania reklamacji.",
    portfolio:
      "Podsumowanie wdrożenia · Dwa zespoły obsługi. Liczba błędnych przekierowań spadła o 18%. W tym samym czasie zmieniła się liczba wiadomości.",
    evidence: [
      {
        source: "cv",
        quote: "Analizowałam błędne przekierowania i wyjątki w 600 wiadomościach.",
        contribution: "Przeanalizowała błędy w 600 wiadomościach.",
      },
      {
        source: "answer",
        quote:
          "Wspólnie z zespołem przetestowaliśmy klasyfikator, a ja ustaliłam reguły ręcznej kontroli.",
        contribution: "Testowała z zespołem i określiła reguły ręcznej kontroli.",
      },
      {
        source: "answer",
        quote:
          "Po starcie zebrałam uwagi konsultantów i wyłączyłam automatyczne przekierowania reklamacji.",
        contribution: "Po zebraniu uwag wyłączyła automatyzację dla reklamacji.",
      },
    ],
    result: "Liczba błędnych przekierowań spadła o 18%.",
    question: "Jak zmienił się udział błędnych przekierowań wśród wszystkich wiadomości?",
  },
];

const groups = [
  {
    slug: "ai-product-manager",
    criteria: ["Badanie potrzeb", "Testowanie rozwiązania", "Ocena po wdrożeniu"],
    requirements: productRequirements,
    examples: productExamples,
  },
  ...roles.map(({ profiles, ...role }) => ({
    ...role,
    // Compose the snapshot and its evidence from the same words so excerpts cannot drift.
    examples: profiles.map((profile): Example => {
      const { cv, work, followUp, scope, ...details } = profile;
      return {
        ...details,
        cv: `${profile.name} · ${cvDetails[profile.id].role}\n${cv[0]}`,
        answer: [profile.project + ".", work[0], followUp?.[0]].filter(Boolean).join(" "),
        portfolio: `${profile.result} ${scope}`,
        personal: work[1],
        personalQuote: work[0],
        evidence: [
          { source: "cv", quote: cv[0], contribution: cv[1] },
          { source: "answer", quote: work[0], contribution: work[1] },
          followUp ? { source: "answer", quote: followUp[0], contribution: followUp[1] } : null,
        ],
      };
    }),
  })),
];

const original = groups.flatMap(({ slug, criteria, requirements, examples }) => {
  const job = marketplace.jobs.find((item) => item.slug === slug)!;
  return examples.map((example, index) => ({
    ...example,
    job,
    criteria,
    requirements,
    candidateId: example.id === "application-example" ? marek.id : example.id,
    at: `2026-11-02T${String(9 + index).padStart(2, "0")}:00:00.000Z`,
  }));
});

type Original = (typeof original)[number];

function prepareCv(e: Original) {
  // Marek's existing, versioned PDF already contains the automation project.
  if (e.candidateId === marek.id) return { ...e, projectSource: "cv" as const };
  const details = cvDetails[e.id];
  const { role, responsibilities, previous, skills } = details;
  const background = [
    e.name + " · " + (e.location ?? "Warszawa"),
    role + "\n" + responsibilities,
    previous,
    "Umiejętności\n" + skills,
  ];
  const first = e.evidence[0]!;
  if (details.source === "cv") {
    const project = ["Projekt · " + e.project, first.quote, e.personalQuote, e.portfolio].join(
      "\n",
    );
    return { ...e, projectSource: details.source, cv: [...background, project].join("\n\n") };
  }

  const cv = background.join("\n\n");
  if (details.source === "answer") {
    // Keep the original account of the project in the answer, including its first excerpt.
    const evidence = e.evidence.map((item) =>
      item?.source === "cv" ? { ...item, source: "answer" as const } : item,
    );
    const title = e.project + ". ";
    const answer = e.answer.startsWith(title)
      ? title + first.quote + " " + e.answer.slice(title.length)
      : first.quote + " " + e.answer;
    return { ...e, projectSource: details.source, cv, answer, evidence };
  }

  const answer = details.answer;
  const evidence: Example["evidence"] = [
    { source: "cv", quote: responsibilities, contribution: details.evidence[0] },
    { source: "answer", quote: answer, contribution: details.evidence[1] },
    null,
  ];
  return {
    ...e,
    projectSource: details.source,
    cv,
    answer,
    evidence,
    skills,
    project: null,
    portfolio: undefined,
    result: null,
    personal: responsibilities,
    personalQuote: responsibilities,
    gap: "Brakuje opisu konkretnej sytuacji, własnych decyzji i ich efektu.",
    question: details.question,
  };
}

const prepared = original.map(prepareCv);
type Prepared = (typeof prepared)[number];

export const exampleCandidates: Person[] = prepared
  .filter((e) => e.candidateId !== marek.id)
  .map((e) => ({
    id: e.candidateId,
    name: e.name,
    role: "candidate",
    headline: cvDetails[e.id].role,
    bio: "",
    location: e.location ?? "Warszawa",
    cv: e.cv,
    exampleScore: e.score,
    exampleSummary: e.result ?? e.personal,
  }));

export const exampleApplications: Application[] = prepared.map((e) => ({
  id: e.id,
  candidateId: e.candidateId,
  candidateName: e.name,
  jobId: e.job.id,
  jobTitle: e.job.title,
  companyId: e.job.companyId,
  answer: e.answer,
  cv: e.cv,
  portfolio: e.portfolio,
  sourceNotes: "",
  generatedAnswer: "",
  summary: e.candidateId === marek.id ? marek.exampleSummary : (e.result ?? e.personal),
  score: e.score,
  stage: "submitted",
  events: [{ stage: "submitted", at: e.at, note: "" }],
}));

function matches(a: Application, e: Original | Prepared) {
  return (
    a.id === e.id &&
    a.jobId === e.job.id &&
    a.jobTitle === e.job.title &&
    a.candidateId === e.candidateId &&
    a.companyId === e.job.companyId &&
    a.candidateName === e.name &&
    a.answer === e.answer &&
    a.cv === e.cv &&
    a.portfolio === e.portfolio
  );
}

export function exampleFor(a: Application) {
  const current = prepared.find((e) => matches(a, e));
  if (current) return current;
  // A recruiter may already have acted on an older snapshot. Keep its original sources.
  const prior = original.find((e) => matches(a, e));
  return prior && { ...prior, projectSource: "legacy" as const };
}

// Only refresh untouched, bundled demo pairs. Real submissions and reviewed records are immutable.
export function addExamples(state: State) {
  if (!state.applications.some((a) => a.id === "application-example" && exampleFor(a)))
    return state;

  const compatible = marketplace.jobs.filter((job) =>
    state.jobs.some(
      (j) =>
        j.id === job.id &&
        j.companyId === job.companyId &&
        j.slug === job.slug &&
        j.title === job.title &&
        j.description === job.description &&
        j.publicationStatus === "published",
    ),
  );
  const refresh = new Set<string>();
  for (const a of state.applications) {
    if (
      a.stage !== "submitted" ||
      a.screening ||
      a.invitation ||
      a.sourceNotes ||
      a.generatedAnswer ||
      a.events.length !== 1 ||
      a.events[0].note ||
      !compatible.some((job) => job.id === a.jobId)
    )
      continue;
    const old = original.find((e) => matches(a, e));
    if (
      !old ||
      old.candidateId === marek.id ||
      a.events[0].at !== old.at ||
      a.summary !== old.result ||
      a.score !== old.score
    )
      continue;
    const person = state.people.find((p) => p.id === old.candidateId);
    if (person?.cv === old.cv && person.exampleSummary === old.result) refresh.add(a.id);
  }
  const applications = exampleApplications.filter(
    (a) =>
      a.candidateId !== marek.id &&
      compatible.some((job) => job.id === a.jobId) &&
      !state.people.some((p) => p.id === a.candidateId) &&
      !state.applications.some((old) => old.id === a.id),
  );
  const additions = exampleCandidates.filter((p) =>
    applications.some((a) => a.candidateId === p.id),
  );
  const owner = people.find((p) => p.id === "employer-plain-sight")!;
  if (
    compatible.some((job) => job.companyId === owner.companyId) &&
    !state.people.some(
      (p) => p.id === owner.id || (p.role === "employer" && p.companyId === owner.companyId),
    )
  ) {
    additions.unshift({ ...owner, role: "employer" });
  }
  if (!additions.length && !refresh.size) return state;
  return {
    ...state,
    people: [
      ...state.people.map((person) => {
        if (!refresh.has(person.id)) return person;
        const updated = exampleCandidates.find((p) => p.id === person.id)!;
        const prior = original.find((e) => e.id === person.id)!;
        return {
          ...person,
          cv: updated.cv,
          exampleSummary: updated.exampleSummary,
          headline: person.headline === prior.project ? updated.headline : person.headline,
        };
      }),
      ...additions,
    ],
    applications: [
      ...state.applications.map((a) =>
        refresh.has(a.id) ? exampleApplications.find((e) => e.id === a.id)! : a,
      ),
      ...applications,
    ],
  };
}
