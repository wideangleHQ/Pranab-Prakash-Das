import type { CSSProperties, FC, ReactNode } from "react";

export const ScrollStackItem: FC<{
  children?: ReactNode;
  itemClassName?: string;
  style?: CSSProperties;
}>;

declare const ScrollStack: FC<{
  children?: ReactNode;
  className?: string;
  itemDistance?: number;
  itemStackDistance?: number;
  stackPosition?: number | string;
  itemScale?: number;
  baseScale?: number;
  dimAmount?: number;
  blurAmount?: number;
  tiltAmount?: number;
  rotationAmount?: number;
  holdDistance?: number;
  smoothScroll?: boolean;
  snap?: boolean;
  useWindowScroll?: boolean;
  onStackComplete?: () => void;
}>;

export default ScrollStack;
