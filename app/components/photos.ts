type Photo = { src: string; alt: string; by: string; page: string; licence: string; terms: string };
const CC = "https://creativecommons.org/licenses/";
/** Every photo on the site. The footer credits each one, as its licence asks. */
export const PHOTOS = {
  farm: { src: "/photos/farm.webp", alt: "Terraced paddy fields in a green valley in Arunachal Pradesh", by: "Ashwani Kumar", page: "https://commons.wikimedia.org/w/index.php?curid=49268806", licence: "CC BY-SA 4.0", terms: `${CC}by-sa/4.0/` },
  paddy: { src: "/photos/paddy.webp", alt: "A green paddy field edged with palms in Kerala", by: "Nikhilb239", page: "https://commons.wikimedia.org/w/index.php?curid=18900457", licence: "CC BY-SA 3.0", terms: `${CC}by-sa/3.0/` },
  city: { src: "/photos/city.webp", alt: "Towers around Connaught Place, New Delhi, under an orange haze", by: "Ville Miettinen", page: "https://commons.wikimedia.org/w/index.php?curid=3504476", licence: "CC BY 2.0", terms: `${CC}by/2.0/` },
  factory: { src: "/photos/factory.webp", alt: "An orange robot arm at work in a factory cell", by: "Gkisten", page: "https://commons.wikimedia.org/wiki/File:Ilot_robotis%C3%A9_de_contr%C3%B4le_d%27%C3%A9tanch%C3%A9it%C3%A9.jpg", licence: "CC BY 3.0", terms: `${CC}by/3.0/` },
  surgery: { src: "/photos/surgery.webp", alt: "A masked surgeon looking down under blue light", by: "Tyler Frew MD", page: "https://commons.wikimedia.org/wiki/File:Plastic_Surgeon_Performing_Surgery_in_Operating_Room.jpg", licence: "CC BY-SA 4.0", terms: `${CC}by-sa/4.0/` },
  servers: { src: "/photos/servers.webp", alt: "Two technicians checking cables in a server rack", by: "Daoducquan", page: "https://commons.wikimedia.org/wiki/File:Data_Center_c%E1%BB%A7a_CMC_Telecom_(2).jpg", licence: "CC BY-SA 4.0", terms: `${CC}by-sa/4.0/` },
  code: { src: "/photos/code.webp", alt: "Two people going through code on a laptop", by: "Christina Morillo", page: "https://stocksnap.io/photo/developer-discuss-OEIJJX36TI", licence: "CC0", terms: "https://creativecommons.org/publicdomain/zero/1.0/" },
} satisfies Record<string, Photo>;
