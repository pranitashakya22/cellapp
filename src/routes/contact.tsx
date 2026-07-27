import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/cellapp/PageShell";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — CellApp" }, { name: "description", content: "Say hi. We answer everything." }] }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <PageShell eyebrow="Contact" title="Say hi." lede="We read every message. Usually reply the same day.">
      <a href="mailto:hi@cellapp.example" className="inline-flex rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground">hi@cellapp.example</a>
    </PageShell>
  );
}