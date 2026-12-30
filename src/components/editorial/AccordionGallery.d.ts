import type { FC } from "react";

export interface AccordionGalleryItem {
  image: string;
  srcSet?: string;
  sizes?: string;
  label?: string;
  link?: string;
  alt?: string;
  year?: string;
  designation?: string;
  description?: string;
}

declare const AccordionGallery: FC<{
  items?: AccordionGalleryItem[];
  defaultIndex?: number;
  accentColor?: string;
  overlayColor?: string;
  textColor?: string;
  grayscale?: boolean;
  showLabels?: boolean;
  duration?: number;
  ease?: string;
  parallax?: number;
  tilt?: number;
  stagger?: number;
  trigger?: "hover" | "click";
  height?: number | string;
  gap?: number;
  radius?: number;
  expandRatio?: number;
  orientation?: "horizontal" | "vertical";
  className?: string;
}>;

export default AccordionGallery;
