import type { CSSProperties, ReactNode } from "react";

export default function PhoneShell({
  id,
  index,
  children,
  className = "",
  style,
}: {
  id: string;
  index: number;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <article
      id={id}
      style={{ aspectRatio: "9 / 16", ...style }}
      className={`ph relative flex w-full shrink-0 flex-col ${className}`}
    >
      <div
        style={{ animationDelay: `${index * 85}ms` }}
        className="parchment relative flex h-full w-full flex-1 flex-col overflow-hidden"
      >
        <div className="relative flex min-h-0 flex-1 flex-col">{children}</div>
      </div>
    </article>
  );
}
