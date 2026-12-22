import {
  nameFilter,
  optionSettings,
  presenceFilter,
  settings,
} from '../surfaces.mjs';

const text = {
  type: 'string',
  model: `
/** One line, however it was typed. A model can be called 500, so numbers count. */
export function readText(value: unknown): string | undefined {
  const text = typeof value === 'number' ? String(value) : textIn(value);
  return text?.replace(/\\s+/g, ' ');
}`,
  pipes: {
    shortened: {
      doc: 'The start of a text, cut between words.',
      takes: 'length: number',
      code: 'return shorten(this.texts.text(value), length);',
    },
  },
  display: 'value() | text',
  cardLabel: {
    template: `<span [title]="value() | text">{{ value() | shortened: 28 }}</span>`,
  },
  filter: nameFilter({
    placeholder: 'Exactly as it is written',
    options: ['Oak', 'Walnut', 'Pine'],
    typed: 'Oak',
  }),
  formInput: {
    template: `
<input dsInput [attr.list]="attribute().options ? listId : null" maxlength="120" [attr.aria-label]="attribute().label | text" [required]="attribute().required ?? false" [value]="typed()" (valueChange)="type($event)" />
@if (attribute().options; as options) {
  <datalist [id]="listId">
    @for (option of options; track option) {
      <option [value]="option | text"></option>
    }
  </datalist>
}`,
    members: `
  protected readonly listId = inject(UniqueIds).next('field-text');
  /** Keeps the space at the end, or nobody could type a second word. */
  protected readonly typed = linkedSignal<string | undefined, string>({
    source: this.value,
    computation: (value, previous) =>
      previous && readText(previous.value) === value
        ? previous.value
        : (value ?? ''),
  });

  protected type(text: string): void {
    this.typed.set(text);
    this.valueChange.emit(readText(text));
  }`,
  },
  comparisonCell: 'value() | text',
  tableCell: {
    template: `<span [title]="value() | text">{{ value() | shortened: 40 }}</span>`,
    styles: `
:host { display: block; white-space: nowrap; }`,
  },
  settings: optionSettings({
    filter: 'list',
    label: 'Suggestions',
    help: 'Shown while a seller types. They can still write something else.',
    typed: ['Oak', 'Walnut'],
  }),
  shows: [
    ['Solid oak', 'Solid oak'],
    ['  Solid \n oak ', 'Solid oak'],
    [500, '500'],
  ],
  hides: ['', '   ', null, ['Oak'], { text: 'Oak' }, true],
  short: [
    [
      'CardLabel',
      'Made by hand in a small workshop',
      'Made by hand in a small…',
    ],
    ['TableCell', 'Solid oak', 'Solid oak'],
    ['ComparisonCell', 'Solid oak', 'Solid oak'],
  ],
  tests: [
    [
      'takes several words, without the spaces around them',
      `
  const changed = edit($FormInput);
  const field = await screen.findByRole<HTMLInputElement>('textbox');

  await userEvent.type(field, 'Solid oak ');

  expect(field.value).toBe('Solid oak ');
  expect(changed).toHaveBeenLastCalledWith('Solid oak');`,
    ],
    [
      'suggests what the market expects',
      `
  edit($FormInput, undefined, { options: ['Oak', 'Walnut'] });

  const field = await screen.findByRole<HTMLInputElement>('combobox');
  await expect
    .poll(() => Array.from(field.list?.options ?? [], ({ value }) => value))
    .toEqual(['Oak', 'Walnut']);`,
    ],
  ],
};

