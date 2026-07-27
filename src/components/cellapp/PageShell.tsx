import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

export function PageShell({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  children?: ReactNode;
}) {
  return (
    <main className="relative min-h-screen grain-bg">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-xl bg-primary text-primary-foreground text-sm font-semibold">c</div>
          <span className="font-display text-lg tracking-tight">CellApp</span>
        </Link>
        <Link
          to="/"
          className="inline-flex items-center gap-1 rounded-full border border-border bg-card/80 px-4 py-2 text-sm font-medium backdrop-blur hover:bg-card"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back
        </Link>
      </header>
      <section className="relative z-10 mx-auto max-w-3xl px-6 py-16">
        <p className="mb-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">{eyebrow}</p>
        <h1 className="font-display text-5xl leading-[1.05] tracking-tight md:text-6xl">{title}</h1>
        {lede && <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">{lede}</p>}
        {children && <div className="mt-12">{children}</div>}
      </section>
    </main>
  );
}