import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/cellapp/PageShell";

export const Route = createFileRoute("/blog")({
  head: () => ({ meta: [{ title: "Blog — CellApp" }, { name: "description", content: "Notes from the CellApp team." }] }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <PageShell eyebrow="Blog" title="Notes from the team." lede="Occasional writing on craft, focus, and building calmly.">
      <p className="text-muted-foreground">First post soon. Watch this space.</p>
    </PageShell>
  );
}