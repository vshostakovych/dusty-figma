export const fontFamily = {
  sans: 'Inter, system-ui, -apple-system, sans-serif',
  serif: 'Bitter, Georgia, serif',
} as const;

export const fontWeight = {
  regular: 400,
  medium: 500,
  bold: 700,
  extraBold: 800,
} as const;

export const fontSize = {
  10: 10,
  12: 12,
  14: 14,
  16: 16,
  20: 20,
  24: 24,
  32: 32,
  40: 40,
  48: 48,
  64: 64,
  80: 80,
  96: 96,
} as const;

export const lineHeight = {
  16: 16,
  20: 20,
  22: 22,
  24: 24,
  26: 26,
  30: 30,
  32: 32,
  38: 38,
  55: 55,
  72: 72,
  96: 96,
  112: 112,
} as const;

export const letterSpacing = {
  tighter: -3,
  tight: -2,
  snug: -1.5,
  narrow: -1,
  normal: 0,
  wide: 2,
} as const;

export type TypographyVariant =
  | 'displayXl' | 'displayLg' | 'displayMd' | 'displaySm'
  | 'headlineLg' | 'headlineMd' | 'headlineSm'
  | 'titleLg' | 'titleMd' | 'titleSm' | 'titleXs'
  | 'bodyLg' | 'bodyMd' | 'bodySm'
  | 'uiBodyMd' | 'uiBodySm' | 'uiBodyXs'
  | 'labelLg' | 'labelMd' | 'labelSm'
  | 'captionMd' | 'captionSm'
  | 'eyebrowMd' | 'eyebrowSm'
  | 'quoteLg' | 'quoteMd'
  | 'metricXl' | 'metricLg' | 'metricMd' | 'metricSm'
  | 'legalSm'
  | 'buttonLg' | 'buttonMd' | 'buttonSm';

export interface TypographyStyle {
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  lineHeight: number;
  letterSpacing: number;
}

export const typographyScale: Record<TypographyVariant, TypographyStyle> = {
  displayXl:  { fontFamily: fontFamily.sans, fontSize: 96, fontWeight: 800, lineHeight: 112, letterSpacing: -3 },
  displayLg:  { fontFamily: fontFamily.sans, fontSize: 80, fontWeight: 800, lineHeight: 96,  letterSpacing: -2 },
  displayMd:  { fontFamily: fontFamily.sans, fontSize: 64, fontWeight: 800, lineHeight: 72,  letterSpacing: -2 },
  displaySm:  { fontFamily: fontFamily.sans, fontSize: 48, fontWeight: 700, lineHeight: 55,  letterSpacing: -1.5 },
  headlineLg: { fontFamily: fontFamily.sans, fontSize: 40, fontWeight: 700, lineHeight: 55,  letterSpacing: -1.5 },
  headlineMd: { fontFamily: fontFamily.sans, fontSize: 32, fontWeight: 700, lineHeight: 38,  letterSpacing: -1 },
  headlineSm: { fontFamily: fontFamily.sans, fontSize: 24, fontWeight: 700, lineHeight: 32,  letterSpacing: -1 },
  titleLg:    { fontFamily: fontFamily.sans, fontSize: 20, fontWeight: 700, lineHeight: 26,  letterSpacing: -1 },
  titleMd:    { fontFamily: fontFamily.sans, fontSize: 16, fontWeight: 700, lineHeight: 24,  letterSpacing: -1 },
  titleSm:    { fontFamily: fontFamily.sans, fontSize: 14, fontWeight: 700, lineHeight: 22,  letterSpacing: -1 },
  titleXs:    { fontFamily: fontFamily.sans, fontSize: 12, fontWeight: 700, lineHeight: 20,  letterSpacing: -1 },
  bodyLg:     { fontFamily: fontFamily.sans, fontSize: 20, fontWeight: 400, lineHeight: 30,  letterSpacing: -1 },
  bodyMd:     { fontFamily: fontFamily.sans, fontSize: 16, fontWeight: 400, lineHeight: 26,  letterSpacing: -1 },
  bodySm:     { fontFamily: fontFamily.sans, fontSize: 14, fontWeight: 400, lineHeight: 24,  letterSpacing: -1 },
  uiBodyMd:   { fontFamily: fontFamily.sans, fontSize: 16, fontWeight: 400, lineHeight: 24,  letterSpacing: -1 },
  uiBodySm:   { fontFamily: fontFamily.sans, fontSize: 14, fontWeight: 400, lineHeight: 22,  letterSpacing: -1 },
  uiBodyXs:   { fontFamily: fontFamily.sans, fontSize: 12, fontWeight: 400, lineHeight: 20,  letterSpacing: -1 },
  labelLg:    { fontFamily: fontFamily.sans, fontSize: 16, fontWeight: 500, lineHeight: 22,  letterSpacing: -1 },
  labelMd:    { fontFamily: fontFamily.sans, fontSize: 14, fontWeight: 500, lineHeight: 22,  letterSpacing: -1 },
  labelSm:    { fontFamily: fontFamily.sans, fontSize: 12, fontWeight: 500, lineHeight: 20,  letterSpacing: -1 },
  captionMd:  { fontFamily: fontFamily.sans, fontSize: 12, fontWeight: 400, lineHeight: 20,  letterSpacing: -1 },
  captionSm:  { fontFamily: fontFamily.sans, fontSize: 10, fontWeight: 400, lineHeight: 16,  letterSpacing: -1 },
  eyebrowMd:  { fontFamily: fontFamily.sans, fontSize: 12, fontWeight: 500, lineHeight: 20,  letterSpacing: 2 },
  eyebrowSm:  { fontFamily: fontFamily.sans, fontSize: 10, fontWeight: 500, lineHeight: 16,  letterSpacing: 2 },
  quoteLg:    { fontFamily: fontFamily.serif, fontSize: 32, fontWeight: 400, lineHeight: 38, letterSpacing: -1.5 },
  quoteMd:    { fontFamily: fontFamily.serif, fontSize: 24, fontWeight: 400, lineHeight: 30, letterSpacing: -1 },
  metricXl:   { fontFamily: fontFamily.sans, fontSize: 96, fontWeight: 800, lineHeight: 96,  letterSpacing: -3 },
  metricLg:   { fontFamily: fontFamily.sans, fontSize: 64, fontWeight: 800, lineHeight: 72,  letterSpacing: -3 },
  metricMd:   { fontFamily: fontFamily.sans, fontSize: 48, fontWeight: 700, lineHeight: 55,  letterSpacing: -2 },
  metricSm:   { fontFamily: fontFamily.sans, fontSize: 32, fontWeight: 700, lineHeight: 38,  letterSpacing: -1.5 },
  legalSm:    { fontFamily: fontFamily.sans, fontSize: 10, fontWeight: 400, lineHeight: 16,  letterSpacing: -1 },
  buttonLg:   { fontFamily: fontFamily.sans, fontSize: 16, fontWeight: 600, lineHeight: 24,  letterSpacing: -1 },
  buttonMd:   { fontFamily: fontFamily.sans, fontSize: 14, fontWeight: 600, lineHeight: 22,  letterSpacing: -1 },
  buttonSm:   { fontFamily: fontFamily.sans, fontSize: 12, fontWeight: 600, lineHeight: 20,  letterSpacing: -1 },
};
