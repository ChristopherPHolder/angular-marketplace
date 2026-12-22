/** The kinds of barcode on products, by how many digits they have. */
const KINDS: Readonly<Record<number, string>> = {
  8: 'EAN-8',
  12: 'UPC-A',
  13: 'EAN-13',
  14: 'ITF-14',
};

/** Only the digits, if there are as many as a barcode has. They can still be wrong. */
export function readBarcode(value: unknown): string | undefined {
  const written = typeof value === 'number' ? String(value) : textIn(value);
  const digits = written?.replace(/[\s-]/g, '');
  return digits && /^\d+$/.test(digits) && digits.length in KINDS
    ? digits
    : undefined;
}

export function kindOfBarcode(digits: string): string {
  return KINDS[digits.length];
}

/** The last digit follows from the others, which finds nearly every typing mistake. */
export function hasRightCheckDigit(digits: string): boolean {
  const sum = [...digits]
    .reverse()
    .reduce(
      (sum, digit, index) => sum + Number(digit) * (index % 2 ? 3 : 1),
      0,
    );
  return sum % 10 === 0;
}

/** Seven stripes per digit: L, and its mirror images G and R. */
const LEFT = [
  '0001101',
  '0011001',
  '0010011',
  '0111101',
  '0100011',
  '0110001',
  '0101111',
  '0111011',
  '0110111',
  '0001011',
];
/** The first of 13 digits isn't drawn. It shows in which others are mirrored. */
const FIRST = [
  'LLLLLL',
  'LLGLGG',
  'LLGGLG',
  'LLGGGL',
  'LGLLGG',
  'LGGLLG',
  'LGGGLL',
  'LGLGLG',
  'LGLGGL',
  'LGGLGL',
];

/** The stripes from left to right, 1 for black. Only for codes on things in shops. */
export function stripesOf(code: string): string | undefined {
  const digits = code.length === 12 ? `0${code}` : code;
  if (digits.length !== 13 && digits.length !== 8) return undefined;
  const drawn = digits.length === 13 ? digits.slice(1) : digits;
  const mirrored = digits.length === 13 ? FIRST[Number(digits[0])] : 'LLLL';
  const half = drawn.length / 2;
  const right = (digit: string) =>
    LEFT[Number(digit)].replace(/./g, (stripe) => (stripe === '1' ? '0' : '1'));
  const left = (digit: string, index: number) =>
    mirrored[index] === 'L'
      ? LEFT[Number(digit)]
      : [...right(digit)].reverse().join('');
  return [
    '101',
    ...Array.from(drawn.slice(0, half), left),
    '01010',
    ...Array.from(drawn.slice(half), right),
    '101',
  ].join('');
}

/** For new ones, which have to be right. */
export function readChecked(value: unknown): string | undefined {
  const digits = readBarcode(value);
  return digits && hasRightCheckDigit(digits) ? digits : undefined;
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}
