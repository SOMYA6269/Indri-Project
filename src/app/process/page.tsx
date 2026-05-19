import { PageShell } from "@/components/layout/PageShell";
import { Process } from "@/components/sections/Process";

export default function ProcessPage() {
  return (
    <PageShell>
      <main className="pt-24">
        <Process />
      </main>
    </PageShell>
  );
}
