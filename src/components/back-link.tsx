import type { ReactNode } from "react";
import { Link, type LinkProps } from "react-router";
import { ArrowLeft } from "lucide-react";

export function BackLink({
  to,
  state,
  children,
}: {
  to: LinkProps["to"];
  state?: unknown;
  children: ReactNode;
}) {
  return (
    <Link to={to} state={state} className="back-link">
      <ArrowLeft size={17} aria-hidden="true" />
      {children}
    </Link>
  );
}
