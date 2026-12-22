/** Surfaces that several types share. Each comes with the tests that fit it. */

/** From a smallest to a largest number. */
export const rangeFilter = ({
  from = 'From',
  to = 'To',
  unit = '',
  inputmode = 'decimal',
  test = [2, 8],
} = {}) => ({
  reads: 'range',
  template: `
<label>
  {{ '${from}' | text }}
  <input dsInput #from type="number" step="any" inputmode="${inputmode}" value="{{ value().min }}" [invalid]="isReversed()" (change)="limit('min', from.value())" />
</label>
<label>
  {{ '${to}' | text }}
  <input dsInput #to type="number" step="any" inputmode="${inputmode}" value="{{ value().max }}" [invalid]="isReversed()" (change)="limit('max', to.value())" />
</label>
${unit && `<span class="unit">{{ ${unit} }}</span>`}`,
  styles: `
:host { display: flex; align-items: end; gap: calc(var(--space) * 2); }
label { flex: 1; min-inline-size: 0; color: var(--color-text-muted); font-size: 0.875em; }
${unit && '.unit { padding-block-end: calc(var(--space) * 3); color: var(--color-text-muted); }'}`,
  members: `
  protected readonly isReversed = computed(() => {
    const { min = -Infinity, max = Infinity } = this.value();
    return min > max;
  });

  protected limit(end: keyof RangeFilter, text: string): void {
    const range = { ...this.value(), [end]: text ? Number(text) : undefined };
    const isSet = range.min !== undefined || range.max !== undefined;
    this.valueChange.emit(isSet ? range : undefined);
  }`,
  tests: [
    [
      'filters from a smallest to a largest value',
      `
  const changed = edit($Filter);

  await userEvent.type(await screen.findByLabelText(/${from}/), '${test[0]}');
  await userEvent.type(screen.getByLabelText(/${to}/), '${test[1]}');
  await userEvent.tab();
  expect(changed).toHaveBeenLastCalledWith({ min: ${test[0]}, max: ${test[1]} });

  await userEvent.clear(screen.getByLabelText(/${from}/));
  await userEvent.clear(screen.getByLabelText(/${to}/));
  await userEvent.tab();
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
    ],
  ],
});

/**
 * One limit to pick from a few that make sense.
 *
 * @param limits an expression: `{ label: string; range: RangeFilter }[]`
 */
export const limitFilter = ({ limits, members = '', test }) => ({
  reads: 'range',
  template: `
<ds-radio [label]="attribute().label | text" [value]="chosen()" (valueChange)="choose($event)">
  <ds-radio-option value="">{{ 'Any' | text }}</ds-radio-option>
  @for (limit of limits(); track limit.label) {
    <ds-radio-option [value]="limit.label">{{ limit.label }}</ds-radio-option>
  }
</ds-radio>`,
  members: `
  protected readonly limits = computed<
    readonly { label: string; range: RangeFilter }[]
  >(() => ${limits});
  protected readonly chosen = computed(() => {
    const { min, max } = this.value();
    const limit = this.limits().find(
      ({ range }) => range.min === min && range.max === max,
    );
    return limit?.label ?? '';
  });

  protected choose(label: string): void {
    const limit = this.limits().find((one) => one.label === label);
    this.valueChange.emit(limit?.range);
  }
${members}`,
  tests: [
    [
      `filters by ${JSON.stringify(test.label)}`,
      `
  const changed = edit($Filter);

  await userEvent.click(await screen.findByRole('radio', { name: /^${test.label.replaceAll(' ', '\\s')}$/ }));
  expect(changed).toHaveBeenLastCalledWith(${JSON.stringify(test.range)});

  await userEvent.click(screen.getByRole('radio', { name: 'Any' }));
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
    ],
  ],
});

/**
 * Only listings that say something about it.
 *
 * @param labelIs an expression for the label, when the settings decide what it says
 */
