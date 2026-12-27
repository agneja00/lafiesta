import { GALLERY_IMAGES } from "./media";

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_BASE = `https://res.cloudinary.com/${CLOUD_NAME}/image/upload`;

const imagesById = new Map(GALLERY_IMAGES.map((image) => [image.id, image]));

const galleryPhoto = (id) => {
  const image = imagesById.get(id);
  return { src: image.src, altKey: image.altKey };
};

const newPhoto = (publicId, altKey) => ({
  src: `${CLOUDINARY_BASE}/f_auto,q_auto/${publicId}`,
  altKey,
});

const size = (value, price, photoId) => ({
  id: value,
  size: value,
  price,
  photo: galleryPhoto(photoId),
});

const item = (key, price, photo, prefix) => ({
  id: key,
  labelKey: `prices.items.${key}`,
  price,
  photo,
  prefix,
});

export const PRICE_BLOCKS = [
  {
    id: "flowers",
    titleKey: "gallery.blocks.flowers",
    galleryId: "flowers",
    items: [
      item("carnations", 1, galleryPhoto(68)),
      item("roses", 1.5, galleryPhoto(42)),
      item("chrysanthemums", 2, galleryPhoto(138)),
      item("gypsophila", 2, newPhoto("gubojos_lixgwo", "prices.items.gypsophila")),
      item("limonium", 2, newPhoto("limoniumas_x0s4qz", "prices.items.limonium")),
      item("alstroemeria", 2.5, newPhoto("alstromerijos_kuqjxt", "prices.items.alstroemeria")),
      item("eustoma", 3.5, galleryPhoto(113)),
      item("royalLilies", 5, galleryPhoto(209)),
    ],
  },
  {
    id: "compositions",
    titleKey: "gallery.blocks.compositions",
    galleryId: "compositions",
    items: [size("S", 5, 125), size("M", 12, 172), size("L", 20, 168), size("XL", 30, 126)],
  },
  {
    id: "bouquets",
    titleKey: "gallery.blocks.bouquets",
    galleryId: "bouquets",
    items: [size("S", 15, 131), size("M", 25, 153), size("L", 35, 65), size("XL", 45, 15)],
  },
  {
    id: "funeral",
    titleKey: "gallery.blocks.funeral",
    chipKey: "prices.chips.funeral",
    galleryId: "funeral",
    items: [size("S", 10, 101), size("M", 25, 196), size("L", 35, 194), size("XL", 60, 193)],
  },
  {
    id: "balloons",
    titleKey: "gallery.blocks.balloons",
    galleryId: "balloons",
    items: [
      item("regularBalloons", 0.4, galleryPhoto(95)),
      item("heliumBalloons", 3, galleryPhoto(199)),
      item("foilBalloons", 7, galleryPhoto(183)),
      item("boboM", 15, galleryPhoto(142)),
      item("boboL", 20, galleryPhoto(198)),
      item("boboXl", 30, galleryPhoto(64)),
    ],
  },
  {
    id: "wood",
    titleKey: "gallery.blocks.wood",
    galleryId: "wood",
    items: [size("S", 2, 82), size("M", 10, 66), size("L", 18, 78)],
    note: { labelKey: "prices.notes.woodXl", priceKey: "prices.byAgreement" },
  },
  {
    id: "sweets",
    titleKey: "gallery.blocks.sweets",
    galleryId: "sweets",
    items: [size("S", 15, 27), size("M", 25, 41), size("L", 35, 7), size("XL", 50, 3)],
  },
  {
    id: "services",
    titleKey: "prices.blocks.services",
    chipKey: "prices.chips.services",
    items: [
      item("customText", 5, galleryPhoto(129)),
      item("ribbonPrint", 10, galleryPhoto(190), "plus"),
      item("cards", 1, galleryPhoto(83)),
      item("giftBags", 2, galleryPhoto(179)),
      item("decoration", 2, galleryPhoto(223)),
      item("wrappingPaper", 2, galleryPhoto(180)),
      item("giftBoxes", 3, galleryPhoto(177)),
      item("giftWrapping", 8, galleryPhoto(182)),
    ],
  },
];
