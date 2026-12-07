import type { HTMLAttributes } from "react";

interface MarqueeAttributes extends HTMLAttributes<HTMLElement> {
  behavior?: "scroll" | "slide" | "alternate";
  direction?: "left" | "right" | "up" | "down";
  loop?: number;
  scrollamount?: number | string;
  scrolldelay?: number | string;
  truespeed?: boolean;
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      marquee: MarqueeAttributes;
    }
  }
}
