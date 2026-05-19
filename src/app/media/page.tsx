import { PageShell } from "@/components/layout/PageShell";
import { Media } from "@/components/sections/Media";

export default function MediaPage() {
  return (
    <PageShell>
      <main className="pt-24">
        <Media />
      </main>
    </PageShell>
  );
}
