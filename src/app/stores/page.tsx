import { PageShell } from "@/components/layout/PageShell";
import { StoreLocator } from "@/components/sections/StoreLocator";

export default function StoresPage() {
  return (
    <PageShell>
      <main className="pt-24">
        <StoreLocator />
      </main>
    </PageShell>
  );
}
