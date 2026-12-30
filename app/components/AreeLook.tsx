import { Look } from "./Look";

/** The AREE dashboard, on the products page and on AREE's own. */
export const AreeLook = () => (
  <Look src="/aree.webp" alt="The AREE dashboard: a map of Delhi-NCR stations beside the current GRAP stage" name="AREE" points={[
    { x: 470, y: 73, zoom: 2, title: "Critical stations come up top", text: "The bar names the station, its AQI and its stage. This one read 431." },
    { x: 500, y: 360, zoom: 1.9, title: "Every station on one map", text: "108 stations across Delhi-NCR, coloured by how bad the air is." },
    { x: 990, y: 330, zoom: 2, title: "Readings become a stage", text: "The highest GRAP stage any station has reached. It’s AREE’s reading, not an official order." },
    { x: 1015, y: 680, zoom: 2.1, title: "Can you trust the data?", text: "Each source shows its own state, so a missing one is plain to see." },
  ]} />
);
