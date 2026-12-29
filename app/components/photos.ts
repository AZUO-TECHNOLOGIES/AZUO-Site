type Photo = { src: string; alt: string };
/** Every photo is CC0 (public domain), so none needs a credit on the site. The comments say where each came from. */
export const PHOTOS = {
  // commons.wikimedia.org/wiki/File:Terraced_paddy_fields,_Ha_Giang,_Vietnam.jpg
  farm: { src: "/photos/farm.webp", alt: "Flooded rice terraces curving down a valley at sunset" },
  // commons.wikimedia.org/wiki/File:Man_rice_paddy_work.jpg
  paddy: { src: "/photos/paddy.webp", alt: "A farmer in a straw hat working in a green paddy field" },
  // commons.wikimedia.org/wiki/File:Delhi-Nehru-Place-Skyline.jpeg
  city: { src: "/photos/city.webp", alt: "Office towers at Nehru Place, Delhi, under heavy cloud" },
  // commons.wikimedia.org/wiki/File:Reinraum_BBS_Automation_Blaichach.jpg
  factory: { src: "/photos/factory.webp", alt: "A technician in a clean suit beside a white robot arm" },
  // stocksnap.io/photo/surgeon-scrubs-ET9TSSX4H6
  surgery: { src: "/photos/surgery.webp", alt: "A masked surgeon under operating lights" },
  // commons.wikimedia.org/wiki/File:Technician_with_laptop_working_on_server_rack_at_NERSC.jpg
  servers: { src: "/photos/servers.webp", alt: "A technician with a laptop working on a server rack" },
  // stocksnap.io/photo/developer-discuss-OEIJJX36TI
  code: { src: "/photos/code.webp", alt: "Two people going through code on a laptop" },
} satisfies Record<string, Photo>;
