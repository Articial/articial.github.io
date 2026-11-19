import type { MetadataRoute } from "next";
import { projects } from "./work/projects";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://articial.me/" },
    ...projects.map(({ slug }) => ({ url: `https://articial.me/work/${slug}/` })),
  ];
}
