import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/cellapp/PageShell";

export const Route = createFileRoute("/download")({
  head: () => ({ meta: [{ title: "Download — CellApp" }, { name: "description", content: "Get CellApp for iOS, Android, and web." }] }),
  component: DownloadPage,
});

function DownloadPage() {
  return (
    <PageShell eyebrow="Download" title="Get CellApp." lede="Available on the platforms that matter. Everywhere else, coming soon.">
      <div className="flex flex-wrap gap-3">
        {["iOS", "Android", "Web"].map((p) => (
          <a key={p} href="#" className="rounded-full border border-border bg-card/70 px-5 py-3 text-sm font-medium backdrop-blur hover:bg-primary hover:text-primary-foreground">{p}</a>
        ))}
      </div>
    </PageShell>
  );
}