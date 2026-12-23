import { useRef, useState } from "react";
import { Link, Navigate, useLocation, useNavigate, useParams } from "react-router";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import {
  currentPerson,
  invitationTemplateSchema,
  invitationMessageSchema,
  type Application,
} from "./model";
import { usePrototype } from "./store";
import { NotFound } from "./shell";
import {
  defaultInvitationTemplate,
  getInvitationTemplate,
  personalizeInvitation,
} from "./invitation-content";

type InvitationDialogView = {
  template: boolean;
  description: string;
  active: boolean;
  message: ReturnType<typeof personalizeInvitation> | null;
  valid: boolean;
};

function TemplateForm({ onSaved }: { onSaved: () => void }) {
  const { state, run } = usePrototype(),
    person = currentPerson(state)!;
  const company = state.companies.find((c) => c.id === person.companyId)!;
  const template = getInvitationTemplate(company.invitationTemplate);
  const [subject, setSubject] = useState(template.subject),
    [body, setBody] = useState(template.body),
    [error, setError] = useState("");
  return (
    <form
      className="invitation-template-form"
      onSubmit={(event) => {
        event.preventDefault();
        const parsed = invitationTemplateSchema.safeParse({ subject, body });
        if (!parsed.success) {
          setError(
            parsed.error.issues.find((i) => i.code === "custom")?.message ??
              "Uzupełnij temat i treść. Limit to 200 znaków tematu i 12 000 znaków treści.",
          );
          return;
        }
        if (run({ type: "invitation_template", template: parsed.data })) onSaved();
      }}
    >
      <label className="field">
        <span>Temat zaproszenia</span>
        <Input
          required
          maxLength={200}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
      </label>
      <label className="field">
        <span>Treść zaproszenia</span>
        <Textarea
          required
          rows={6}
          maxLength={12000}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          aria-describedby="template-help"
        />
      </label>
      <p id="template-help" className="screen-help">
        Pola automatyczne {"{imie}"}, {"{stanowisko}"}, {"{firma}"}, {"{rekruter}"}.
      </p>
      {error && <p role="alert">{error}</p>}
      <Button
        type="button"
        size="sm"
        variant="ghost"
        onClick={() => {
          setSubject(defaultInvitationTemplate.subject);
          setBody(defaultInvitationTemplate.body);
          setError("");
        }}
      >
        Użyj uprzejmego wzoru
      </Button>
      <div className="screen-actions">
        <DialogClose render={<Button variant="outline" size="sm" />}>Anuluj</DialogClose>
        <Button type="submit" size="sm">
          Zapisz szablon
        </Button>
      </div>
    </form>
  );
}

export function InvitationTemplatePage() {
  const { state } = useLocation();
  return (
    <Navigate
      replace
      to={{ pathname: "/app/kandydaci", search: state?.screeningSearch }}
      state={{ ...state, templateOpen: true }}
    />
  );
}

export function InviteLink({
  record,
  label = "Zaproś na rozmowę",
  note = "",
}: {
  record: Application;
  label?: string;
  note?: string;
}) {
  const location = useLocation();
  const search =
    location.pathname === "/app/kandydaci"
      ? location.search
      : (location.state?.screeningSearch ?? "?oferta=" + record.jobId);
  return (
    <Link
      className={buttonVariants({ size: "sm" })}
      to={{ pathname: "/app/kandydaci", search }}
      state={{
        ...location.state,
        invitingId: record.id,
        templateOpen: false,
        invitationFeedback: undefined,
        recruitingDraft: note ? { id: record.id, note } : location.state?.recruitingDraft,
      }}
    >
      {label}
    </Link>
  );
}

export function InvitationPage() {
  const { id } = useParams(),
    { state } = usePrototype(),
    person = currentPerson(state)!;
  const location = useLocation();
  const record = state.applications.find((a) => a.id === id && a.companyId === person.companyId);
  if (!record) return <NotFound />;
  return (
    <Navigate
      replace
      to={{
        pathname: "/app/kandydaci",
        search: location.state?.screeningSearch ?? "?oferta=" + record.jobId,
      }}
      state={{ ...location.state, invitingId: record.invitation ? undefined : record.id }}
    />
  );
}

