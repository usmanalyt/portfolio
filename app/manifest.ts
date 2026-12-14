import type { MetadataRoute } from "next";
import { PROFILE } from "@/lib/portfolio-data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PROFILE.fullName} — ${PROFILE.title}`,
    short_name: PROFILE.shortName,
    description: PROFILE.about,
    start_url: "/",
    display: "standalone",
    background_color: "#0A0A0B",
    theme_color: "#0A0A0B",
  };
}
