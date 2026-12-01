import { colors, painRamp } from '@/theme';

/** Hue in degrees (0–360) and HSL saturation (0–1) of a #RRGGBB[AA] colour. */
function hueAndSaturation(hex: string) {
  const match =
    /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})(?:[0-9a-f]{2})?$/i.exec(hex);
  if (!match) throw new Error(`not a hex colour: ${hex}`);
  const [r, g, b] = match.slice(1, 4).map((pair) => parseInt(pair, 16) / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const chroma = max - min;
  const lightness = (max + min) / 2;
  const saturation =
    chroma === 0 ? 0 : chroma / (1 - Math.abs(2 * lightness - 1));
  let hue = 0;
  if (chroma !== 0) {
    if (max === r) hue = 60 * (((g - b) / chroma + 6) % 6);
    else if (max === g) hue = 60 * ((b - r) / chroma + 2);
    else hue = 60 * ((r - g) / chroma + 4);
  }
  return { hue, saturation };
}

/** Red band: hue in [340°, 360°] ∪ [0°, 10°] with saturation above 0.35 (catches crimson and cherry). */
function isRed(hex: string) {
  const { hue, saturation } = hueAndSaturation(hex);
  return saturation > 0.35 && (hue >= 340 || hue <= 10);
}

describe('painRamp', () => {
  test('has one colour per pain score, 0 to 10', () => {
    expect(painRamp).toHaveLength(11);
  });

  test('runs from mint-50 at 0 to teal-700 at 10', () => {
    expect(painRamp[0]).toBe(colors.mint50);
    expect(painRamp[10]).toBe(colors.teal700);
  });

  test('uses only theme colours', () => {
    const palette: string[] = Object.values(colors);
    for (const colour of painRamp) expect(palette).toContain(colour);
  });
});

describe('no red in the theme', () => {
  test('the guard flags red and passes warm non-reds', () => {
    expect(isRed('#FF0000')).toBe(true);
    expect(isRed('#CC3333')).toBe(true);
    expect(isRed('#DC143C')).toBe(true); // crimson, about 348°
    expect(isRed('#D2042D')).toBe(true); // cherry, about 347°
    expect(isRed('#FDA185')).toBe(false); // coral-400, about 14°
    expect(isRed('#F3E9E9')).toBe(false); // red hue, too grey to read as red
  });

  test('no colour falls in the red hue band', () => {
    const offenders = Object.entries(colors)
      .filter(([, hex]) => isRed(hex))
      .map(([name, hex]) => {
        const { hue, saturation } = hueAndSaturation(hex);
        return `${name} ${hex} is red (hue ${hue.toFixed(1)}°, saturation ${saturation.toFixed(2)})`;
      });
    expect(offenders).toEqual([]);
  });
});
