import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/cellapp/PageShell";
import { Check } from "lucide-react";

export const Route = createFileRoute("/pricing")({
  head: () => ({ meta: [{ title: "Pricing — CellApp" }, { name: "description", content: "Two simple plans. No surprises." }] }),
  component: PricingPage,
});

const tiers = [
  { name: "Free", price: "$0", tag: "Forever", features: ["Unlimited notes", "3 devices", "Voice capture"], featured: false },
  { name: "CellApp+", price: "$4", tag: "per month", features: ["Everything in Free", "Unlimited devices", "AI concierge", "Priority support"], featured: true },
];

function PricingPage() {
  return (
    <PageShell eyebrow="Pricing" title="Two plans. That's it." lede="Start free. Upgrade when CellApp becomes part of your day.">
      <div className="grid gap-4 md:grid-cols-2">
        {tiers.map((t) => (
          <div key={t.name} className={`rounded-2xl border p-6 backdrop-blur ${t.featured ? "border-foreground bg-primary text-primary-foreground" : "border-border bg-card/70"}`}>
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-2xl">{t.name}</h3>
              <div className="text-right">
                <div className="font-display text-3xl">{t.price}</div>
                <div className="text-xs opacity-70">{t.tag}</div>
              </div>
            </div>
            <ul className="mt-6 space-y-2 text-sm">
              {t.features.map((f) => (
                <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4" /> {f}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </PageShell>
  );
}