/** Central asset paths under `public/assets/` */
export const ASSETS = {
  logo: "/assets/logo.png",
  hero: "/assets/indri-banner-1%201.jpg",
  heroAlt: "/assets/indri-new.jpg",
  awardBanner: "/assets/banners/indri-new.jpg",
  menuVisual: "/assets/banners/menu-whisky.jpg",
  piccadilyBanner: "/assets/banners/piccadily-banner%201%20(1).jpg",
  diwali: "/assets/diwali-collection.webp",
  diwaliAlt: "/assets/diwali-collectors-2.jpg",
  founders: "/assets/founders-reserve-banner.jpg",
  dru: "/assets/dru.jpg",
  gallery: "/assets/gallery/gallery-image1.jpg",
  gallery2: "/assets/gallery/gallery-image2.jpg",
  gallery3: "/assets/gallery/gallery-image3.jpg",
  galleryAlt: "/assets/image4.jpg",
  worldMap: "/assets/indri-world-map.webp",
  mumbai: "/assets/mumbai_banner_home.webp",
  awardWinning: "/assets/indri-award-winning-whisky.webp",
  whisky: "/assets/indri-whisky.webp",
  agneya: "/assets/Agneya_gallery04.jpg",
  cityDubai: "/assets/citySeries-dubai.png",
  ourStory: "/assets/story/our-story.webp",
  articles: "/assets/story/articles-new.jpg",
  indriText: "/assets/story/indri-text.webp",
  storeHero: "/assets/stores/store-loactor.jpg",
  storeHeroAlt: "/assets/stores/store-locator-new.jpg",
} as const;

export type AssetKey = keyof typeof ASSETS;

export const GALLERY_IMAGES = [
  "/assets/gallery/gallery-image1.jpg",
  "/assets/gallery/gallery-image2.jpg",
  "/assets/gallery/gallery-image3.jpg",
  "/assets/gallery/gallery-7.webp",
  "/assets/gallery/gallery-10.webp",
  "/assets/gallery/gallery-12.webp",
] as const;
