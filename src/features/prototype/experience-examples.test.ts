import { expect, it } from "vitest";
import { initialState, transition } from "./model";
import { submittedCvFile } from "./cv-source";
import { exampleFor } from "./experience-examples";
import { readState, serializeState } from "./storage";

it("keeps every prepared quote traceable to submitted material and original job requirements", () => {
  const state = initialState();
  expect(state.jobs).toHaveLength(6);
  for (const job of state.jobs) {
    const records = state.applications.filter((a) => a.jobId === job.id);
    expect(records, job.title).toHaveLength(4);
    expect(records.every((a) => a.stage === "submitted" && !a.screening)).toBe(true);
    expect(state.people.some((p) => p.role === "employer" && p.companyId === job.companyId)).toBe(
      true,
    );
    expect(records.some((a) => exampleFor(a)?.evidence.includes(null))).toBe(true);
  }
  expect(new Set(state.applications.map((a) => a.candidateId)).size).toBe(24);
  for (const a of state.applications) {
    const example = exampleFor(a)!;
    expect(example.criteria).toHaveLength(3);
    expect(example.requirements).toHaveLength(3);
    expect(example.question).toMatch(/\?$/);
    for (const requirement of example.requirements)
      expect(state.jobs.find((j) => j.id === a.jobId)?.description).toContain(requirement);
    for (const item of example.evidence) {
      if (!item) continue;
      const source =
        item.source === "cv"
          ? (submittedCvFile(a.candidateId, a.cv)?.passage ?? a.cv)
          : a[item.source];
      expect(source).toContain(item.quote);
    }
    expect(a.cv.includes(example.personalQuote) || a.answer.includes(example.personalQuote)).toBe(
      true,
    );
    expect(exampleFor({ ...a, answer: "Changed answer from another scenario." })).toBeUndefined();
    expect(exampleFor({ ...a, jobId: "another-job" })).toBeUndefined();
    if (example.projectSource !== "none")
      expect(a.portfolio ?? a.answer).toContain(example.resultQuote ?? example.result);
    expect(exampleFor({ ...a, cv: "Changed CV from another scenario." })).toBeUndefined();
  }
});

function legacyState(count: number) {
  const old = initialState();
  old.applications = old.applications.slice(0, count);
  old.people = old.people.filter(
    (p) =>
      p.id !== "employer-plain-sight" &&
      (!p.id.startsWith("application-") || old.applications.some((a) => a.candidateId === p.id)),
  );
  return old;
}

it.each([1, 4])("extends a %i-record scenario once without replacing its decisions", (count) => {
  const old = legacyState(count);
  old.activePersonId = "employer-brightlabs";
  const prior = transition(old, {
    type: "stage",
    stage: "reviewed",
    applicationId: "application-example",
    note: "Zachowaj notatkę",
  });
  const loaded = readState({
    getItem: () => serializeState(prior),
    setItem: () => {
      throw new Error("Unexpected write");
    },
  });
  expect(loaded.state.applications[0]).toEqual(prior.applications[0]);
  expect(loaded.state.applications).toHaveLength(24);
  expect(loaded.state.people.filter((p) => p.role === "employer")).toHaveLength(3);
  expect(readState({ getItem: () => serializeState(loaded.state), setItem() {} }).state).toEqual(
    loaded.state,
  );
  expect(loaded.state.activePersonId).toBe(prior.activePersonId);
});

it("preserves edited roles, reserved IDs, drafts and local jobs during expansion", () => {
  const state = legacyState(4);
  const job = state.jobs[1];
  job.description += " Updated requirements for the local scenario.";
  state.jobs.push({ ...job, id: "local-job", slug: "local-job" });
  state.people.push({ ...state.people[0], id: "application-roza" });
  state.drafts.push({
    candidateId: "candidate-anna",
    jobId: job.id,
    answer: "Local draft",
    notes: "",
    generated: "",
  });
  const loaded = readState({ getItem: () => serializeState(state), setItem() {} });
  expect(loaded.blocked).toBe(false);
  expect(loaded.state.drafts).toEqual(state.drafts);
  expect(loaded.state.jobs).toEqual(state.jobs);
  expect(loaded.state.applications).toHaveLength(19);
  expect(
    loaded.state.applications.some(
      (a) => a.jobId === job.id || a.jobId === "local-job" || a.candidateId === "application-roza",
    ),
  ).toBe(false);
});

