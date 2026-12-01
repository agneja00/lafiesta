import { GALLERY_IMAGES } from "./media";

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_BASE = `https://res.cloudinary.com/${CLOUD_NAME}/image/upload`;

const BALLOON_NUMBER_IMAGE = {
  id: 224,
  src: `${CLOUDINARY_BASE}/f_auto,q_auto/224_docsmz`,
  altKey: "gallery.images.224",
};

const imagesById = new Map(GALLERY_IMAGES.map((image) => [image.id, image]));

const pick = (...items) =>
  items.map((item) => (typeof item === "object" ? item : imagesById.get(item))).filter(Boolean);

export const HERO_CATEGORIES = [
  {
    id: "bouquets",
    galleryId: "bouquets",
    labelKey: "hero.categories.bouquets",
    images: pick(15, 149, 185, 65),
  },
  {
    id: "compositions",
    galleryId: "compositions",
    labelKey: "hero.categories.compositions",
    images: pick(154, 122, 98, 128),
  },
  {
    id: "flowers",
    galleryId: "flowers",
    labelKey: "hero.categories.flowers",
    images: pick(42, 53, 181, 92),
  },
  {
    id: "funeral",
    galleryId: "funeral",
    labelKey: "hero.categories.funeral",
    images: pick(193, 194, 87, 101),
  },
  {
    id: "lettering",
    galleryId: "ribbons",
    labelKey: "hero.categories.lettering",
    images: pick(129, 78, 191, 190),
  },
  {
    id: "balloons",
    galleryId: "balloons",
    labelKey: "hero.categories.balloons",
    images: pick(64, BALLOON_NUMBER_IMAGE, 151, 23),
  },
  { id: "wood", galleryId: "wood", labelKey: "hero.categories.wood", images: pick(66, 82, 69, 75) },
  {
    id: "sweets",
    galleryId: "sweets",
    labelKey: "hero.categories.sweets",
    images: pick(41, 3, 14, 7),
  },
  {
    id: "decor",
    galleryId: "shop",
    labelKey: "hero.categories.decor",
    images: pick(8, 83, 182, 180),
  },
];
