import { exactFilter, settings, typedInput } from '../surfaces.mjs';

const serialNumber = {
  type: 'string',
  model: `
/** In capitals and without the spaces people add to read it: \`ab 12-34\` is \`AB12-34\`. */
export function readSerialNumber(value: unknown): string | undefined {
  const written = typeof value === 'number' ? String(value) : textIn(value);
  const number = written?.replace(/\\s/g, '').toUpperCase();
  return number && /^[A-Z\\d][A-Z\\d./-]*$/.test(number) ? number : undefined;
}`,
  pipes: {
    masked: {
      doc: 'Only the end, so nobody can copy it for a fake: "•••• 1234".',
      code: 'return maskAllButLast(value);',
    },
  },
  display: {
    doc: 'On the page of a listing. Shown only when asked for, as fakes copy real numbers.',
    template: `
@if (value(); as number) {
  <code>{{ isShown() ? number : (number | masked) }}</code>
  <button dsButton type="button" variant="ghost" size="small" [attr.aria-pressed]="isShown()" (click)="isShown.set(!isShown())">
    {{ (isShown() ? 'Hide' : 'Show') | text }}
  </button>
}`,
    styles: `
code { font-size: 1em; overflow-wrap: anywhere; }`,
    members: `
  protected readonly isShown = signal(false);`,
  },
  cardLabel: 'value() | masked',
  filter: exactFilter({
    inputmode: 'text',
    clean: 'readSerialNumber(typed)',
    typed: 'ab 12-34',
    found: 'AB12-34',
    hint: 'The whole number',
  }),
  formInput: typedInput({
    attributes:
      'autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="done"',
    read: 'readSerialNumber(text)',
    problem: 'Only letters, numbers, dots, slashes and dashes',
    after: `
<p class="help">{{ 'Buyers only see the last characters until they ask' | text }}</p>`,
    styles: `
input { font-family: monospace; }
.help { color: var(--color-text-muted); font-size: 0.875em; }`,
  }),
  comparisonCell: 'value() | masked',
  tableCell: {
    template: '<code>{{ value() | masked }}</code>',
    styles: `
:host { white-space: nowrap; }`,
  },
  settings: settings({ filter: 'list' }),
  shows: [
    ['ab 12-3456', '•••• 3456 Show'],
    [20260412, '•••• 0412 Show'],
  ],
  hides: ['', '???', null, ['A1']],
  short: [
    ['CardLabel', 'AB12-3456', '•••• 3456'],
    ['TableCell', 'AB12-3456', '•••• 3456'],
    ['ComparisonCell', 'AB12-3456', '•••• 3456'],
  ],
  tests: [
    [
      'shows the whole number when somebody asks',
      `
  const { read } = show($Display, 'AB12-3456');

  await userEvent.click(await screen.findByRole('button', { name: 'Show' }));

  await expect.poll(read).toBe('AB12-3456 Hide');`,
    ],
    [
      'cleans up while people type, and says what cannot be in it',
      `
  const changed = edit($FormInput);
  const field = await screen.findByRole('textbox');

  await userEvent.type(field, 'ab 12');
  expect(changed).toHaveBeenLastCalledWith('AB12');

  await userEvent.type(field, '#');
  await userEvent.tab();
  await screen.findByRole('alert');
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
    ],
  ],
};

const barcode = {
  type: 'string',
  model: `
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
  const digits = written?.replace(/[\\s-]/g, '');
  return digits && /^\\d+$/.test(digits) && digits.length in KINDS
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
    .reduce((sum, digit, index) => sum + Number(digit) * (index % 2 ? 3 : 1), 0);
  return sum % 10 === 0;
}

/** Seven stripes per digit: L, and its mirror images G and R. */
const LEFT = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'];
/** The first of 13 digits isn't drawn. It shows in which others are mirrored. */
const FIRST = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'];

/** The stripes from left to right, 1 for black. Only for codes on things in shops. */
export function stripesOf(code: string): string | undefined {
  const digits = code.length === 12 ? \`0\${code}\` : code;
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
}`,
  extra: {
    'barcode-stripes/barcode-stripes.ts': `
import { Component, computed, input } from '@angular/core';
import { stripesOf } from '../barcode';

/** Draws a barcode that scanners can read, black on white in every theme. */
@Component({
  selector: 'field-barcode-stripes',
  template: \`
    @if (stripes(); as stripes) {
      <svg [attr.viewBox]="'-9 0 ' + (stripes.length + 18) + ' 50'" preserveAspectRatio="none" aria-hidden="true">
        <path [attr.d]="path()" />
      </svg>
    }
  \`,
  styles: \`
    /* A scanner needs real black on real white, whatever the theme. */
    svg {
      display: block;
      inline-size: 200px;
      max-inline-size: 100%;
      block-size: 72px;
      background: white;
      fill: black;
    }
  \`,
})
export class BarcodeStripes {
  readonly digits = input.required<string>();

  protected readonly stripes = computed(() => stripesOf(this.digits()));
  protected readonly path = computed(() =>
    Array.from(this.stripes() ?? '', (stripe, index) =>
      stripe === '1' ? \`M\${index} 0h1v50h-1z\` : '',
    ).join(''),
  );
}`,
  },
  parts: {
    'field-barcode-stripes': [
      'BarcodeStripes',
      '../barcode-stripes/barcode-stripes',
    ],
  },
  display: {
    template: `
@if (value(); as digits) {
  @if (isRight()) {
    <field-barcode-stripes [digits]="digits" />
  }
  <code>{{ digits }}</code>
  <span class="kind">{{ kind() }}</span>
  @if (!isRight()) {
    <ds-badge tone="warning">{{ 'There is a mistake in it' | text }}</ds-badge>
  }
}`,
    styles: `
.kind { margin-inline: calc(var(--space) * 2); color: var(--color-text-muted); }`,
    members: `
  protected readonly isRight = computed(() =>
    hasRightCheckDigit(this.value() ?? ''),
  );
  protected readonly kind = computed(() => kindOfBarcode(this.value() ?? ''));`,
  },
  cardLabel: 'value()',
  filter: exactFilter({
    inputmode: 'numeric',
    clean: 'readBarcode(typed)',
    typed: '4006381 333931',
    found: '4006381333931',
    hint: 'All the digits under the stripes',
  }),
  formInput: typedInput({
    attributes: 'inputmode="numeric" autocomplete="off" enterkeyhint="done"',
    read: 'readChecked(text)',
    problems: `
    readBarcode(this.typed())
      ? 'One of the digits is wrong'
      : 'A barcode has 8, 12, 13 or 14 digits'`,
    members: `
  protected readonly kind = computed(() => {
    const digits = this.value();
    return digits && kindOfBarcode(digits);
  });`,
    after: `
@if (kind(); as kind) {
  <p class="kind">{{ kind }}</p>
}`,
    styles: `
.kind { color: var(--color-success); }`,
  }),
  comparisonCell: {
    template: '<code>{{ value() }}</code>',
  },
  tableCell: {
    template: `
<code>{{ value() }}</code>
@if (isWrong()) {
  <ds-icon name="warning" [label]="'There is a mistake in it' | text" />
}`,
    styles: `
:host { white-space: nowrap; }
ds-icon { color: var(--color-warning); }`,
    members: `
  protected readonly isWrong = computed(() => {
    const digits = this.value();
    return digits !== undefined && !hasRightCheckDigit(digits);
  });`,
  },
  settings: settings({ filter: 'list' }),
  shows: [
    ['4006381333931', '4006381333931EAN-13'],
    [' 036000 291452 ', '036000291452UPC-A'],
    ['4006381333932', '4006381333932EAN-13There is a mistake in it'],
  ],
  hides: ['12345', 'EAN 4006381333931', '', null, ['4006381333931']],
  short: [
    ['CardLabel', '4006381333931', '4006381333931'],
    ['TableCell', 96385074, '96385074'],
    ['ComparisonCell', '96385074', '96385074'],
  ],
  tests: [
    [
      'draws the stripes a scanner expects',
      `
  const stripes = stripesOf('4006381333931');

  expect(stripes).toHaveLength(95);
  expect(stripes).toMatch(/^1010001101/);
  expect(stripesOf('96385074')).toHaveLength(67);
  expect(stripesOf('10012345000017')).toBeUndefined();`,
    ],
    [
      'finds a typing mistake by the last digit',
      `
  const changed = edit($FormInput);
  const field = await screen.findByRole('textbox');

  await userEvent.type(field, '4006381333932');
  await userEvent.tab();
  const problem = await screen.findByRole('alert');
  expect(problem.textContent).toContain('One of the digits is wrong');
  expect(changed).toHaveBeenLastCalledWith(undefined);

  await userEvent.type(field, '{Backspace}1');
  expect(changed).toHaveBeenLastCalledWith('4006381333931');
  await screen.findByText('EAN-13');`,
    ],
  ],
};
barcode.model += `

/** For new ones, which have to be right. */
export function readChecked(value: unknown): string | undefined {
  const digits = readBarcode(value);
  return digits && hasRightCheckDigit(digits) ? digits : undefined;
}`;

export const codes = { 'serial number': serialNumber, barcode };