it("keeps a valid full scenario when additional people would exceed the schema limit", () => {
  const state = legacyState(4);
  while (state.people.length < 100)
    state.people.push({ ...state.people[0], id: "user-" + state.people.length });
  const loaded = readState({ getItem: () => serializeState(state), setItem() {} });
  expect(loaded.blocked).toBe(false);
  expect(loaded.state).toEqual(state);
});

it("limits list decisions to the owning employer and open screening stages", () => {
  const state = initialState();
  const action = {
    type: "screen",
    applicationId: "application-example",
    decision: "invite",
  } as const;
  for (const activePersonId of ["candidate-marek", "employer-northstar"])
    expect(() => transition({ ...state, activePersonId }, action)).toThrow();
  const result = transition({ ...state, activePersonId: "employer-brightlabs" }, action);
  expect(result.applications[0].events.map((e) => e.stage)).toEqual([
    "submitted",
    "reviewed",
    "interview_invited",
  ]);
  expect(() => transition(result, action)).toThrow();
});

it("provides two CVs with projects and two without for each job, with traceable sources", () => {
  const state = initialState();
  for (const job of state.jobs) {
    const records = state.applications.filter((a) => a.jobId === job.id);
    expect(records.map((a) => exampleFor(a)?.projectSource).sort()).toEqual([
      "answer",
      "cv",
      "cv",
      "none",
    ]);
    for (const a of records) {
      const e = exampleFor(a)!;
      const person = state.people.find((p) => p.id === a.candidateId)!;
      expect(a.cv).toBe(person.cv);
      if (e.projectSource === "cv") {
        expect(a.cv).toContain(e.project);
        if (a.candidateId !== "candidate-marek") {
          expect(a.cv).toContain(e.personalQuote);
          expect(a.cv).toContain(e.result);
        }
      } else {
        expect(a.cv).toContain("Umiejętności");
        expect(a.cv).not.toMatch(/projekt ·|\d+%/i);
        if (e.projectSource === "none") {
          expect(a.portfolio).toBeUndefined();
          expect(e.result).toBeNull();
          expect(e.project).toBeNull();
          expect(a.cv).toContain(e.skills);
          expect(a.summary).toBe(e.personal);
        } else {
          expect(a.cv).not.toContain(e.project);
          expect(a.answer).toContain(e.personalQuote);
          expect(e.evidence[0]?.source).toBe("answer");
        }
      }
    }
  }
});

it("refreshes only untouched sample pairs and preserves the sources of prior decisions", () => {
  const state = initialState();
  const priorCv =
    "Iga Zielińska · Product Manager\n2023–2026 · Systemy finansowe B2B. Przeprowadziłam 12 wywiadów z księgowymi i zmierzyłam czas ręcznej kontroli faktur. Współpracowałam z inżynierami przy pilotażu.";
  const priorAnswer =
    "Odpowiadałam za pilotaż asystenta do faktur. Ustaliłam z księgowością próg błędów i porównałam dwa warianty na 400 dokumentach. Model przygotowali inżynierowie. Po miesiącu wróciłam do księgowych i na podstawie ich uwag zmieniłam kolejność alertów.";
  const id = "application-iga";
  const record = state.applications.find((a) => a.id === id)!;
  const person = state.people.find((p) => p.id === id)!;
  person.cv = record.cv = priorCv;
  person.headline = "Własny nagłówek";
  record.answer = priorAnswer;
  const reload = () => readState({ getItem: () => serializeState(state), setItem() {} }).state;
  const refreshed = reload();
  expect(refreshed.people.find((p) => p.id === id)?.headline).toBe(person.headline);
  expect(refreshed.applications.find((a) => a.id === id)).toEqual(
    initialState().applications.find((a) => a.id === id),
  );
  record.screening = { choice: "clarify", question: "Czy to wyniki po miesiącu?" };
  const decided = reload();
  expect(decided).toEqual(state);
  expect(exampleFor(decided.applications.find((a) => a.id === id)!)?.projectSource).toBe("legacy");
  delete record.screening;
  record.cv += " Własna treść.";
  expect(reload()).toEqual(state);
});
