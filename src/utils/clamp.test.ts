import { clamp } from '@/utils/clamp';

test('returns value inside range', () => expect(clamp(5, 0, 10)).toBe(5));
test('raises to min', () => expect(clamp(-3, 0, 10)).toBe(0));
test('lowers to max', () => expect(clamp(14, 0, 10)).toBe(10));
test('keeps the bounds themselves', () => {
  expect(clamp(0, 0, 10)).toBe(0);
  expect(clamp(10, 0, 10)).toBe(10);
});
test('throws RangeError when min > max', () =>
  expect(() => clamp(1, 10, 0)).toThrow(RangeError));
