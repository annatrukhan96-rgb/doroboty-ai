import type { Ref } from "react";
import { FileText } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { submittedCvFile } from "./cv-source";

export function CvAttachment({
  candidateId,
  fallbackText,
  layout = "stack",
  preview = false,
  excerpt,
  excerptRef,
  contextLabel = "CV z momentu aplikowania",
}: {
  candidateId: string;
  fallbackText: string;
  layout?: "stack" | "row";
  preview?: boolean;
  excerpt?: { start: number; length: number };
  excerptRef?: Ref<HTMLElement>;
  contextLabel?: string;
}) {
  const file = submittedCvFile(candidateId, fallbackText);
  const passage = file?.passage ?? fallbackText;
  const text = excerpt ? (
    <>
      {passage.slice(0, excerpt.start)}
      <mark ref={excerptRef} tabIndex={-1} className="cv-excerpt">
        {passage.slice(excerpt.start, excerpt.start + excerpt.length)}
      </mark>
      {passage.slice(excerpt.start + excerpt.length)}
    </>
  ) : (
    fallbackText
  );
  if (!file)
    return preview || layout === "row" ? (
      <div className="cv-attachment">
        <div className="cv-file-row">
          <FileText aria-hidden="true" size={24} />
          <div className="cv-file-description">
            <strong>Zapisana treść CV</strong>
            <span>{contextLabel}</span>
          </div>
        </div>
        <p className="cv-text whitespace-pre-wrap text-sm leading-relaxed">{text}</p>
      </div>
    ) : (
      <p className="whitespace-pre-wrap text-sm leading-relaxed">{fallbackText}</p>
    );
  const { filename } = file;
  const href = `${import.meta.env.BASE_URL}cv/${filename}`;
  return (
    <div className="cv-attachment">
      <div className={layout === "row" ? "cv-file-row" : "space-y-4"}>
        {layout === "row" ? (
          <>
            <FileText aria-hidden="true" size={24} />
            <div className="cv-file-description">
              <strong>{filename}</strong>
              <span>{contextLabel} · PDF</span>
            </div>
          </>
        ) : (
          <p className="break-all text-sm text-muted-foreground">{filename} · PDF</p>
        )}
        <div className="flex flex-wrap gap-3">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Otwórz CV (PDF)<span className="sr-only"> w nowej karcie</span>
          </a>
          <a
            href={href}
            download={filename}
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Pobierz CV (PDF)
          </a>
        </div>
      </div>
      {excerpt && file.passage && (
        <div>
          <strong>Fragment CV (PDF) · Doświadczenie</strong>
          <p className="cv-text">{text}</p>
        </div>
      )}
      {preview && (
        <iframe className="cv-preview" title="Podgląd CV (PDF)" src={`${href}#view=FitH`} />
      )}
    </div>
  );
}
