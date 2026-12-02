import { destinations as original } from "./destinations.js";
import { malaysia, vietnam } from "./malaysia-vietnam.js";
import { thailand } from "./thailand.js";
import { indonesia } from "./indonesia.js";
import { philippines, cambodia, singapore } from "./philippines-cambodia-singapore.js";
import { thailandVisuals } from "./visual-thailand.js";
import { myVnVisuals } from "./visual-my-vn.js";
import { phKhSgVisuals } from "./visual-ph-kh-sg.js";
import { indonesiaWorldVisuals } from "./visual-indonesia-world.js";

const [phuket, boracay, bali, ...otherRegions] = original;
const [semporna, kotaKinabalu, ...otherMalaysia] = malaysia;
const visuals = { ...thailandVisuals, ...myVnVisuals, ...phKhSgVisuals, ...indonesiaWorldVisuals };

export const destinations = [
  semporna, kotaKinabalu, phuket, boracay, bali,
  ...otherMalaysia, ...thailand, ...vietnam, ...indonesia,
  ...philippines, ...cambodia, ...singapore,
  ...otherRegions,
].map((destination) => ({ ...destination, visual: visuals[destination.id] }));
