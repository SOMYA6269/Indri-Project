import { PageShell } from "@/components/layout/PageShell";
import { About } from "@/components/sections/About";
import { AwardShowcase } from "@/components/sections/AwardShowcase";
import { Awards } from "@/components/sections/Awards";
import { BottleExperience } from "@/components/sections/BottleExperience";
import { DiwaliBanner } from "@/components/sections/DiwaliBanner";
import { GlobalMap } from "@/components/sections/GlobalMap";
import { Hero } from "@/components/sections/Hero";
import { OurStory } from "@/components/sections/OurStory";
import { Products } from "@/components/sections/Products";
import { SocialFeed } from "@/components/sections/SocialFeed";
import { StoryLinks } from "@/components/sections/StoryLinks";

export default function Home() {
  return (
    <PageShell>
      <main>
        <Hero />
        <AwardShowcase />
        <DiwaliBanner />
        <OurStory />
        <About />
        <Products />
        <Awards />
        <BottleExperience />
        <GlobalMap />
        <StoryLinks />
        <SocialFeed />
      </main>
    </PageShell>
  );
}