const longText = {
  type: 'string',
  model: `
/** Keeps the lines, but not more than one empty one between paragraphs. */
export function readLongText(value: unknown): string | undefined {
  return textIn(value)
    ?.replace(/\\r\\n?/g, '\\n')
    .replace(/\\n\\s*\\n\\s*/g, '\\n\\n');
}

export function paragraphsOf(text: string): readonly string[] {
  return text.split('\\n\\n');
}`,
  pipes: {
    excerpt: {
      doc: 'The start of it on one line, cut between words.',
      takes: 'length: number',
      code: `return shorten(value.replace(/\\s+/g, ' '), length);`,
    },
  },
  display: {
    doc: 'On the page of a listing. A very long text starts folded, so what is below it can be found.',
    template: `
@for (paragraph of paragraphs(); track $index) {
  <p>{{ paragraph }}</p>
}
@if (isLong()) {
  <button dsButton type="button" variant="ghost" [attr.aria-expanded]="isOpen()" (click)="isOpen.set(!isOpen())">
    {{ (isOpen() ? 'Show less' : 'Read more') | text }}
  </button>
}`,
    styles: `
:host { display: block; max-inline-size: 65ch; }
p { margin: 0 0 calc(var(--space) * 3); white-space: pre-line; overflow-wrap: anywhere; }`,
    members: `
  protected readonly isOpen = signal(false);
  protected readonly isLong = computed(
    () => (this.value()?.length ?? 0) > FOLDED * 1.5,
  );
  protected readonly paragraphs = computed(() => {
    const text = this.value();
    if (!text) return [];
    return paragraphsOf(
      this.isLong() && !this.isOpen() ? shorten(text, FOLDED) : text,
    );
  });`,
    helpers: `
/** How many characters are there before "Read more". */
const FOLDED = 400;`,
  },
  cardLabel: '(value() | excerpt: 60)',
  filter: presenceFilter('Only with a description'),
  formInput: {
    template: `
<textarea dsTextarea #text="dsTextarea" rows="5" [maxLength]="2000" [attr.aria-label]="attribute().label | text" [required]="attribute().required ?? false" [value]="typed()" (valueChange)="type($event)"></textarea>
<ds-textarea-count [for]="text" />`,
    styles: `
:host { display: grid; gap: var(--space); }`,
    members: `
  protected readonly typed = linkedSignal<string | undefined, string>({
    source: this.value,
    computation: (value, previous) =>
      previous && readLongText(previous.value) === value
        ? previous.value
        : (value ?? ''),
  });

  protected type(text: string): void {
    this.typed.set(text);
    this.valueChange.emit(readLongText(text));
  }`,
  },
  comparisonCell: {
    template: `
@if (value(); as text) {
  <p [title]="text">{{ text | excerpt: 200 }}</p>
}`,
    styles: `
p { margin: 0; min-inline-size: 16em; }`,
  },
  tableCell: {
    template: `<span [title]="value() ?? ''">{{ value() | excerpt: 50 }}</span>`,
    styles: `
:host { display: block; white-space: nowrap; }`,
  },
  settings: settings({ filter: 'yes-no' }),
  shows: [
    ['One line', 'One line'],
    ['One\r\n\r\n\r\nTwo', 'OneTwo'],
  ],
  hides: ['', ' \n ', 12, null, ['One']],
  short: [
    ['CardLabel', 'One\n\nTwo', 'One Two'],
    [
      'TableCell',
      'A chair that was made by hand in a small workshop by the sea',
      'A chair that was made by hand in a small workshop…',
    ],
    ['ComparisonCell', 'One line', 'One line'],
  ],
  tests: [
    [
      'folds a very long text until somebody wants to read it',
      `
  const { read } = show($Display, \`\${'word '.repeat(200)}\\n\\nThe end\`);
  const more = await screen.findByRole('button', { name: 'Read more' });
  expect(read()).not.toContain('The end');

  await userEvent.click(more);

  await expect.poll(read).toContain('The end');`,
    ],
    [
      'keeps the paragraphs of the seller',
      `
  const changed = edit($FormInput);

  await userEvent.type(await screen.findByRole('textbox'), 'One{Enter}{Enter}Two{Enter}');

  expect(changed).toHaveBeenLastCalledWith('One\\n\\nTwo');`,
    ],
  ],
};

export const texts = { text, 'long text': longText };
