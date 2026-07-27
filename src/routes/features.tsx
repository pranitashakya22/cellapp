import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/cellapp/PageShell";

export const Route = createFileRoute("/features")({
  head: () => ({ meta: [{ title: "Features — CellApp" }, { name: "description", content: "Quiet capture, gentle reminders, and a home for everything you might forget." }] }),
  component: FeaturesPage,
});

const items = [
  { title: "Quiet capture", body: "Notes, links, voice — one keystroke away, never in the way." },
  { title: "Gentle reminders", body: "Nudges that respect your focus. No red badges, no shouting." },
  { title: "Live everywhere", body: "iOS, Android, and web — the same thought on every device." },
  { title: "Private by default", body: "End-to-end encrypted. Your cell, your keys." },
];

function FeaturesPage() {
  return (
    <PageShell eyebrow="Features" title="Small app. Big room to think." lede="CellApp keeps the surface calm so your ideas have somewhere to land.">
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((f) => (
          <div key={f.title} className="rounded-2xl border border-border bg-card/70 p-6 backdrop-blur">
            <h3 className="font-display text-2xl">{f.title}</h3>
            <p className="mt-2 text-muted-foreground">{f.body}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}