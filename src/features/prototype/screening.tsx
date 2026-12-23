import { Tabs } from "@base-ui/react/tabs";
import { useState, useRef, useEffect } from "react";
import {
  Link,
  useLocation,
  useSearchParams,
  useNavigationType,
  type LinkProps,
} from "react-router";
import {
  ArrowUpRight,
  ArrowDown,
  FileText,
  MessageCircleQuestion,
  Clock3,
  Search,
  Quote,
  BriefcaseBusiness,
  AlignLeft,
  ChevronDown,
  Undo2,
  CircleHelp,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import { PageTitle, Empty } from "./shell";
import { currentPerson, stageLabels, type Application } from "./model";
import { usePrototype } from "./store";
import { InviteLink, InvitationModals } from "./invitations";
import { MatchScore } from "./match-score";
import { contractLabels, remoteLabels, formatSalary } from "@/features/jobs/presentation";
import { submittedCvFile } from "./cv-source";
import { exampleFor } from "./experience-examples";

const sources = { cv: "z CV", answer: "z odpowiedzi", portfolio: "z portfolio" };

export type ScreeningPosition = {
  key: string;
  id: string;
  target: string;
  expanded: boolean;
};

type RecordLink = (target: string, cv?: { start: number; length: number }) => LinkProps;

function Source({
  record,
  source,
  quote,
  requirement,
  context,
  target,
  recordLink,
}: {
  record: Application;
  source: keyof typeof sources;
  quote: string;
  requirement?: string;
  context: string;
  target: string;
  recordLink: RecordLink;
}) {
  const title = useRef<HTMLHeadingElement>(null);
  const [answerOpen, setAnswerOpen] = useState(false);
  const pdf = source === "cv" && submittedCvFile(record.candidateId, record.cv)?.passage;
  const full = pdf || record[source] || "";
  const start = full.indexOf(quote);
  if (!quote || start < 0) return null;
  const origin = pdf ? "z CV (PDF)" : sources[source];
  const label = "Cytat " + origin;
  const isAnswer = source === "answer";
  const hasExcerpt = isAnswer || !!requirement;
  return (
    <Dialog>
      {isAnswer && (
        <Button
          size="xs"
          variant="ghost"
          className="source-link answer-toggle"
          aria-expanded={answerOpen}
          aria-controls={target + "-excerpt"}
          onClick={() => setAnswerOpen(!answerOpen)}
        >
          <ChevronDown aria-hidden="true" />
          {answerOpen ? "Ukryj cytat z odpowiedzi" : "Pokaż cytat z odpowiedzi"}
          <span className="sr-only">
            {" "}
            · {context} · {record.candidateName}
          </span>
        </Button>
      )}
      <div id={target + "-excerpt"} hidden={isAnswer && !answerOpen}>
        {hasExcerpt && (
          <>
            {!isAnswer && (
              <span className="source-label">
                <Quote aria-hidden="true" />
                {label}
              </span>
            )}
            <blockquote className="screen-quote">„{quote}”</blockquote>
          </>
        )}
        <DialogTrigger
          id={target}
          render={<Button size="xs" variant="ghost" className="source-link" />}
        >
          {!hasExcerpt && <Quote aria-hidden="true" />}
          {hasExcerpt ? "Zobacz w kontekście" : "Pokaż cytat " + origin}
          <span className="sr-only">
            {" "}
            {hasExcerpt && "· " + label + " "}· {context} · {record.candidateName}
          </span>
        </DialogTrigger>
      </div>
      <DialogContent className="screen-dialog source-dialog" initialFocus={title}>
        <DialogTitle ref={title} tabIndex={-1}>
          {record.candidateName}
        </DialogTitle>
        <DialogDescription>{context}</DialogDescription>
        {requirement && (
          <div>
            <strong className="source-label">
              <BriefcaseBusiness aria-hidden="true" />
              Wymaganie z oferty
            </strong>
            <p>{requirement}</p>
          </div>
        )}
        <div>
          <strong className="source-label">
            <Quote aria-hidden="true" />
            {label}
          </strong>
          <blockquote className="screen-quote">
            „<mark>{quote}</mark>”
          </blockquote>
        </div>
        <div className="screen-actions">
          <DialogClose render={<Button variant="outline" size="sm" />}>Wróć do karty</DialogClose>
          {source === "cv" && (
            <Link
              {...recordLink(target, { start, length: quote.length })}
              className={buttonVariants({ size: "sm" })}
            >
              Otwórz pełne CV
            </Link>
          )}
        </div>
        <details className="source-context" open={hasExcerpt}>
          <summary>{pdf ? "Fragment PDF · Doświadczenie" : "Pełny kontekst"}</summary>
          <p className="source-text">
            {full.slice(0, start)}
            <strong>{quote}</strong>
            {full.slice(start + quote.length)}
          </p>
        </details>
      </DialogContent>
    </Dialog>
  );
}

const decisionLabels = {
  pending: "Do oceny",
  hold: "Odłożono",
  clarify: "Do wyjaśnienia",
  ...stageLabels,
};

const scoreBands = {
  high: { label: "80–100%", min: 80, max: 100 },
  medium: { label: "60–79%", min: 60, max: 79 },
  low: { label: "40–59%", min: 40, max: 59 },
  lowest: { label: "0–39%", min: 0, max: 39 },
};
const sortOptions = {
  newest: "Najnowsze zgłoszenia",
  oldest: "Najstarsze zgłoszenia",
  scoreDesc: "Match Score malejąco",
  scoreAsc: "Match Score rosnąco",
};
const statusTabs = {
  all: "Wszystkie",
  pending: "Do oceny",
  clarify: "Do wyjaśnienia",
  hold: "Odłożone",
  interview_invited: "Zaproszeni",
  first_conversation_held: "Po rozmowie",
  continued: "Kolejny etap",
  hired: "Zatrudnieni",
  rejected: "Zakończone",
  withdrawn: "Wycofane",
};

function statusOf(record: Application) {
  if (record.stage === "submitted" || record.stage === "reviewed")
    return record.screening?.choice ?? "pending";
  return record.stage;
}

type OnChange = (record: Application, next: keyof typeof decisionLabels) => void;

function Decisions({
  record,
  question,
  onChange,
}: {
  record: Application;
  question: string;
  onChange: OnChange;
}) {
  const { run } = usePrototype();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const holdButton = useRef<HTMLButtonElement>(null);
  const message = useRef<HTMLParagraphElement>(null);
  const active = record.stage === "submitted" || record.stage === "reviewed";
  const saved = active ? record.screening : undefined;
  function save(decision: Application["screening"]) {
    if (!run({ type: "screen", applicationId: record.id, decision })) return;
    onChange(record, decision?.choice ?? "pending");
    setOpen(false);
  }
  return (
    <div className="screen-decisions">
      <p
        role="status"
        tabIndex={-1}
        ref={message}
        className={saved?.choice === "clarify" ? "screen-question" : active ? "sr-only" : undefined}
      >
        {!active ? (
          <span>
            {record.stage === "interview_invited"
              ? "Zaproszenie zapisane w historii procesu."
              : "Szczegóły znajdziesz w historii procesu."}
          </span>
        ) : saved?.choice === "clarify" ? (
          <>
            <strong>Zapisane pytanie</strong> · {saved.question}
          </>
        ) : saved?.choice === "hold" ? (
          "Odłożono zgłoszenie. Możesz wrócić do oceny."
        ) : (
          "Do oceny"
        )}
      </p>
      {active && (
        <div className="screen-actions">
          {saved?.choice === "clarify" ? (
            <Dialog>
              <DialogTrigger render={<Button size="sm" variant="outline" />}>
                <Undo2 aria-hidden="true" /> Cofnij decyzję
              </DialogTrigger>
              <DialogContent className="screen-dialog">
                <DialogTitle>Usunąć zapisane pytanie?</DialogTitle>
                <DialogDescription>
                  Po usunięciu pytania zgłoszenie wróci do oceny. Tej zmiany nie można cofnąć.
                </DialogDescription>
                <p className="screen-question">{saved.question}</p>
                <div className="screen-actions">
                  <DialogClose render={<Button variant="outline" size="sm" />}>Anuluj</DialogClose>
                  <Button
                    size="sm"
                    onClick={() => {
                      save(undefined);
                      requestAnimationFrame(() => holdButton.current?.focus());
                    }}
                  >
                    Usuń pytanie
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          ) : (
            <Button
              size="sm"
              ref={holdButton}
              variant="outline"
              onClick={() => save(saved ? undefined : { choice: "hold" })}
            >
              {saved ? <Undo2 aria-hidden="true" /> : <Clock3 aria-hidden="true" />}
              {saved ? "Cofnij decyzję" : "Odłóż"}
            </Button>
          )}
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger
              render={<Button size="sm" variant="outline" />}
              onClick={() => {
                setDraft(saved?.choice === "clarify" ? saved.question : question);
              }}
            >
              <MessageCircleQuestion aria-hidden="true" />
              {saved?.choice === "clarify" ? "Edytuj pytanie" : "Potrzebuję wyjaśnienia"}
            </DialogTrigger>
            <DialogContent className="screen-dialog">
              <DialogTitle>Co chcesz wyjaśnić?</DialogTitle>
              <DialogDescription>
                {record.candidateName} · {record.jobTitle}
              </DialogDescription>
              <label className="field">
                <span>Pytanie do kandydata</span>
                <Textarea
                  aria-invalid={!draft.trim()}
                  value={draft}
                  rows={4}
                  maxLength={12000}
                  onChange={(event) => setDraft(event.target.value)}
                />
              </label>
              {!draft.trim() && <p role="alert">Wpisz pytanie, aby je zapisać.</p>}
              <p>
                Pytanie zostanie zapisane na karcie do późniejszego kontaktu. Prototyp nie wysyła
                wiadomości.
              </p>
              <div className="screen-actions">
                <DialogClose render={<Button size="sm" variant="outline" />}>Anuluj</DialogClose>
                <Button
                  size="sm"
                  disabled={!draft.trim()}
                  onClick={() => save({ choice: "clarify", question: draft.trim() })}
                >
                  Zapisz pytanie
                </Button>
              </div>
            </DialogContent>
          </Dialog>
          <InviteLink record={record} />
        </div>
      )}
    </div>
  );
}

function ScreeningCard({
  record,
  onChange,
  restore,
  remember,
}: {
  record: Application;
  onChange: OnChange;
  restore?: ScreeningPosition;
  remember: (position: ScreeningPosition) => void;
}) {
  const { search, state, key } = useLocation();
  const returnTo = {
    screeningSearch: search,
    screenQuery: state?.screenQuery,
    recruitingNote:
      state?.recruitingDraft?.id === record.id ? state.recruitingDraft.note : undefined,
  };
  const [expanded, setExpanded] = useState(restore?.expanded ?? false);
  const status = statusOf(record);
  const example = exampleFor(record);
  const url = "/app/kandydaci/" + record.id;
  const nameId = "name-" + record.id;
  const recordLink: RecordLink = (target, cv) => {
    const position = { key, id: record.id, target, expanded };
    return {
      to: url,
      state: { ...returnTo, screenReturn: position, cvExcerpt: cv },
      onClick: (event) => {
        if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey)
          remember(position);
      },
    };
  };
  return (
    <article className="prototype-panel screen-card" aria-labelledby={nameId}>
      <div className="screen-heading">
        <span className="screen-monogram" aria-hidden="true">
          {record.candidateName
            .split(/\s+/)
            .slice(0, 2)
            .map((p) => p[0])
            .join("")}
        </span>
        <div>
          <h3 id={nameId} tabIndex={-1}>
            <Link id={"profile-" + record.id} {...recordLink("profile-" + record.id)}>
              {record.candidateName}
            </Link>
          </h3>
          <p>{record.jobTitle}</p>
          <span className="screen-stage" data-state={status}>
            <span className="screen-stage-dot" aria-hidden="true" />
            {decisionLabels[status]}
          </span>
        </div>
        <div className="screen-meta">
          <MatchScore score={record.score} />
          <Link id={"materials-" + record.id} {...recordLink("materials-" + record.id)}>
            <FileText aria-hidden="true" size={15} />
            Zgłoszenie i CV
          </Link>
        </div>
      </div>
      {example ? (
        <>
          <div className="screen-project">
            <strong className="source-label">
              <AlignLeft aria-hidden="true" />
              Podsumowanie zgłoszenia
            </strong>
            {example.projectSource === "none" ? (
              <strong>Brak przykładu projektu w zgłoszeniu</strong>
            ) : (
              <>
                <span>
                  {example.projectSource === "cv"
                    ? "Projekt w CV"
                    : example.projectSource === "answer"
                      ? "Projekt w odpowiedzi · brak przykładu w CV"
                      : "Projekt"}
                </span>
                <strong>{example.project}</strong>
              </>
            )}
          </div>
          <dl className="screen-summary">
            <div>
              <dt>{example.project ? "Własny wkład" : "Zakres obowiązków"}</dt>
              <dd>
                {example.personal}{" "}
                <Source
                  record={record}
                  target={"personal-" + record.id}
                  recordLink={recordLink}
                  source={example.cv.includes(example.personalQuote) ? "cv" : "answer"}
                  quote={example.personalQuote}
                  context={example.project ? "Własny wkład" : "Zakres obowiązków"}
                />
              </dd>
            </div>
            <div>
              {example.projectSource !== "none" ? (
                <>
                  <dt>Wynik projektu</dt>
                  <dd>
                    {example.result}{" "}
                    <Source
                      record={record}
                      target={"result-" + record.id}
                      recordLink={recordLink}
                      source={example.portfolio ? "portfolio" : "answer"}
                      quote={example.resultQuote ?? example.result}
                      context="Wynik projektu"
                    />
                  </dd>
                </>
              ) : (
                <>
                  <dt>Umiejętności</dt>
                  <dd>
                    {example.skills}{" "}
                    <Source
                      record={record}
                      target={"skills-" + record.id}
                      recordLink={recordLink}
                      source="cv"
                      quote={example.skills}
                      context="Umiejętności"
                    />
                  </dd>
                </>
              )}
            </div>
          </dl>
          <p className="screen-gap">
            <CircleHelp size={17} aria-hidden="true" />
            <span>
              <strong>Braki i ograniczenia</strong> · {example.gap}
            </span>
          </p>
          <div className="screen-review">
            <Button
              size="sm"
              variant="ghost"
              className="screen-expand"
              aria-expanded={expanded}
              aria-controls={"criteria-" + record.id}
              onClick={() => setExpanded(!expanded)}
            >
              <ChevronDown aria-hidden="true" /> Wymagania i cytaty
              <span className="sr-only"> · {record.candidateName}</span>
            </Button>
            <dl className="screen-evidence" id={"criteria-" + record.id} hidden={!expanded}>
              {example.evidence.map((item, index) => (
                <div key={example.criteria[index]}>
                  <dt>{example.criteria[index]}</dt>
                  <dd className="screen-requirement">
                    <span className="source-label">
                      <BriefcaseBusiness aria-hidden="true" />
                      Wymaganie z oferty
                    </span>
                    {example.requirements[index]}
                  </dd>
                  <dd>
                    {item ? (
                      <div className="evidence-summary">
                        <AlignLeft size={16} aria-hidden="true" />
                        <span>
                          <span className="sr-only">Podsumowanie. </span>
                          {item.contribution}
                        </span>
                      </div>
                    ) : (
                      <span className="screen-missing">Brak informacji w zgłoszeniu</span>
                    )}
                  </dd>
                  {item && (
                    <dd>
                      <Source
                        record={record}
                        {...item}
                        target={"evidence-" + index + "-" + record.id}
                        recordLink={recordLink}
                        context={example.criteria[index]}
                        requirement={example.requirements[index]}
                      />
                    </dd>
                  )}
                </div>
              ))}
            </dl>
            <Decisions record={record} question={example.question} onChange={onChange} />
          </div>
        </>
      ) : (
        <div className="mt-4">
          <strong className="source-label">
            {record.summary ? "Podsumowanie zgłoszenia" : "Odpowiedź kandydata"}
          </strong>
          <p>{record.summary || record.answer}</p>
        </div>
      )}
    </article>
  );
}

