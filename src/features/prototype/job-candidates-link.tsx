import type { ReactNode } from "react";
import { Link } from "react-router";
import { currentPerson, type State } from "./model";
import { usePrototype } from "./store";

export function JobCandidatesLink({
  job,
  className,
  children,
}: {
  job: State["jobs"][number];
  className: string;
  children?: ReactNode;
}) {
  const { state } = usePrototype();
  const person = currentPerson(state);
  if (person?.role !== "employer" || job.companyId !== person.companyId) return null;
  return (
    <Link className={className} to={`/app/kandydaci?oferta=${job.id}`}>
      Kandydaci{children}
    </Link>
  );
}