export function InvitationModals() {
  const { state, run } = usePrototype(),
    location = useLocation(),
    navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [closingView, setClosingView] = useState<InvitationDialogView | null>(null);
  const closingId = useRef<string | undefined>(undefined);
  const person = currentPerson(state)!;
  const company = state.companies.find((c) => c.id === person.companyId)!;
  const record = state.applications.find(
    (a) => a.id === location.state?.invitingId && a.companyId === person.companyId,
  );
  const templateOpen = !!location.state?.templateOpen;
  const open = templateOpen || !!record;
  const active =
    record && (record.stage === "submitted" || record.stage === "reviewed") && !record.invitation;
  const message = record
    ? personalizeInvitation(
        getInvitationTemplate(company.invitationTemplate),
        record,
        company.name,
        person,
      )
    : null;
  const valid = message && invitationMessageSchema.safeParse(message).success;
  const currentView: InvitationDialogView = {
    template: templateOpen || editing,
    description:
      templateOpen || editing
        ? "Wspólny dla ofert Twojej firmy."
        : record
          ? `${record.candidateName} · ${record.jobTitle}`
          : "",
    active: !!active,
    message,
    valid: !!valid,
  };
  const view = closingView ?? (open ? currentView : null);
  function close(feedback?: string, invited = false) {
    // Base UI keeps the popup mounted while its exit animation runs.
    setClosingView((previous) => previous ?? currentView);
    if (record) closingId.current = record.id;
    else if (templateOpen) closingId.current = undefined;
    const next = {
      ...location.state,
      invitingId: undefined,
      templateOpen: undefined,
      invitationFeedback: feedback,
    };
    if (invited) next.recruitingDraft = undefined;
    const params = new URLSearchParams(location.search);
    if (invited) params.set("status", "interview_invited");
    setEditing(false);
    navigate(
      { pathname: "/app/kandydaci", search: params.toString() },
      { replace: true, state: next },
    );
  }
  return (
    <Dialog
      open={open}
      onOpenChangeComplete={(visible) => {
        if (!visible) {
          setClosingView(null);
          requestAnimationFrame(() => {
            const target =
              document.getElementById("name-" + closingId.current) ??
              document.getElementById("screen-results-heading");
            target?.focus({ preventScroll: true });
          });
        }
      }}
      onOpenChange={(value) => {
        if (!value) close();
      }}
    >
      <DialogContent
        className="screen-dialog invitation-modal"
        finalFocus={() =>
          document.getElementById("name-" + closingId.current) ??
          document.getElementById("screen-results-heading")
        }
      >
        <DialogTitle>{view?.template ? "Szablon zaproszenia" : "Zaproś na rozmowę"}</DialogTitle>
        <DialogDescription>{view?.description}</DialogDescription>
        {view?.template ? (
          <TemplateForm
            onSaved={() => {
              if (templateOpen) close("Szablon zaproszenia został zapisany.");
              else setEditing(false);
            }}
          />
        ) : view?.active && view.message ? (
          <>
            <p className="invitation-subject">{view.message.subject}</p>
            <details className="invitation-preview">
              <summary>Podgląd wiadomości</summary>
              <p
                className="invitation-body"
                tabIndex={0}
                role="region"
                aria-label="Treść zaproszenia"
              >
                {view.message.body}
              </p>
            </details>
            <Button
              variant="ghost"
              size="sm"
              className="invitation-edit"
              onClick={() => setEditing(true)}
            >
              Edytuj szablon
            </Button>
            <p className="screen-help">Wysyłka e-mail w prototypie jest symulowana.</p>
            {!view.valid && <p role="alert">Wiadomość jest za długa. Skróć szablon.</p>}
            <div className="screen-actions">
              <DialogClose render={<Button variant="outline" size="sm" />}>Anuluj</DialogClose>
              <Button
                size="sm"
                disabled={!!closingView || !open || !view.valid}
                onClick={() => {
                  if (
                    !closingView &&
                    open &&
                    record &&
                    message &&
                    run({
                      type: "invite",
                      applicationId: record.id,
                      message,
                      note:
                        location.state?.recruitingDraft?.id === record.id
                          ? location.state.recruitingDraft.note
                          : "",
                    })
                  )
                    close(
                      "Zaproszenie wysłane · " +
                        record.candidateName +
                        ". Status zmieniono na „Zaproszeni”. Wysyłka symulowana.",
                      true,
                    );
                }}
              >
                Wyślij zaproszenie
              </Button>
            </div>
          </>
        ) : (
          <p>Ten etap zgłoszenia nie pozwala na ponowne zaproszenie.</p>
        )}
      </DialogContent>
    </Dialog>
  );
}
