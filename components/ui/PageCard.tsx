import type { ReactNode } from "react";

type PageCardProps = {
  children: ReactNode;
  className?: string;
};

export default function PageCard({
  children,
  className = "",
}: PageCardProps) {
  return (
    <div
      className={`rounded-2xl border bg-card p-6 ${className}`}
    >
      {children}
    </div>
  );
}