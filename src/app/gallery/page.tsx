import { PageShell } from "@/components/layout/PageShell";
import { Gallery } from "@/components/sections/Gallery";
import { SocialFeed } from "@/components/sections/SocialFeed";

export default function GalleryPage() {
  return (
    <PageShell>
      <main className="pt-24">
        <Gallery />
        <SocialFeed />
      </main>
    </PageShell>
  );
}
