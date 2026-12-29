type Photo = { src: string; alt: string };
/** Every photo on the site. */
export const PHOTOS = {
  farm: { src: "/photos/farm.webp", alt: "Terraced paddy fields in a green valley in Arunachal Pradesh" },
  paddy: { src: "/photos/paddy.webp", alt: "A green paddy field edged with palms in Kerala" },
  city: { src: "/photos/city.webp", alt: "Towers around Connaught Place, New Delhi, under an orange haze" },
  factory: { src: "/photos/factory.webp", alt: "An orange robot arm at work in a factory cell" },
  surgery: { src: "/photos/surgery.webp", alt: "A masked surgeon looking down under blue light" },
  servers: { src: "/photos/servers.webp", alt: "Two technicians checking cables in a server rack" },
  code: { src: "/photos/code.webp", alt: "Two people going through code on a laptop" },
} satisfies Record<string, Photo>;
