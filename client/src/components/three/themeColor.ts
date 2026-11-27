import { Color } from 'three';

/** Read a hex design token from CSS so WebGL scenes stay in sync with the theme. */
export function themeColor(variable: string, fallback: string): Color {
  const raw =
    typeof window === 'undefined'
      ? ''
      : window.getComputedStyle(document.documentElement).getPropertyValue(variable).trim();

  return new Color(raw || fallback).convertLinearToSRGB();
}
