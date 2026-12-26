import type { ComponentProps } from "react";
import { base } from "../app/data";

// Use the exported HTML even when the host cannot serve Next route segments.
export default function Link({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  return <a href={base + href} {...props} />;
}
