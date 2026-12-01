/* global __dirname, describe, test, expect */
// Guards app.json: launcher and store icons must be square PNGs. Expo's
// config schema requires it (expo-doctor fails otherwise), and a non-square
// adaptive-icon foreground gets cropped, cutting off the mascot.
const fs = require('node:fs');
const path = require('node:path');

const { expo } = require('./app.json');

function pngSize(relative) {
  const bytes = fs.readFileSync(path.join(__dirname, relative));
  expect(bytes.subarray(0, 8)).toEqual(
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  );
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

describe('app.json icons', () => {
  const icons = {
    icon: expo.icon,
    'android.adaptiveIcon.foregroundImage':
      expo.android?.adaptiveIcon?.foregroundImage,
    'web.favicon': expo.web?.favicon,
  };

  for (const [field, file] of Object.entries(icons)) {
    if (!file) continue;
    test(`${field} (${file}) is a square PNG`, () => {
      const { width, height } = pngSize(file);
      expect(`${width}x${height}`).toBe(`${width}x${width}`);
    });
  }
});
