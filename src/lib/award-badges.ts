/** Official award badge images (from indri.in assets). */
export const AWARD_BADGES = [
  { file: "New-York-International-Spirit-Competition-2025-trini.png", label: "Gold · NYISC 2025" },
  { file: "NEW-YORK-INTERNATIONAL-SPIRIT-COMPETITION-2025.png", label: "Gold · NYISC 2025" },
  { file: "TOKYO-WHISKY-SPIRITS-COMPETION-2025.png", label: "Gold · Tokyo 2025" },
  { file: "WORLD-WHISKIES-AWARDS-2025-DC.png", label: "Gold · World Whiskies Awards 2025" },
  { file: "dc-award-1.png", label: "Double Gold · Whiskies of the World" },
  { file: "dc-award-2.png", label: "Gold · Whiskies of the World" },
  { file: "INTERNATIONAL-WHISKY-COMPETITION-2024.png", label: "Gold · IWC 2024" },
  { file: "INTERNATIONAL-WHISKY-COMPETITION-2024-2.png", label: "Gold · IWC 2024" },
  { file: "INTERNATIONAL-WINE-SPIRIT-COMPETITION-2024.png", label: "Silver · IWSC 2024" },
  { file: "THE-WORLD-WHISKY-MASTERS-2024.png", label: "Silver · World Whisky Masters 2024" },
  { file: "WORLD-WHISKY-AWARDS-2024.png", label: "Gold · World Whisky Awards 2024" },
  { file: "WORLD-WHISKY-AWARDS-2024-de.png", label: "Silver · World Whisky Awards 2024" },
  { file: "World-Whisky-Awards-Diwali-Edition-Packaging-Best.png", label: "Best Design · Diwali Edition" },
  { file: "WORLD-WHISKY-AWARDS-2024-DRU.png", label: "Gold · Dru" },
  { file: "WORLD-WHISKY-AWARDS-2024-DRU-2.png", label: "Silver · Dru" },
  { file: "USA-SPIRITS-RATINGS-2024-TRINI.png", label: "Gold · USA Spirits Ratings" },
  { file: "USA-SPIRITS-RATINGS-2024-DRU.png", label: "Gold · USA Spirits Ratings · Dru" },
  { file: "TOKYO-WHISKY-SPIRITS-COMPETITION-2024.png", label: "Gold · Tokyo 2024" },
  { file: "World-Whisky-Awards-Dru-Certificate-Category-Winner.png", label: "Category Winner · Dru" },
  { file: "Canada-Certificate.png", label: "Best World Whisky in Canada 2024" },
  { file: "canada-award.png", label: "Canada Award 2024" },
  { file: "winepair-award.png", label: "Best New World Whiskey · Vinepair 2024" },
  ...Array.from({ length: 10 }, (_, i) => ({
    file: `founder-reserve-award-${i + 1}.png`,
    label: "Founder's Reserve · Award",
  })),
] as const;

export function awardImagePath(file: string) {
  return `/assets/awards/${encodeURIComponent(file)}`;
}
