export type Photo = { src: string; alt: string; caption: string };

// Your portrait. It shows on the ID badge and first in the camera.
export const portrait: Photo | null = {
  src: "/photos/me.webp",
  alt: "Tatiana Lopez smiling outdoors",
  caption: "It's me!",
};

// More photos for the camera, in the order people see them.
// 1. Put your pictures in the photo-originals folder.
// 2. Run: npm run photos
// 3. The new photos appear at the end of this list. Write their words, and move lines to reorder them.
//    "alt" describes the picture for people who can't see it. "caption" shows on the camera's screen.
export const photos: Photo[] = [
  { src: "/photos/543e76fd-ac6b-4577-8252-f6573d1a8049-1-105-c.webp", alt: "Tatiana and friends smiling in a packed lecture hall", caption: "My group and I at our hackathon" },
  { src: "/photos/6e371405-3914-4620-aa31-8cc94f8ebb52-1-105-c.webp", alt: "Stormy evening over the Chicago River, with lit-up boats and towers", caption: "View from my internship at HERE Technologies" },
  { src: "/photos/7d703bcb-36ae-4306-bac4-ae190ce48af8-1-105-c.webp", alt: "Tatiana and three teammates on a red carpet with balloons, a popcorn prop and a clapperboard", caption: "Ready, set, hackathon!" },
  { src: "/photos/c3983157-f801-4ece-8bd4-44cf32174561-1-105-c.webp", alt: "A life-size skeleton of the Pokémon Aurorus in front of a glowing blue ice cave", caption: "Pokémon Fossil Museum (it was so fun)" },
  { src: "/photos/dc7503c8-14de-4b80-acfc-021702631ab2-1-105-c.webp", alt: "Snow falling on UIC's campus, with its red sign and glowing street lamps", caption: "First snowfall at UIC" },
];
