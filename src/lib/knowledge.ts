import {
  AWARDS,
  COMPANY,
  DIWALI_HERO,
  EXPRESSIONS,
  FLAGSHIP,
  FAQ_ITEMS,
  TASTING,
  WOOD_STORY,
  DISTILLERY,
  VISITOR,
} from "./indri-content";
import { SAMPLE_STORES, INTERNATIONAL_STORES } from "./navigation";

export { COMPANY, EXPRESSIONS, AWARDS };

export type KnowledgeEntry = {
  keywords: string[];
  answer: string;
};

export const FAQ: KnowledgeEntry[] = FAQ_ITEMS.map((item) => ({
  keywords: item.q.toLowerCase().split(/\s+/).filter((w) => w.length > 3),
  answer: item.a,
}));

export function getChatReply(input: string): string {
  const q = input.toLowerCase().trim();
  if (!q) return "Ask me about Indri–Trini, expressions, awards, stores, or tasting notes.";

  // Store count queries
  if (q.includes("how many") && q.includes("store"))
    return `Indri is available at ${SAMPLE_STORES.length} domestic retail outlets and ${INTERNATIONAL_STORES.length} international locations across premium retail, hospitality, and travel retail. Use our Store Locator to find one near you.`;

  if (q.includes("number of stores") || q.includes("total stores"))
    return `We have ${SAMPLE_STORES.length} domestic outlets across India and ${INTERNATIONAL_STORES.length} international locations, including premium retail, hospitality partners, and travel retail.`;

  // Distillery info
  if (q.includes("distillery") || q.includes("piccadily")) {
    return `${DISTILLERY.headline}: ${DISTILLERY.copy} We operate since ${DISTILLERY.stats[0].value} with ${DISTILLERY.stats[1].value} wood types for triple-cask maturation.`;
  }

  for (const expr of EXPRESSIONS) {
    if (
      q.includes(expr.id) ||
      q.includes(expr.name.toLowerCase().split(" ")[0]) ||
      (expr.id === "trini" && q.includes("three wood"))
    ) {
      return `${expr.name} (${expr.subtitle}): ${expr.highlight} ${expr.notes}`;
    }
  }

  if (q.includes("diwali") || q.includes("best whisky"))
    return `${DIWALI_HERO.subline}: ${DIWALI_HERO.award}`;

  if (q.includes("store") || q.includes("locator") || q.includes("buy") || q.includes("find") || q.includes("where to"))
    return `We have ${SAMPLE_STORES.length} domestic outlets across India's major cities and ${INTERNATIONAL_STORES.length} international locations. Use the Store Locator to search by state/city or contact us for international availability.`;

  if (q.includes("visitor") || q.includes("tour") || q.includes("centre") || q.includes("center"))
    return `${VISITOR.title}: ${VISITOR.copy} Call us or visit the Contact section to arrange your visit to our distillery in Indri, Haryana.`;

  if (q.includes("taste") || q.includes("nose"))
    return `Nose: ${TASTING.smell} Palate: ${TASTING.taste}`;

  if (q.includes("wood") || q.includes("cask"))
    return WOOD_STORY.map((w) => `${w.title}: ${w.effect}`).join(" ");

  if (q.includes("award"))
    return `Indri holds global golds including ${AWARDS[0].title} — ${AWARDS[0].event}. Diwali Edition: ${DIWALI_HERO.award}`;

  if (q.includes("hello") || q.includes("hi"))
    return `Welcome to ${COMPANY.fullName}. I can guide you through ${FLAGSHIP.name}, expressions, awards, stores, our distillery, and where to find Indri globally.`;

  return `Explore ${FLAGSHIP.name} and our expressions on this site, or visit ${COMPANY.website}. I can help with store locations, tasting notes, awards, and more.`;
}
