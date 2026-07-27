import { createFileRoute } from "@tanstack/react-router";
import { CellAppHero } from "@/components/cellapp/CellAppHero";
import { HomeSections } from "@/components/cellapp/HomeSections";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <>
      <CellAppHero />
      <HomeSections />
    </>
  );
}
