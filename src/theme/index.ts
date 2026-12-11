import { colors } from './tokens';

export * from './tokens';

/**
 * Pain score 0–10 → colour, from the Pebble design system. Pain is shown by
 * size and depth along this sage-to-teal ramp, never by hue.
 */
export const painRamp: readonly string[] = [
  colors.mint50,
  colors.mint100,
  colors.mint200,
  colors.sage250,
  colors.sage300,
  colors.sage350,
  colors.sage400,
  colors.sage450,
  colors.teal500,
  colors.teal600,
  colors.teal700,
];
