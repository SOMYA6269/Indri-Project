import { PageShell } from "@/components/layout/PageShell";
import { VisitorCentre } from "@/components/sections/VisitorCentre";

export default function VisitorPage() {
  return (
    <PageShell>
      <main className="pt-24">
        <VisitorCentre />
      </main>
    </PageShell>
  );
}
