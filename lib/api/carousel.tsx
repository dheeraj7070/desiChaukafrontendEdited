import { Banner } from "@/types/banner";

import { publicRequestEnvelope } from "../envelope";

export async function getCarouselImage() {
  console.log("Call for image");

  const res = await publicRequestEnvelope<Banner[]>("/banner");
  return res;
}
