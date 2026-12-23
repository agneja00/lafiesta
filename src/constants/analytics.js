export const GA_ID = import.meta.env.VITE_GA_ID ?? "";
export const GOOGLE_ADS_ID = import.meta.env.VITE_GOOGLE_ADS_ID ?? "";
export const META_PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID ?? "";

export const HAS_ANALYTICS = Boolean(GA_ID);
export const HAS_MARKETING = Boolean(GOOGLE_ADS_ID || META_PIXEL_ID);
export const HAS_TRACKING = HAS_ANALYTICS || HAS_MARKETING;
