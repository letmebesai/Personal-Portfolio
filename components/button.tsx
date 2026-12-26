import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import type { ComponentProps } from "react";
const variants = cva(
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 min-h-12 font-bold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-accent text-basebg hover:opacity-85",
        outline: "border border-line hover:text-accent bg-basebg",
      },
    },
  },
);
export function Button({
  asChild,
  variant = "default",
  ...props
}: ComponentProps<"button"> & {
  asChild?: boolean;
  variant?: "default" | "outline";
}) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={variants({ variant })} {...props} />;
}
