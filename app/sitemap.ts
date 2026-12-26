import { site, projects } from "./data";
export const dynamic = "force-static";
export default function sitemap() {
  return ["", "notes/", ...projects.map((p) => "work/" + p.slug + "/")].map(
    (path) => ({ url: site + "/" + path }),
  );
}
