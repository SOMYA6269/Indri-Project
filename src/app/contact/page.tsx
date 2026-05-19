import { PageShell } from "@/components/layout/PageShell";
import { Contact } from "@/components/sections/Contact";

export default function ContactPage() {
  return (
    <PageShell>
      <main className="pt-24">
        <Contact />
      </main>
    </PageShell>
  );
}
