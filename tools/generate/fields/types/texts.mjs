import { exactFilter, nameFilter, settings } from '../surfaces.mjs';

const LONG = { settings: { format: 'long' } };
const CODE = { settings: { format: 'code' } };
const names = nameFilter({
  placeholder: 'Exactly as it is written',
  options: ['Oak', 'Walnut', 'Pine'],
  typed: 'Oak',
});
const exact = exactFilter({
  inputmode: 'text',
  clean: `readAs(typed, 'code')`,
  typed: 'ab 12-34',
  found: 'AB12-34',
  hint: 'The whole number',
});
const format = `
  protected readonly format = computed(() =>
    formatOf(this.attribute().settings),
  );`;

const text = {
  type: 'string',
  model: `
/**
 * What kind of text a market asks for: \`line\` is a few words, \`long\` has paragraphs, and
 * \`code\` is a number people could copy for a fake, so everybody sees only the end of it.
 */
export const TEXT_FORMATS = ['line', 'long', 'code'] as const;
export type TextFormat = (typeof TEXT_FORMATS)[number];

/** @param settings what the market wrote down for the attribute */
export function formatOf(settings: unknown): TextFormat {
  const { format } = partsOf(settings);
  return TEXT_FORMATS.find((one) => one === format) ?? 'line';
}

/** However it was typed. A model can be called 500, so numbers count. */
export function readText(value: unknown): string | undefined {
  return typeof value === 'number' ? String(value) : textIn(value);
}

export function readAs(
  value: string | undefined,
  format: TextFormat,
): string | undefined {
  const text = textIn(value);
  if (format === 'line') return text?.replace(/\\s+/g, ' ');
  if (format === 'long') {
    // Keeps the lines, but not more than one empty one between paragraphs.
    return text
      ?.replace(/\\r\\n?/g, '\\n')
      .replace(/\\n\\s*\\n\\s*/g, '\\n\\n');
  }
  // In capitals and without the spaces people add to read it: \`ab 12-34\` is \`AB12-34\`.
  const code = text?.replace(/\\s/g, '').toUpperCase();
  return code && /^[A-Z\\d][A-Z\\d./-]*$/.test(code) ? code : undefined;
}

export function paragraphsOf(text: string): readonly string[] {
  return text.split('\\n\\n');
}`,
  pipes: {
    brief: {
      doc: 'As much of a text as there is room for, cut between words. Of a code only the end: "•••• 1234".',
      takes: `settings: unknown, room: 'card' | 'table' | 'column'`,
      code: `
    const format = formatOf(settings);
    const text = readAs(value, format);
    if (!text) return '';
    if (format === 'code') return maskAllButLast(text);
    const length = ROOM[room][format];
    return format === 'long'
      ? shorten(text.replace(/\\s+/g, ' '), length)
      : shorten(this.texts.text(text), length);`,
      helpers: `
/** How many letters there is room for. */
const ROOM = {
  card: { line: 28, long: 60 },
  table: { line: 40, long: 50 },
  column: { line: 120, long: 200 },
};`,
    },
  },
  display: {
    doc: 'On the page of a listing. A very long text starts folded, so what is below it can be found.',
    template: `
@if (text(); as text) {
  @switch (format()) {
    @case ('long') {
      @for (paragraph of paragraphs(); track $index) {
        <p>{{ paragraph }}</p>
      }
      @if (isLong()) {
        <button dsButton type="button" variant="ghost" [attr.aria-expanded]="isOpen()" (click)="isOpen.set(!isOpen())">
          {{ (isOpen() ? 'Show less' : 'Read more') | text }}
        </button>
      }
    }
    @case ('code') {
      <code>{{ isOpen() ? text : (text | brief: attribute().settings : 'column') }}</code>
      <button dsButton type="button" variant="ghost" size="small" [attr.aria-pressed]="isOpen()" (click)="isOpen.set(!isOpen())">
        {{ (isOpen() ? 'Hide' : 'Show') | text }}
      </button>
    }
    @default {
      {{ text | text }}
    }
  }
}`,
    styles: `
:host { display: block; max-inline-size: 65ch; }
p { margin: 0 0 calc(var(--space) * 3); white-space: pre-line; overflow-wrap: anywhere; }
code { font-size: 1em; overflow-wrap: anywhere; }`,
    members: `${format}
  protected readonly text = computed(() => readAs(this.value(), this.format()));
  protected readonly isOpen = signal(false);
  protected readonly isLong = computed(
    () => (this.text()?.length ?? 0) > FOLDED * 1.5,
  );
  protected readonly paragraphs = computed(() => {
    const text = this.text() ?? '';
    return paragraphsOf(
      this.isLong() && !this.isOpen() ? shorten(text, FOLDED) : text,
    );
  });`,
    helpers: `
/** How many characters are there before "Read more". */
const FOLDED = 400;`,
  },
  cardLabel: {
    template: `<span [title]="value() | brief: attribute().settings : 'column'">{{ value() | brief: attribute().settings : 'card' }}</span>`,
  },
  filter: {
    reads: 'chosenOrFlag',
    template: `
@switch (format()) {
  @case ('long') {
    <ds-switch [checked]="value() === true" (checkedChange)="valueChange.emit($event || undefined)">
      {{ 'Only with a description' | text }}
    </ds-switch>
  }
  @case ('code') {
    ${exact.template.trim().replace('value()[0]', 'chosen()[0]').replace('"search(', '"searchCode(')}
  }
  @default {
    ${names.template.trim().replaceAll('value()', 'chosen()').replace('name.chosen()', 'name.value()')}
  }
}`,
    styles: names.styles,
    members: `${format}
  protected readonly chosen = computed(() => {
    const value = this.value();
    return value === true ? [] : value;
  });
${names.members.replace('this.value()', 'this.chosen()')}

  /** Something people copy from somewhere, so only the whole of it counts. */
  protected searchCode(typed: string): void {
    this.search(readAs(typed, 'code') ?? '');
  }`,
    tests: [
      ...names.tests,
      ...exact.tests.map(([name, code]) => [
        name,
        code.replace(
          'edit($Filter)',
          `edit($Filter, undefined, ${JSON.stringify(CODE)})`,
        ),
      ]),
      [
        'filters out listings without a long text',
        `
  const changed = edit($Filter, undefined, ${JSON.stringify(LONG)});

  await userEvent.click(await screen.findByRole('switch', { name: 'Only with a description' }));
  expect(changed).toHaveBeenLastCalledWith(true);

  await userEvent.click(screen.getByRole('switch', { name: 'Only with a description' }));
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
      ],
    ],
  },
  formInput: {
    template: `
@switch (format()) {
  @case ('long') {
    <textarea dsTextarea #text="dsTextarea" rows="5" [maxLength]="2000" [attr.aria-label]="attribute().label | text" [required]="attribute().required ?? false" [value]="typed()" (valueChange)="type($event)"></textarea>
    <ds-textarea-count [for]="text" />
  }
  @case ('code') {
    <input dsInput class="code" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="done" [attr.aria-label]="attribute().label | text" [required]="attribute().required ?? false" [invalid]="isWrong()" [value]="typed()" (valueChange)="type($event)" (blur)="left.set(true)" />
    @if (isWrong()) {
      <p role="alert">{{ 'Only letters, numbers, dots, slashes and dashes' | text }}</p>
    }
    <p>{{ 'Buyers only see the last characters until they ask' | text }}</p>
  }
  @default {
    <input dsInput [attr.list]="attribute().options ? listId : null" maxlength="120" [attr.aria-label]="attribute().label | text" [required]="attribute().required ?? false" [value]="typed()" (valueChange)="type($event)" />
    @if (attribute().options; as options) {
      <datalist [id]="listId">
        @for (option of options; track option) {
          <option [value]="option | text"></option>
        }
      </datalist>
    }
  }
}`,
    styles: `
:host { display: grid; gap: var(--space); }
.code { font-family: monospace; }
p { margin: 0; color: var(--color-text-muted); font-size: 0.875em; }
p[role='alert'] { color: var(--color-danger); font-size: 1em; }`,
    members: `${format}
  protected readonly listId = inject(UniqueIds).next('field-text');
  /** Keeps the space at the end, or nobody could type a second word. */
  protected readonly typed = linkedSignal<string | undefined, string>({
    source: this.value,
    computation: (value, previous) =>
      previous && readAs(previous.value, this.format()) === value
        ? previous.value
        : (value ?? ''),
  });
  protected readonly left = signal(false);
  protected readonly isWrong = computed(
    () =>
      this.left() &&
      this.typed().trim() !== '' &&
      readAs(this.typed(), this.format()) === undefined,
  );

  protected type(text: string): void {
    this.left.set(false);
    this.typed.set(text);
    this.valueChange.emit(readAs(text, this.format()));
  }`,
  },
  comparisonCell: {
    template: `<p [title]="value() ?? ''">{{ value() | brief: attribute().settings : 'column' }}</p>`,
    styles: `
p { margin: 0; }`,
  },
  tableCell: {
    template: `<span [title]="value() | brief: attribute().settings : 'column'">{{ value() | brief: attribute().settings : 'table' }}</span>`,
    styles: `
:host { display: block; white-space: nowrap; }`,
  },
  settings: settings({
    filter: 'list',
    filterIs: `format() === 'long' ? 'yes-no' : 'list'`,
    template: `
<ds-form-field [label]="'What kind of text' | text">
  <select dsSelect [options]="formats()" [value]="format()" (valueChange)="setOwn({ format: $event === 'line' ? undefined : $event })"></select>
</ds-form-field>
@if (format() === 'line') {
  <ds-form-field [label]="'Suggestions' | text" [help]="'Shown while a seller types. They can still write something else.' | text">
    <ds-tag-input [label]="'Suggestions' | text" [removeLabel]="'Remove' | text" [value]="settings().options ?? []" (valueChange)="change({ options: $event })" />
  </ds-form-field>
}`,
    members: `
  protected readonly format = computed(() => formatOf(this.settings().settings));
  protected readonly formats = computed<readonly SelectOption[]>(() => [
    { value: 'line', label: this.texts.text('A few words') },
    { value: 'long', label: this.texts.text('Several paragraphs') },
    { value: 'code', label: this.texts.text('A number nobody should copy') },
  ]);
`,
    tests: [
      [
        'lets the market write suggestions',
        `
  const changed = edit($Settings, undefined, { options: ['Oak'] });

  await userEvent.type(await screen.findByRole('textbox', { name: 'Suggestions' }), 'Walnut{Enter}');

  expect(changed).toHaveBeenLastCalledWith(
    expect.objectContaining({ options: ['Oak', 'Walnut'] }),
  );`,
      ],
      [
        'lets the market say what kind of text it is, and filters fitting to it',
        `
  const changed = edit($Settings);

  await userEvent.selectOptions(await screen.findByLabelText('What kind of text'), 'long');
  await expect.poll(() => screen.queryByLabelText('Suggestions')).toBeNull();
  await userEvent.click(screen.getByLabelText('Let people filter by it'));

  expect(changed).toHaveBeenLastCalledWith({
    ...attribute,
    ...${JSON.stringify(LONG)},
    filter: 'yes-no',
  });`,
      ],
    ],
  }),
  shows: [
    ['Solid oak', 'Solid oak'],
    ['  Solid \n oak ', 'Solid oak'],
    [500, '500'],
    ['One line', 'One line', LONG],
    ['One\r\n\r\n\r\nTwo', 'OneTwo', LONG],
    ['ab 12-3456', '•••• 3456 Show', CODE],
    [20260412, '•••• 0412 Show', CODE],
  ],
  hides: ['', '   ', null, ['Oak'], { text: 'Oak' }, true],
  short: [
    [
      'CardLabel',
      'Made by hand in a small workshop',
      'Made by hand in a small…',
    ],
    ['CardLabel', 'One\n\nTwo', 'One Two', LONG],
    ['CardLabel', 'AB12-3456', '•••• 3456', CODE],
    ['TableCell', 'Solid oak', 'Solid oak'],
    [
      'TableCell',
      'A chair that was made by hand in a small workshop by the sea',
      'A chair that was made by hand in a small workshop…',
      LONG,
    ],
    ['TableCell', 'AB12-3456', '•••• 3456', CODE],
    ['ComparisonCell', 'Solid oak', 'Solid oak'],
    ['ComparisonCell', 'AB12-3456', '•••• 3456', CODE],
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
    [
      'folds a very long text until somebody wants to read it',
      `
  const { read } = show($Display, \`\${'word '.repeat(200)}\\n\\nThe end\`, ${JSON.stringify(LONG)});
  const more = await screen.findByRole('button', { name: 'Read more' });
  expect(read()).not.toContain('The end');

  await userEvent.click(more);

  await expect.poll(read).toContain('The end');`,
    ],
    [
      'keeps the paragraphs of the seller',
      `
  const changed = edit($FormInput, undefined, ${JSON.stringify(LONG)});

  await userEvent.type(await screen.findByRole('textbox'), 'One{Enter}{Enter}Two{Enter}');

  expect(changed).toHaveBeenLastCalledWith('One\\n\\nTwo');`,
    ],
    [
      'shows a whole code when somebody asks',
      `
  const { read } = show($Display, 'AB12-3456', ${JSON.stringify(CODE)});

  await userEvent.click(await screen.findByRole('button', { name: 'Show' }));

  await expect.poll(read).toBe('AB12-3456 Hide');`,
    ],
    [
      'cleans up a code while people type, and says what cannot be in it',
      `
  const changed = edit($FormInput, undefined, ${JSON.stringify(CODE)});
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

export const texts = { text };
