import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export const isSvg = (src: string): boolean => src.toLowerCase().endsWith(".svg");

/** "9/16" -> "9 / 16" for the CSS aspect-ratio property. */
export const toAspectRatio = (ratio: string): string => ratio.replace("/", " / ");
