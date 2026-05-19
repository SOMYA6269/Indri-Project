import { PageShell } from "@/components/layout/PageShell";
import { Distillery } from "@/components/sections/Distillery";

export default function DistilleryPage() {
  return (
    <PageShell>
      <main className="pt-24">
        <Distillery />
      </main>
    </PageShell>
  );
}