export function ScreeningList({
  previous,
  remember,
}: {
  previous?: ScreeningPosition;
  remember: (position: ScreeningPosition) => void;
}) {
  const { state } = usePrototype();
  const companyId = currentPerson(state)!.companyId;
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const navigation = useNavigationType();
  // Only restore on entry, never when the recruiter updates a filter or opens another dialog.
  const [restore] = useState<ScreeningPosition | undefined>(() => {
    if (location.state?.invitingId || location.state?.templateOpen) return;
    if (navigation === "POP" && previous?.key === location.key) return previous;
    return location.state?.screenReturn;
  });
  const query: string = location.state?.screenQuery ?? "";
  const results = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!restore) return;
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(restore.target);
      const element = target?.closest(".screen-card") ? target : results.current;
      element?.focus({ preventScroll: true });
      element?.scrollIntoView({ block: "center", behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [restore]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [feedback, setFeedback] = useState("");
  const selected = params.get("status") ?? "";
  const status =
    selected === "submitted" || selected === "reviewed"
      ? "pending"
      : selected !== "all" && Object.hasOwn(statusTabs, selected)
        ? (selected as Exclude<keyof typeof statusTabs, "all">)
        : "";
  useEffect(() => {
    const list = document.querySelector<HTMLElement>(".screen-status-tabs");
    const selectedTab = list?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!list || !selectedTab || list.scrollWidth <= list.clientWidth) return;
    const frame = list.getBoundingClientRect(),
      tab = selectedTab.getBoundingClientRect();
    if (tab.right > frame.right) list.scrollLeft += tab.right - frame.right + 4;
    else if (tab.left < frame.left) list.scrollLeft -= frame.left - tab.left + 4;
  }, [status]);
  const scoreKey = params.get("score") ?? "";
  const band = Object.hasOwn(scoreBands, scoreKey)
    ? scoreBands[scoreKey as keyof typeof scoreBands]
    : undefined;
  const sortKey = params.get("sort") ?? "";
  const sort = Object.hasOwn(sortOptions, sortKey)
    ? (sortKey as keyof typeof sortOptions)
    : "newest";
  const jobs = state.jobs.filter((job) => job.companyId === companyId);
  const current = jobs.find((job) => job.id === params.get("oferta"));
  const matches = state.applications.filter(
    (a) =>
      a.companyId === companyId &&
      (!current || a.jobId === current.id) &&
      `${a.candidateName} ${a.jobTitle}`
        .toLocaleLowerCase("pl")
        .includes(query.trim().toLocaleLowerCase("pl")),
  );
  const records = matches
    .filter(
      (a) =>
        (!status || statusOf(a) === status) &&
        (!band || (a.score >= band.min && a.score <= band.max)),
    )
    .sort((a, b) => {
      const date = (record: Application) => Date.parse(record.events[0].at);
      const order =
        sort === "scoreDesc"
          ? b.score - a.score
          : sort === "scoreAsc"
            ? a.score - b.score
            : sort === "oldest"
              ? date(a) - date(b)
              : date(b) - date(a);
      return order || a.id.localeCompare(b.id);
    });
  function filter(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setFeedback("");
    setParams(next, { state: { screenQuery: query } });
  }
  const changed: OnChange = (record, next) => {
    if (status && status !== next) {
      setFeedback(
        record.candidateName +
          " · " +
          decisionLabels[next] +
          ". Zgłoszenie jest poza wybranym filtrem.",
      );
      requestAnimationFrame(() => results.current?.focus());
    }
  };
  return (
    <section className="screen-list">
      <PageTitle
        action={
          <div className="screen-shortcuts">
            <Button
              size="sm"
              variant="ghost"
              className="screen-skip"
              onClick={() => {
                const first = records[0] && document.getElementById("name-" + records[0].id);
                const target = first ?? results.current;
                target?.focus({ preventScroll: true });
                target?.scrollIntoView({ block: "start" });
              }}
            >
              <ArrowDown aria-hidden="true" /> Do zgłoszeń
            </Button>
            <Link
              className="back-link"
              to={{ pathname: "/app/kandydaci", search: location.search }}
              state={{
                ...location.state,
                screenQuery: query,
                templateOpen: true,
                invitationFeedback: undefined,
              }}
            >
              Szablon zaproszenia
            </Link>
          </div>
        }
      >
        Kandydaci
      </PageTitle>
      <div className="screen-tools">
        <Button
          className="screen-filter-toggle"
          variant="outline"
          aria-expanded={filtersOpen}
          aria-controls="screen-filters"
          onClick={() => setFiltersOpen(!filtersOpen)}
        >
          <span>
            Filtry · {current?.title ?? "Wszystkie ogłoszenia"}
            {band && " · Match Score " + band.label}
            {sort !== "newest" && " · " + sortOptions[sort]}
          </span>
          <ChevronDown aria-hidden="true" />
        </Button>
        <div id="screen-filters" className="screen-filters">
          <label>
            Ogłoszenie
            <span className="screen-select-wrap">
              <select
                className="native-select"
                value={current?.id ?? ""}
                onChange={(e) => filter("oferta", e.target.value)}
              >
                <option value="">Wszystkie ogłoszenia</option>
                {jobs.map((j) => (
                  <option key={j.id} value={j.id}>
                    {j.title}
                  </option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" size={18} />
            </span>
          </label>
          <label>
            Match Score
            <span className="screen-select-wrap">
              <select
                className="native-select"
                value={band ? scoreKey : ""}
                onChange={(e) => filter("score", e.target.value)}
              >
                <option value="">Dowolny wynik</option>
                {Object.entries(scoreBands).map(([key, option]) => (
                  <option key={key} value={key}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" size={18} />
            </span>
          </label>
          <label>
            Sortuj zgłoszenia
            <span className="screen-select-wrap">
              <select
                className="native-select"
                value={sort}
                onChange={(e) => filter("sort", e.target.value)}
              >
                {Object.entries(sortOptions).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" size={18} />
            </span>
          </label>
        </div>
        <label className="screen-search">
          Szukaj kandydata lub oferty
          <span>
            <Search aria-hidden="true" size={18} />
            <Input
              type="search"
              value={query}
              onChange={(e) => {
                setFeedback("");
                setParams(params, { replace: true, state: { screenQuery: e.target.value } });
              }}
              placeholder="Nazwisko lub stanowisko"
            />
          </span>
        </label>
      </div>
      {location.state?.invitationFeedback && (
        <p className="screen-feedback" role="status">
          {location.state.invitationFeedback}
        </p>
      )}
      <Tabs.Root
        value={status || "all"}
        onValueChange={(value) => filter("status", value === "all" ? "" : String(value))}
        className="screen-status"
      >
        <Tabs.List aria-label="Status zgłoszeń" activateOnFocus className="screen-status-tabs">
          {Object.entries(statusTabs).map(([value, label]) => (
            <Tabs.Tab value={value} key={value} render={<Button variant="outline" size="sm" />}>
              {label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        {Object.keys(statusTabs).map((value) => (
          <Tabs.Panel value={value} key={value} className="screen-status-panel">
            {value === (status || "all") && (
              <>
                <div className="screen-count">
                  <h2 id="screen-results-heading" tabIndex={-1} ref={results} aria-live="polite">
                    Zgłoszenia
                  </h2>
                  {(status || query || band || sort !== "newest") && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="screen-reset"
                      onClick={() => {
                        setFeedback("");
                        setParams(current ? { oferta: current.id } : {});
                        results.current?.focus();
                      }}
                    >
                      Wyczyść filtry
                    </Button>
                  )}
                  {current?.publicationStatus === "published" && (
                    <Link to={`/oferty/${current.slug}`}>
                      Zobacz ofertę <ArrowUpRight aria-hidden="true" size={16} />
                    </Link>
                  )}
                </div>
                {current && (
                  <p className="screen-help screen-terms">
                    {current.locations.join(" / ")} · {remoteLabels[current.remoteStatus]} ·{" "}
                    {contractLabels[current.contract]} · {formatSalary(current)}
                  </p>
                )}
                {feedback && (
                  <p className="screen-feedback" role="status">
                    {feedback}
                  </p>
                )}
                {records.some((a) => exampleFor(a)) && (
                  <p className="screen-help">
                    Wymagania pochodzą z oferty z chwili zgłoszenia. Przykładowy Match Score
                    pokazuje zgodność tekstów, a nie poziom umiejętności.
                  </p>
                )}
                <p className="sr-only" role="status">
                  {records.length
                    ? "Lista zgłoszeń została zaktualizowana."
                    : "Brak pasujących zgłoszeń."}
                </p>
                {records.map((a) => (
                  <ScreeningCard
                    key={a.id}
                    record={a}
                    onChange={changed}
                    restore={restore?.id === a.id ? restore : undefined}
                    remember={remember}
                  />
                ))}
                {!records.length && (
                  <Empty>
                    {query || status || band
                      ? "Brak pasujących zgłoszeń. Zmień status, zakres Match Score lub wyszukiwaną frazę."
                      : "Nie ma jeszcze zgłoszeń."}
                  </Empty>
                )}
              </>
            )}
          </Tabs.Panel>
        ))}
      </Tabs.Root>
      <InvitationModals />
    </section>
  );
}
