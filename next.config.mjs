import mdx from "@next/mdx";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export default mdx()({
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  pageExtensions: ["tsx", "ts", "mdx"],
  devIndicators: false,
});
