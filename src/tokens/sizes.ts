export const space = {
  0: 0,
  50: 2,
  100: 4,
  150: 6,
  200: 8,
  300: 12,
  400: 16,
  600: 24,
  800: 32,
  1200: 48,
  1600: 64,
  2400: 96,
  4000: 160,
} as const;

export const radius = {
  none: 0,
  s: 4,
  m: 8,
  l: 12,
  xl: 16,
  full: 9999,
} as const;

export const stroke = {
  border: 1,
  border75: 0.75,
  border150: 1.5,
  border200: 2,
  border300: 3,
  focusRing: 2,
} as const;

export const iconSize = {
  small: 24,
  medium: 32,
  large: 40,
} as const;

export const blur = {
  default: 4,
} as const;

export const depth = {
  0: 0,
  25: 1,
  100: 4,
  200: 8,
  400: 16,
  800: 32,
  1200: 48,
} as const;
