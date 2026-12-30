import { Look } from "./Look";

/** The officer console, on the products page and on PALKI's own. */
export const PalkiLook = () => (
  <Look src="/smartagri/console.webp" alt="The PALKI officer console, showing today’s cases" name="PALKI" note="This is the real screen, with land details hidden." points={[
    { x: 463, y: 248, zoom: 1.9, title: "Sorted before the officer sits down", text: "“Needs you” holds the cases where the farmer disagrees, the satellite is uncertain or nobody replied." },
    { x: 505, y: 540, zoom: 1.8, title: "Every case says why", text: "Each case carries its reason, like “Farmer disagrees” or “Needs farmer verification”." },
    { x: 973, y: 505, zoom: 2.2, title: "How far the season has got", text: "Here, 4 of 33 cases are decided. This screen replays Kharif 2023." },
    { x: 1092, y: 30, zoom: 2.4, title: "Telugu or English", text: "One switch at the top changes the language." },
  ]} />
);