export const presenceFilter = (
  label,
  { labelIs = `'${label}'`, ...more } = {},
) => ({
  ...more,
  reads: 'flag',
  template: `
<ds-switch [checked]="value()" (checkedChange)="valueChange.emit($event || undefined)">
  {{ ${labelIs} | text }}
</ds-switch>`,
  tests: [
    [
      'filters out listings without one',
      `
  const changed = edit($Filter);

  await userEvent.click(await screen.findByRole('switch', { name: '${label}' }));
  expect(changed).toHaveBeenLastCalledWith(true);

  await userEvent.click(screen.getByRole('switch', { name: '${label}' }));
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
    ],
  ],
});

/** Some of a list, with the rest behind a button when it is long. */
export const checkboxFilter = ({
  options = 'this.attribute().options ?? []',
  label = 'option | text',
  members = '',
  test,
}) => ({
  reads: 'chosen',
  template: `
@for (option of shown(); track option) {
  <ds-checkbox [checked]="value().includes(option)" (checkedChange)="toggle(option)">{{ ${label} }}</ds-checkbox>
}
@if (hidden(); as count) {
  <button dsButton type="button" variant="ghost" (click)="showAll.set(true)">
    {{ 'Show {count} more' | text: { count } }}
  </button>
}`,
  styles: `
:host { display: grid; justify-items: start; gap: var(--space); }`,
  members: `
  protected readonly showAll = signal(false);
  private readonly options = computed(() => ${options});
  /** What is chosen stays in sight, wherever it is in the list. */
  protected readonly shown = computed(() =>
    this.options().filter(
      (option, index) =>
        this.showAll() || index < FEW || this.value().includes(option),
    ),
  );
  protected readonly hidden = computed(
    () => this.options().length - this.shown().length,
  );

  protected toggle(option: string): void {
    const chosen = toggleItem(this.value(), option);
    this.valueChange.emit(chosen.length ? chosen : undefined);
  }
${members}`,
  helpers: `
/** How many options are there without asking for more. */
const FEW = 6;`,
  tests: [checkboxTest(test)],
});

function checkboxTest({ options, pick, names = pick }) {
  return [
    'filters by some of the options',
    `
  const changed = edit($Filter, undefined, ${JSON.stringify({ options })});

  await userEvent.click(await screen.findByLabelText('${names[0]}'));
  await userEvent.click(screen.getByLabelText('${names[1]}'));
  expect(changed).toHaveBeenLastCalledWith(${JSON.stringify(pick)});

  await userEvent.click(screen.getByLabelText('${names[0]}'));
  expect(changed).toHaveBeenLastCalledWith(${JSON.stringify([pick[1]])});`,
  ];
}

/** One of the names the market knows, or a name to type when there are none. */
export const nameFilter = ({ placeholder, options, typed }) => ({
  reads: 'chosen',
  template: `
@for (option of attribute().options; track option) {
  <ds-checkbox [checked]="value().includes(option)" (checkedChange)="toggle(option)">{{ option | text }}</ds-checkbox>
} @empty {
  <input dsInput #name type="search" enterkeyhint="search" autocomplete="off" [attr.aria-label]="attribute().label | text" [placeholder]="'${placeholder}' | text" value="{{ value()[0] }}" (change)="search(name.value())" />
}`,
  styles: `
:host { display: grid; gap: var(--space); }`,
  members: `
  protected toggle(option: string): void {
    const chosen = toggleItem(this.value(), option);
    this.valueChange.emit(chosen.length ? chosen : undefined);
  }

  protected search(name: string): void {
    this.valueChange.emit(name.trim() ? [name.trim()] : undefined);
  }`,
  tests: [
    checkboxTest({ options, pick: options.slice(0, 2) }),
    [
      'lets people type what to filter by when the market lists nothing',
      `
  const changed = edit($Filter);

  await userEvent.type(await screen.findByRole('searchbox'), ' ${typed} {Enter}');
  await userEvent.tab();

  expect(changed).toHaveBeenLastCalledWith(['${typed}']);`,
    ],
  ],
});

/** Something people copy from somewhere, so only the whole of it counts. */
export const exactFilter = ({ inputmode, clean, typed, found, hint }) => ({
  reads: 'chosen',
  template: `
<input dsInput #code type="search" inputmode="${inputmode}" enterkeyhint="search" autocomplete="off" autocapitalize="characters" spellcheck="false" [attr.aria-label]="attribute().label | text" [placeholder]="'${hint}' | text" value="{{ value()[0] }}" (change)="search(code.value())" />`,
  styles: `
:host { display: block; }`,
  members: `
  protected search(typed: string): void {
    const code = ${clean};
    this.valueChange.emit(code ? [code] : undefined);
  }`,
  tests: [
    [
      'finds the exact one, however it was typed',
      `
  const changed = edit($Filter);

  await userEvent.type(await screen.findByRole('searchbox'), '${typed}');
  await userEvent.tab();
  expect(changed).toHaveBeenLastCalledWith(['${found}']);

  await userEvent.clear(screen.getByRole('searchbox'));
  await userEvent.tab();
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
    ],
  ],
});

/**
 * What the market decides about an attribute. All types can be required, on
 * cards and a filter; what is special about one comes first.
 *
 * @param filter the kind of filter this type has
 * @param filterIs an expression for it, when the settings decide which kind it is
 */
export const settings = ({
  filter,
  filterIs = `'${filter}'`,
  template = '',
  members = '',
  styles = '',
  helpers = '',
  tests = [],
}) => ({
  reads: 'draft',
  template: `
${template}
<ds-switch labelFirst [checked]="settings().required ?? false" (checkedChange)="change({ required: $event })">
  {{ 'Sellers have to fill it in' | text }}
</ds-switch>
<ds-switch labelFirst [checked]="settings().onCard ?? false" (checkedChange)="change({ onCard: $event })">
  {{ 'Show it on cards' | text }}
</ds-switch>
<ds-switch labelFirst [checked]="!!settings().filter" (checkedChange)="change({ filter: $event ? (${filterIs}) : undefined })">
  {{ 'Let people filter by it' | text }}
</ds-switch>`,
  styles: `
:host { display: grid; gap: calc(var(--space) * 4); }
${styles}`,
  members: `
  /** The attribute with what was changed here. \`value\` can hold a version that isn't saved yet. */
  protected readonly settings = linkedSignal<AttributeDefinition>(() => ({
    ...this.attribute(),
    ...this.value(),
  }));
${members}
  protected change(changes: Partial<AttributeDefinition>): void {
    this.settings.update((settings) => ({ ...settings, ...changes }));
    this.valueChange.emit(this.settings());
  }
${
  /\bsetOwn\(/.test(template + members)
    ? `
  /** For what only this type of field knows. */
  protected setOwn(changes: Options): void {
    this.change({ settings: { ...this.settings().settings, ...changes } });
  }`
    : ''
}`,
  helpers,
  tests: tests.length
    ? tests
    : [
        [
          'sets up how the attribute is used',
          `
  const changed = edit($Settings);

  await userEvent.click(await screen.findByLabelText('Let people filter by it'));
  await userEvent.click(screen.getByLabelText('Show it on cards'));

  expect(changed).toHaveBeenLastCalledWith({
    ...attribute,
    filter: '${filter}',
    onCard: true,
  });`,
        ],
      ],
});

/** Settings with a list of words, such as what there is to choose from. */
export const optionSettings = ({
  filter,
  label,
  help,
  placeholder = '',
  typed,
  template = '',
  ...more
}) =>
  settings({
    filter,
    ...more,
    template: `
<ds-form-field [label]="'${label}' | text" [help]="'${help}' | text">
  <ds-tag-input [label]="'${label}' | text" [removeLabel]="'Remove' | text" ${placeholder && `[placeholder]="'${placeholder}' | text"`} [value]="settings().options ?? []" (valueChange)="change({ options: $event })" />
</ds-form-field>
${template}`,
    tests: [
      [
        'lets the market write the list',
        `
  const changed = edit($Settings, undefined, { options: ['${typed[0]}'] });

  await userEvent.type(await screen.findByRole('textbox', { name: '${label}' }), '${typed[1]}{Enter}');

  expect(changed).toHaveBeenLastCalledWith(
    expect.objectContaining({ options: ['${typed[0]}', '${typed[1]}'] }),
  );`,
      ],
      ...(more.tests ?? []),
    ],
  });

/** Settings with the unit new values are in. */
export const unitSettings = ({
  filter,
  units,
  usual,
  label = 'Unit',
  pick,
  ...more
}) =>
  settings({
    filter,
    ...more,
    template: `
<ds-form-field [label]="'${label}' | text">
  <select dsSelect [options]="units" [value]="settings().unit ?? '${usual}'" (valueChange)="change({ unit: $event })"></select>
</ds-form-field>
${more.template ?? ''}`,
    members: `
  protected readonly units: readonly SelectOption[] = ${units};
${more.members ?? ''}`,
    tests: [
      [
        'lets the market choose the unit',
        `
  const changed = edit($Settings);

  await userEvent.selectOptions(await screen.findByLabelText('${label}'), '${pick}');

  expect(changed).toHaveBeenLastCalledWith({ ...attribute, unit: '${pick}' });`,
      ],
    ],
  });

/**
 * One text field for something that is written in a certain way. Says what is
 * wrong, but not before somebody leaves the field.
 *
 * @param attributes of the input: its type and what the phone's keyboard and autofill need
 * @param read an expression that reads `text`
 * @param write an expression that writes `value`
 * @param problem what to say about a text that can't be read
 */
export const typedInput = ({
  type = 'string',
  attributes,
  read,
  write = 'value',
  same = `${read.replaceAll('text', 'previous.value')} === value`,
  problem,
  problems,
  before = '',
  after = '',
  styles = '',
  members = '',
  tests,
}) => ({
  template: `
${before}
<input dsInput ${attributes} [attr.aria-label]="attribute().label | text" [required]="attribute().required ?? false" [invalid]="isWrong()" [value]="typed()" (valueChange)="type($event)" (blur)="left.set(true)" />
@if (isWrong()) {
  <p role="alert">{{ ${problems ? 'problem()' : `'${problem}'`} | text }}</p>
}
${after}`,
  styles: `
:host { display: block; }
p { margin: var(--space) 0 0; color: var(--color-danger); }
${styles}`,
  members: `
  /** Stays as it was typed for as long as it means the same. */
  protected readonly typed = linkedSignal<${type} | undefined, string>({
    source: this.value,
    computation: (value, previous) =>
      previous && ${same}
        ? previous.value
        : value === undefined
          ? ''
          : ${write},
  });
  protected readonly left = signal(false);
  protected readonly isWrong = computed(
    () =>
      this.left() &&
      this.typed().trim() !== '' &&
      ${read.replaceAll('text', 'this.typed()')} === undefined,
  );
${problems ? `  protected readonly problem = computed(() => ${problems});\n` : ''}${members}

  protected type(text: string): void {
    this.left.set(false);
    this.typed.set(text);
    this.valueChange.emit(${read});
  }`,
  tests,
});

/**
 * Several short texts that make one value, such as an address. The value is
 * there as soon as what has to be filled in is.
 *
 * @param parts `{ name, label, attributes?, help?, helpIs?, error?, options? }`; `helpIs` is an expression, and `options` is one that makes a list
 * @param read an expression that reads `draft`
 * @param draftOf an expression that turns `value` into the texts
 */
export const partsInput = ({
  type,
  parts,
  read,
  draftOf = `{ ${parts.map(({ name }) => `${name}: value?.${name}`).join(', ')} }`,
  members = '',
  helpers = '',
  styles = '',
  after = '',
  tests = [],
}) => ({
  template: `
${parts
  .map(
    ({
      name,
      label,
      attributes = '',
      help,
      helpIs = help && `'${help}'`,
      error,
      options,
    }) => `
<ds-form-field [label]="'${label}' | text" ${helpIs ? `[help]="${helpIs} | text"` : ''} ${error ? `[error]="${error}"` : ''}>
  ${
    options
      ? `<select dsSelect ${attributes} [placeholder]="'Choose one' | text" [options]="${options}" [value]="draft().${name} ?? ''" (valueChange)="change({ ${name}: $event })"></select>`
      : `<input dsInput ${attributes} [value]="draft().${name} ?? ''" (valueChange)="change({ ${name}: $event })" />`
  }
</ds-form-field>`,
  )
  .join('')}
${after}`,
  styles: `
:host { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 14em), 1fr)); gap: calc(var(--space) * 3); }
${styles}`,
  members: `
  /** Stays as it was typed for as long as it means the same. */
  protected readonly draft = linkedSignal<${type} | undefined, Draft>({
    source: this.value,
    computation: (value, previous) =>
      previous && isSame(readDraftOf(previous.value), value)
        ? previous.value
        : ${draftOf},
  });
${members}

  protected change(changes: Draft): void {
    this.draft.update((draft) => ({ ...draft, ...changes }));
    this.valueChange.emit(readDraftOf(this.draft()));
  }`,
  helpers: `
type Draft = Partial<Record<${parts.map(({ name }) => `'${name}'`).join(' | ')}, string>>;

const readDraftOf = (draft: Draft) => ${read};

const isSame = (one: unknown, other: unknown) =>
  JSON.stringify(one) === JSON.stringify(other);
${helpers}`,
  tests,
});

/**
 * Some of very many things, found by typing: chosen ones become chips.
 *
 * @param options an expression for all `ComboboxOption`s
 * @param pipe writes one of the values
 * @param chosen an expression for what is chosen, in the template
 * @param emit an expression that hands on `next`
 */
export const severalPicker = ({
  options,
  pipe,
  chosen,
  emit,
  label,
  empty,
}) => ({
  template: `
@for (one of ${chosen}; track one) {
  <ds-chip [removeLabel]="'Remove {name}' | text: { name: (one | ${pipe}) }" (removed)="toggle(one)">{{ one | ${pipe} }}</ds-chip>
}
<!-- It finds the next one, so it is emptied after every choice. -->
<ds-combobox #finder [label]="${label}" [placeholder]="'Type to find one' | text" [emptyLabel]="'${empty}' | text" [options]="left()" (valueChange)="toggle($event); finder.value.set('')" />`,
  styles: `
:host { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2); }
ds-combobox { flex-basis: 100%; min-inline-size: 0; }`,
  members: `
  protected readonly left = computed<ComboboxOption[]>(() => {
    const chosen = this.${chosen.replace(/ \?\? \[\]$/, '')}${/\?\? \[\]$/.test(chosen) ? ' ?? []' : ''};
    return ${options}.filter(({ value }) => !chosen.includes(value));
  });

  protected toggle(one: string): void {
    if (!one) return;
    const next = toggleItem(this.${chosen}, one);
    ${emit};
  }`,
});
