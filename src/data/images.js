// Media rules: images live in public/assets/N.jpeg (N up to 171), videos in public/assets/N.mp4 (1-4).
// Images 1, 2, 3 and 9 are never used anywhere on the site.
export const BLOCKED = [1, 2, 3, 9];
export const MAX_IMAGE = 171;
export const GALLERY = Array.from({ length: MAX_IMAGE }, (_, i) => i + 1).filter((n) => !BLOCKED.includes(n));
export const img = (n) => `/assets/${n}.jpeg`;
export const video = (n) => `/assets/${n}.mp4`;
export const HERO_IMG = 5; // main portrait used on Home / About / Mathrusadanam
export const VIDEOS = [1, 2, 3, 4];
