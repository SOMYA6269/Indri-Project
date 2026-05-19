import { PageShell } from "@/components/layout/PageShell";
import { FAQ } from "@/components/sections/FAQ";

export default function FAQPage() {
  return (
    <PageShell>
      <main className="pt-24">
        <FAQ />
      </main>
    </PageShell>
  );
}
