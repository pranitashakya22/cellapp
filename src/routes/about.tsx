import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/cellapp/PageShell";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About — CellApp" }, { name: "description", content: "A tiny team building a quieter place for your thoughts." }] }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageShell eyebrow="About" title="A quieter place for your thoughts." lede="We're a small team who believe software should feel like paper — friendly, forgiving, out of the way.">
      <p className="text-muted-foreground">CellApp started as a napkin sketch. It's still that simple: a hero, three verbs, and everything you need. We ship slowly and edit often.</p>
    </PageShell>
  );
}