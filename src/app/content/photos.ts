export type Photo = { src: string; alt: string; caption: string };

// Your portrait. It shows on the ID badge and first in the camera. Save it as public/photos/me.jpg,
// then change null to: { src: "/photos/me.jpg", alt: "Tatiana Lopez smiling", caption: "Me" }
export const portrait: Photo | null = null;

// Photos for the camera. Save them in public/photos, then add one line for each:
// { src: "/photos/lake.jpg", alt: "Lake Michigan at sunset", caption: "Sunset by the lake" },
export const photos: Photo[] = [];
