import type { StaticImageData } from "next/image";

import seniorWelfare from "@/assets/Images/areas of public contribution/1.png";
import farmers from "@/assets/Images/areas of public contribution/2.jpg";
import heritage from "@/assets/Images/areas of public contribution/4.jpg";
import health from "@/assets/Images/areas of public contribution/3.jpg";
import statewide from "@/assets/Images/Leadership Beyond the Legislature/1.png";
import stateLevel from "@/assets/Images/Leadership Beyond the Legislature/2.png";
import districts from "@/assets/Images/Leadership Beyond the Legislature/3.png";
import communication from "@/assets/Images/Leadership Beyond the Legislature/4.png";
import appointment from "@/assets/Images/reponsibilities in goverment/1.jpg";
import power from "@/assets/Images/reponsibilities in goverment/2.jpg";
import technology from "@/assets/Images/reponsibilities in goverment/3.jpg";
import meeting from "@/assets/Images/reponsibilities in goverment/4.png";
import record2017 from "@/assets/Images/reponsibilities in goverment/5.png";

/**
 * Files in `src/assets/Images`, by media asset ID. Kept apart from the registry
 * because `npm test` runs that in plain Node, which cannot import images.
 */
export const photographs: Record<string, StaticImageData | undefined> = {
  "role-2014-appointment-photo": appointment,
  "role-2014-power-photo": power,
  "role-2014-it-photo": technology,
  "role-2015-development-photo": meeting,
  "role-2017-record-photo": record2017,
  "contribution-senior-welfare-photo": seniorWelfare,
  "contribution-farmers-photo": farmers,
  "contribution-community-health-photo": health,
  "contribution-heritage-photo": heritage,
  "leadership-org-01-photo": statewide,
  "leadership-org-02-photo": districts,
  "leadership-org-03-photo": stateLevel,
  "leadership-org-04-photo": communication,
};
