/** A code to scan, drawn without asking anybody else's server for it. */
import { plain, spec } from '../../code.mjs';

const CODE = `/** Sizes of the code, with how much fits: data and repair bytes per block. */
const SIZES = [
  { blocks: 1, data: 19, repair: 7 },
  { blocks: 1, data: 34, repair: 10 },
  { blocks: 1, data: 55, repair: 15 },
  { blocks: 1, data: 80, repair: 20 },
  { blocks: 1, data: 108, repair: 26 },
  { blocks: 2, data: 68, repair: 18 },
] as const;

/** Says "repairs a little" and "every second square is flipped". */
const FORMAT = '111011111000100';

/**
 * The squares of a QR code, row by row: \`true\` is dark. Nothing when the text
 * is too long, which is more than about 130 letters.
 */
export function drawCode(text: string): readonly (readonly boolean[])[] | undefined {
  const bytes = [...new TextEncoder().encode(text)];
  const index = SIZES.findIndex(({ blocks, data }) => bytes.length + 2 <= blocks * data);
  if (index < 0) return undefined;
  const squares = new Squares(21 + index * 4);
  squares.fill(toBits(withRepair(bytes, SIZES[index])));
  return squares.rows();
}

class Squares {
  private readonly dark = new Map<string, boolean>();

  constructor(private readonly size: number) {
    const far = size - 7;
    this.drawEye(0, 0);
    this.drawEye(0, far);
    this.drawEye(far, 0);
    if (size > 21) this.drawRings(size - 7, size - 7, 2);
    for (let at = 8; at < size - 8; at++) {
      this.set(6, at, at % 2 === 0);
      this.set(at, 6, at % 2 === 0);
    }
    this.set(size - 8, 8, true);
    [...FORMAT].forEach((bit, at) => {
      const isDark = bit === '1';
      // Once around the first eye, and once split over the other two.
      if (at < 6) this.set(8, at, isDark);
      else if (at < 8) this.set(8, at + 1, isDark);
      else if (at === 8) this.set(7, 8, isDark);
      else this.set(14 - at, 8, isDark);
      if (at < 7) this.set(size - 1 - at, 8, isDark);
      else this.set(8, size - 15 + at, isDark);
    });
  }

  /** Up and down in pairs of columns, from the last corner. */
  fill(bits: readonly boolean[]): void {
    let next = 0;
    for (let pair = 0, right = this.size - 1; right > 0; pair++, right -= 2) {
      if (right === 6) right--;
      for (let step = 0; step < this.size; step++) {
        const row = pair % 2 ? step : this.size - 1 - step;
        for (const column of [right, right - 1]) {
          if (this.dark.has(\`\${row},\${column}\`)) continue;
          const isFlipped = (row + column) % 2 === 0;
          this.set(row, column, (bits[next++] ?? false) !== isFlipped);
        }
      }
    }
  }

  rows(): readonly (readonly boolean[])[] {
    const all = Array.from({ length: this.size }, (_, at) => at);
    return all.map((row) => all.map((column) => this.dark.get(\`\${row},\${column}\`) ?? false));
  }

  private set(row: number, column: number, isDark: boolean): void {
    this.dark.set(\`\${row},\${column}\`, isDark);
  }

  /** One of the three large corners, with a light edge around it. */
  private drawEye(top: number, left: number): void {
    this.drawRings(top + 3, left + 3, 4);
  }

  /** Squares around a point: dark in the middle, then light and dark in turn. */
  private drawRings(row: number, column: number, radius: number): void {
    for (let down = -radius; down <= radius; down++) {
      for (let across = -radius; across <= radius; across++) {
        const [y, x] = [row + down, column + across];
        if (y < 0 || x < 0 || y >= this.size || x >= this.size) continue;
        const ring = Math.max(Math.abs(down), Math.abs(across));
        this.set(y, x, radius === 2 ? ring !== 1 : ring !== 2 && ring !== 4);
      }
    }
  }
}

/** The text with its length in front, filled up, and what repairs it behind. */
function withRepair(
  text: readonly number[],
  { blocks, data, repair }: (typeof SIZES)[number],
): readonly number[] {
  // Four bits say "bytes", so everything after them moves by half a byte.
  const halves = [4, text.length >> 4, text.length & 15, ...text.flatMap((byte) => [byte >> 4, byte & 15]), 0];
  const bytes = Array.from({ length: halves.length / 2 }, (_, at) => halves[at * 2] * 16 + halves[at * 2 + 1]);
  while (bytes.length < blocks * data) {
    bytes.push((bytes.length - text.length) % 2 ? 0x11 : 0xec);
  }
  const parts = Array.from({ length: blocks }, (_, at) => bytes.slice(at * data, (at + 1) * data));
  const repairs = parts.map((part) => repairOf(part, repair));
  return [...takeTurns(parts), ...takeTurns(repairs)];
}

const takeTurns = (parts: readonly (readonly number[])[]) =>
  parts[0].flatMap((_, at) => parts.map((part) => part[at]));

const toBits = (bytes: readonly number[]) =>
  bytes.flatMap((byte) => [7, 6, 5, 4, 3, 2, 1, 0].map((bit) => ((byte >> bit) & 1) === 1));

/** What is left of the data after dividing it by the usual polynomial. */
function repairOf(data: readonly number[], length: number): readonly number[] {
  let divisor: readonly number[] = [1];
  for (let at = 0, root = 1; at < length; at++, root = times(root, 2)) {
    divisor = [...divisor, 0].map((value, place) => value ^ times(divisor[place - 1] ?? 0, root));
  }
  const left = [...data, ...Array.from({ length }, () => 0)];
  data.forEach((_, at) => {
    const factor = left[at];
    divisor.forEach((value, place) => (left[at + place] ^= times(value, factor)));
  });
  return left.slice(data.length);
}

/** Multiplies two bytes the way codes do, so the result is a byte again. */
function times(one: number, other: number): number {
  let result = 0;
  for (let bit = 7; bit >= 0; bit--) {
    result = (result << 1) ^ (result > 127 ? 0x11d : 0);
    if ((other >> bit) & 1) result ^= one;
  }
  return result;
}
`;

const SPEC = `describe(drawCode, () => {
  it('grows with the text', () => {
    expect(drawCode('short')).toHaveLength(21);
    expect(drawCode('https://market.example/wheels/listing/details/demo:1')).toHaveLength(29);
  });

  it('has an eye in three of its corners', () => {
    const [top] = drawCode('short') ?? [];

    expect(top.map((isDark) => (isDark ? '#' : '.')).join('')).toMatch(/^#######\\..{5}\\.#######$/);
  });

  it('is nothing for a text that doesn’t fit', () => {
    expect(drawCode('x'.repeat(140))).toBeUndefined();
  });
});
`;

export const codeParts = (name) => [
  plain(name, CODE, { isPrivate: true }),
  spec(name, SPEC),
];
