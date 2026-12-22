import { checkboxFilter, optionSettings, settings } from '../surfaces.mjs';

/** What one line of text is allowed to be. Numbers count: a size can be 42. */
const readWord = (name) => `
export function read${name}(value: unknown): string | undefined {
  return typeof value === 'number' ? String(value) : textIn(value);
}`;

const yesOrNo = {
  type: 'boolean',
  model: `
/** Some sources send "true" or 1. Anything else isn't an answer. */
export function readYesOrNo(value: unknown): boolean | undefined {
  if (value === true || value === 'true' || value === 1) return true;
  if (value === false || value === 'false' || value === 0) return false;
  return undefined;
}`,
  display: {
    template: `
@if (value() !== undefined) {
  <ds-icon [name]="value() ? 'check' : 'close'" [class.yes]="value()" />
  {{ (value() ? 'Yes' : 'No') | text }}
}`,
    styles: `
:host { display: inline-flex; align-items: center; gap: var(--space); }
ds-icon { color: var(--color-text-muted); }
.yes { color: var(--color-success); }`,
  },
  cardLabel: {
    doc: 'A card says "Balcony" or "No balcony": a lonely "Yes" means nothing there.',
    template: `
@if (value()) {
  <ds-icon name="check" [label]="'Yes' | text" /> <span aria-hidden="true">{{ attribute().label | text }}</span>
} @else if (value() === false) {
  {{ 'No {thing}' | text: { thing: (attribute().label | text).toLowerCase() } }}
}`,
    styles: `
ds-icon { margin-inline-end: var(--space); color: var(--color-success); }`,
  },
  filter: {
    doc: "Beside the search results. Most people want it or don't care, but some want none.",
    reads: 'answer',
    template: `
<ds-segmented-control stretched [label]="attribute().label | text" [value]="answer()" (valueChange)="choose($event)">
  <ds-segmented-option value="">{{ 'Any' | text }}</ds-segmented-option>
  <ds-segmented-option value="yes">{{ 'Yes' | text }}</ds-segmented-option>
  <ds-segmented-option value="no">{{ 'No' | text }}</ds-segmented-option>
</ds-segmented-control>`,
    styles: `
:host { display: block; }`,
    members: `
  protected readonly answer = computed(() => {
    const wanted = this.value();
    return wanted === undefined ? '' : wanted ? 'yes' : 'no';
  });

  protected choose(answer: string): void {
    this.valueChange.emit(answer ? answer === 'yes' : undefined);
  }`,
    tests: [
      [
        'filters by yes, by no, or not at all',
        `
  const changed = edit($Filter, true);
  const yes = await screen.findByRole<HTMLInputElement>('radio', { name: 'Yes' });
  await expect.poll(() => yes.checked).toBe(true);

  await userEvent.click(screen.getByRole('radio', { name: 'No' }));
  expect(changed).toHaveBeenLastCalledWith(false);

  await userEvent.click(screen.getByRole('radio', { name: 'Any' }));
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
      ],
    ],
  },
  formInput: {
    doc: 'In the sell form. Two answers instead of one box to tick, so "no" and "forgotten" differ.',
    template: `
<ds-radio orientation="horizontal" [label]="attribute().label | text" [required]="attribute().required ?? false" [value]="answer()" (valueChange)="valueChange.emit($event === 'yes')">
  <ds-radio-option value="yes">{{ 'Yes' | text }}</ds-radio-option>
  <ds-radio-option value="no">{{ 'No' | text }}</ds-radio-option>
</ds-radio>`,
    members: `
  protected readonly answer = computed(() => {
    const value = this.value();
    return value === undefined ? '' : value ? 'yes' : 'no';
  });`,
  },
  comparisonCell: {
    template: `
@if (value() !== undefined) {
  <ds-icon [name]="value() ? 'check' : 'close'" [class.yes]="value()" /> {{ (value() ? 'Yes' : 'No') | text }}
}`,
    styles: `
ds-icon { color: var(--color-text-muted); }
.yes { color: var(--color-success); }`,
  },
  tableCell: {
    template: `
@if (value() !== undefined) {
  <ds-icon [name]="value() ? 'check' : 'minus'" [label]="(value() ? 'Yes' : 'No') | text" />
}`,
    styles: `
:host { display: block; text-align: center; }`,
  },
  settings: settings({ filter: 'yes-no' }),
  shows: [
    [true, 'Yes'],
    [false, 'No'],
    ['true', 'Yes'],
    [0, 'No'],
  ],
  hides: ['maybe', '', 2, null, []],
  short: [
    ['CardLabel', true, 'Yes or no'],
    ['CardLabel', false, 'No balcony', { label: 'Balcony' }],
    ['ComparisonCell', false, 'No'],
  ],
  tests: [
    [
      'names the sign in a table for people who cannot see it',
      `
  show($TableCell, true);

  await screen.findByRole('img', { name: 'Yes' });`,
    ],
    [
      'chooses nothing for sellers who did not answer',
      `
  const changed = edit($FormInput);
  const no = await screen.findByRole<HTMLInputElement>('radio', { name: 'No' });
  expect(no.checked).toBe(false);

  await userEvent.click(no);

  expect(changed).toHaveBeenLastCalledWith(false);`,
    ],
  ],
};

const singleChoice = {
  type: 'string',
  model: readWord('SingleChoice'),
  display: 'value() | text',
  cardLabel: 'value() | text',
  filter: checkboxFilter({
    test: { options: ['Gas', 'Heat pump', 'Wood'], pick: ['Gas', 'Wood'] },
  }),
  formInput: {
    doc: 'In the sell form. A few options are all in sight, many are in a list.',
    template: `
@if (options().length <= few) {
  <ds-radio [label]="attribute().label | text" [required]="attribute().required ?? false" [value]="value() ?? ''" (valueChange)="valueChange.emit($event)">
    @for (option of options(); track option.value) {
      <ds-radio-option [value]="option.value">{{ option.label }}</ds-radio-option>
    }
  </ds-radio>
} @else {
  <select dsSelect [attr.aria-label]="attribute().label | text" [placeholder]="'Choose one' | text" [required]="attribute().required ?? false" [options]="options()" [value]="value() ?? ''" (valueChange)="valueChange.emit($event || undefined)"></select>
}`,
    members: `
  protected readonly few = 5;
  /** A choice the market took away since is still what the seller said. */
  protected readonly options = computed<SelectOption[]>(() => {
    const options = this.attribute().options ?? [];
    const chosen = this.value();
    const all =
      chosen && !options.includes(chosen) ? [...options, chosen] : options;
    return all.map((option) => ({
      value: option,
      label: this.texts.text(option),
    }));
  });`,
  },
  comparisonCell: 'value() | text',
  tableCell: 'value() | text',
  settings: optionSettings({
    filter: 'list',
    label: 'Choices',
    help: 'In the order people see them',
    typed: ['Gas', 'Wood'],
  }),
  shows: [
    ['Heat pump', 'Heat pump'],
    [42, '42'],
    ['  Gas ', 'Gas'],
  ],
  hides: ['', '  ', null, { label: 'Gas' }, ['Gas']],
  short: [
    ['CardLabel', 'Gas', 'Gas'],
    ['TableCell', 'Gas', 'Gas'],
    ['ComparisonCell', 'Gas', 'Gas'],
  ],
  tests: [
    [
      'writes a choice in the words of the market',
      `
  useMarket({ texts: { 'Heat pump': 'Wärmepumpe' } });
  const { read } = show($Display, 'Heat pump');

  await expect.poll(read).toBe('Wärmepumpe');`,
    ],
    [
      'shows a few choices at once',
      `
  const changed = edit($FormInput, undefined, { options: ['Gas', 'Wood'] });

  await userEvent.click(await screen.findByRole('radio', { name: 'Wood' }));

  expect(changed).toHaveBeenLastCalledWith('Wood');`,
    ],
    [
      'puts many choices in a list, along with one the market took away',
      `
  const changed = edit($FormInput, 'Coal', {
    options: ['Gas', 'Wood', 'Oil', 'Heat pump', 'District', 'Solar'],
  });
  const list = await screen.findByRole<HTMLSelectElement>('combobox');
  await expect.poll(() => list.value).toBe('Coal');

  await userEvent.selectOptions(list, 'Solar');

  expect(changed).toHaveBeenLastCalledWith('Solar');`,
    ],
    [
      'keeps a long list of filters short until somebody asks',
      `
  edit($Filter, ['Solar'], {
    options: ['Gas', 'Wood', 'Oil', 'Pellets', 'Coal', 'Heat pump', 'District', 'Solar'],
  });
  await expect
    .poll(() => screen.queryAllByRole('checkbox').length)
    .toBe(7);
  screen.getByLabelText('Solar');

  await userEvent.click(screen.getByRole('button', { name: 'Show 1 more' }));

  await screen.findByLabelText('District');`,
    ],
  ],
};

const OWN = { settings: { own: true } };
const isOpen = `
  protected readonly isOpen = computed(() =>
    takesOwnWords(this.attribute().settings),
  );`;

const multipleChoice = {
  type: 'readonly string[]',
  model: `
/** Every word once, whether somebody wrote "Vintage", "vintage" or "#vintage". */
export function readMultipleChoice(
  value: unknown,
): readonly string[] | undefined {
  const written = typeof value === 'string' ? value.split(',') : value;
  if (!Array.isArray(written)) return undefined;
  const words = uniqueBy(
    written.flatMap((one) => textIn(one)?.replace(/^#/, '').trim() || []),
    (word) => word.toLowerCase(),
  );
  return words.length ? words : undefined;
}

/** Whether people can write what the market doesn't list, as with tags. */
export function takesOwnWords(settings: unknown): boolean {
  return partsOf(settings)['own'] === true;
}`,
  pipes: {
    few: {
      doc: 'The first two, and how many more there are: "Lift, Garden +3".',
      from: 'readonly string[] | undefined',
      takes: 'most = 2',
      code: `
    const shown = value
      .slice(0, most)
      .map((word) => this.texts.text(word))
      .join(', ');
    const more = value.length - most;
    return more > 0 ? \`\${shown} +\${more}\` : shown;`,
    },
  },
  display: {
    template: `
@if (value(); as chosen) {
  @if (isOpen()) {
    <ds-chip-group [label]="attribute().label | text">
      @for (word of chosen; track word) {
        <ds-chip>{{ word | text }}</ds-chip>
      }
    </ds-chip-group>
  } @else {
    <ul>
      @for (option of chosen; track option) {
        <li><ds-icon name="check" /> {{ option | text }}</li>
      }
    </ul>
  }
}`,
    styles: `
ul { display: flex; flex-wrap: wrap; gap: var(--space) calc(var(--space) * 4); margin: 0; padding: 0; list-style: none; }
ds-icon { color: var(--color-success); }`,
    members: isOpen,
  },
  cardLabel: 'value() | few',
  filter: {
    doc: 'Beside the search results. Where people write words of their own, they can also look for them.',
    reads: 'chosen',
    template: `
@if (isOpen()) {
  <ds-tag-input [label]="attribute().label | text" [removeLabel]="'Remove' | text" [placeholder]="'Add a tag' | text" [suggestions]="attribute().options ?? []" [value]="value()" (valueChange)="choose($event)" />
} @else {
  <ds-chip-group [label]="attribute().label | text">
    @for (option of attribute().options; track option) {
      <ds-chip selectable [selected]="value().includes(option)" (selectedChange)="toggle(option)">{{ option | text }}</ds-chip>
    }
  </ds-chip-group>
}`,
    members: `${isOpen}

  protected toggle(option: string): void {
    this.choose(toggleItem(this.value(), option));
  }

  protected choose(words: readonly string[]): void {
    this.valueChange.emit(words.length ? words : undefined);
  }`,
    tests: [
      [
        'filters by everything that is pressed',
        `
  const changed = edit($Filter, undefined, { options: ['Lift', 'Garden'] });

  await userEvent.click(await screen.findByRole('button', { name: 'Garden' }));
  expect(changed).toHaveBeenLastCalledWith(['Garden']);

  await userEvent.click(screen.getByRole('button', { name: 'Garden' }));
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
      ],
      [
        'filters by words people type',
        `
  const changed = edit($Filter, undefined, ${JSON.stringify(OWN)});

  await userEvent.type(await screen.findByRole('textbox'), 'vintage,handmade{Enter}');
  expect(changed).toHaveBeenLastCalledWith(['vintage', 'handmade']);

  await userEvent.type(screen.getByRole('textbox'), '{Backspace}{Backspace}');
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
      ],
    ],
  },
  formInput: {
    template: `
@if (isOpen()) {
  <ds-tag-input [label]="attribute().label | text" [removeLabel]="'Remove' | text" [placeholder]="'Such as vintage or handmade' | text" [maxLength]="most" [suggestions]="attribute().options ?? []" [value]="value() ?? []" (valueChange)="valueChange.emit(read($event))" />
  <p>{{ 'Up to {most} tags help people find it' | text: { most } }}</p>
} @else {
  <div>
    @for (option of options(); track option) {
      <ds-checkbox [checked]="value()?.includes(option) ?? false" (checkedChange)="toggle(option)">{{ option | text }}</ds-checkbox>
    }
  </div>
}`,
    styles: `
div { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 12em), 1fr)); gap: var(--space) calc(var(--space) * 4); }
p { margin: var(--space) 0 0; color: var(--color-text-muted); font-size: 0.875em; }`,
    members: `${isOpen}
  protected readonly most = 10;
  protected readonly read = readMultipleChoice;
  /** Together with what the seller chose before the market took it away. */
  protected readonly options = computed(() => [
    ...new Set([...(this.attribute().options ?? []), ...(this.value() ?? [])]),
  ]);

  /** Keeps the order of the market, whatever is pressed first. */
  protected toggle(option: string): void {
    const chosen = toggleItem(this.value() ?? [], option);
    this.valueChange.emit(
      chosen.length
        ? this.options().filter((one) => chosen.includes(one))
        : undefined,
    );
  }`,
  },
  comparisonCell: {
    doc: 'Next to other listings, with everything there could be: what is missing counts too.',
    template: `
@if (value(); as chosen) {
  <ul>
    @for (option of options() ?? chosen; track option) {
      @let has = chosen.includes(option);
      <li [class.missing]="!has">
        @if (options()) {
          <ds-icon [name]="has ? 'check' : 'close'" [label]="(has ? 'Yes' : 'No') | text" />
        }
        {{ option | text }}
      </li>
    }
  </ul>
}`,
    styles: `
ul { margin: 0; padding: 0; list-style: none; }
.missing { color: var(--color-text-muted); }`,
    members: `
  /** Nothing where people write what they like: nobody could have all of it. */
  protected readonly options = computed(() => {
    const { settings, options } = this.attribute();
    return takesOwnWords(settings) ? undefined : options;
  });`,
  },
  tableCell: 'value() | few: 3',
  settings: optionSettings({
    filter: 'list',
    label: 'Choices',
    help: 'Sellers can choose several of them',
    typed: ['Lift', 'Garden'],
    template: `
<ds-switch labelFirst [checked]="isOpen()" (checkedChange)="setOwn({ own: $event || undefined })">
  {{ 'People can add words of their own' | text }}
</ds-switch>`,
    members: `
  protected readonly isOpen = computed(() =>
    takesOwnWords(this.settings().settings),
  );
`,
    tests: [
      [
        'lets people add words of their own',
        `
  const changed = edit($Settings);

  await userEvent.click(await screen.findByLabelText('People can add words of their own'));

  expect(changed).toHaveBeenLastCalledWith({ ...attribute, ...${JSON.stringify(OWN)} });`,
      ],
    ],
  }),
  shows: [
    [['Lift', 'Garden'], 'Lift Garden'],
    [['Lift', 'Lift', 3], 'Lift'],
    ['Lift', 'Lift'],
    [['vintage', 'handmade'], 'vintagehandmade', OWN],
    ['#Vintage, vintage, rare', 'Vintagerare', OWN],
  ],
  hides: [[], '', 12, [null], [' ', '#'], { lift: true }],
  short: [
    ['CardLabel', ['Lift', 'Garden', 'Sauna', 'Pool'], 'Lift, Garden +2'],
    [
      'TableCell',
      ['Lift', 'Garden', 'Sauna', 'Pool'],
      'Lift, Garden, Sauna +1',
    ],
    ['ComparisonCell', ['Lift'], 'Lift'],
    [
      'ComparisonCell',
      ['vintage'],
      'vintage',
      { options: ['handmade'], ...OWN },
    ],
  ],
  tests: [
    [
      'keeps the order of the market, whatever is chosen first',
      `
  const changed = edit($FormInput, undefined, {
    options: ['Lift', 'Garden', 'Sauna'],
  });

  await userEvent.click(await screen.findByLabelText('Sauna'));
  await userEvent.click(screen.getByLabelText('Lift'));

  expect(changed).toHaveBeenLastCalledWith(['Lift', 'Sauna']);`,
    ],
    [
      'compares what is there with what could be',
      `
  show($ComparisonCell, ['Lift'], { options: ['Lift', 'Garden'] });

  await expect
    .poll(() =>
      screen.queryAllByRole('img').map((one) => one.getAttribute('aria-label')),
    )
    .toEqual(['Yes', 'No']);`,
    ],
    [
      'adds a word with Enter and takes it back with Backspace',
      `
  const changed = edit($FormInput, ['vintage'], ${JSON.stringify(OWN)});
  const field = await screen.findByRole('textbox');

  await userEvent.type(field, '#Rare{Enter}');
  expect(changed).toHaveBeenLastCalledWith(['vintage', 'Rare']);

  await userEvent.type(field, '{Backspace}');
  expect(changed).toHaveBeenLastCalledWith(['vintage']);`,
    ],
  ],
};

/** Names people know. The market can offer any of them, or a code of its own. */
const COLOURS = {
  Black: '#1a1a1a',
  White: '#ffffff',
  Grey: '#8a8a8a',
  Silver: '#c4c8cc',
  Brown: '#7a4a2a',
  Beige: '#dcc9a6',
  Red: '#d02b2b',
  Burgundy: '#6e1530',
  Orange: '#ee7b1c',
  Yellow: '#f5cc27',
  Gold: '#c79a3a',
  Green: '#2f8f46',
  Olive: '#6f7331',
  Turquoise: '#28b0a5',
  Blue: '#2765cf',
  Navy: '#1c2b52',
  Purple: '#74419f',
  Pink: '#ec7fac',
};

const colour = {
  type: 'readonly string[]',
  model: `
/**
 * The colours of the things themselves, by the names people know. These aren't
 * colours of the design, so they are the same in every theme.
 */
const KNOWN: Readonly<Record<string, string>> = ${JSON.stringify(COLOURS)};

export const COLOUR_NAMES: readonly string[] = Object.keys(KNOWN);

/** One or more: names such as \`Navy\`, or codes such as \`#1c2b52\`. */
export function readColour(value: unknown): readonly string[] | undefined {
  const colours = (Array.isArray(value) ? value : [value]).flatMap(
    (one) => textIn(one) ?? [],
  );
  return colours.length ? [...new Set(colours)] : undefined;
}

/** What to paint, or nothing for a name like "Midnight dream". */
export function codeOf(colour: string): string | undefined {
  const known = COLOUR_NAMES.find(
    (name) => name.toLowerCase() === colour.toLowerCase(),
  );
  if (known) return KNOWN[known];
  const color = parseHex(colour);
  return colour.startsWith('#') && color ? toHex(color) : undefined;
}

/** The name for a code people picked, if it has one. */
export function nameOf(code: string): string {
  return COLOUR_NAMES.find((name) => KNOWN[name] === code) ?? code;
}`,
  extra: {
    'colour-dot/colour-dot.ts': `
import { Component, computed, input } from '@angular/core';
import { codeOf } from '../colour';

/** A round piece of a colour. One nobody can paint has a line through it. */
@Component({
  selector: 'field-colour-dot',
  template: '',
  styles: \`
    :host {
      display: inline-block;
      flex: none;
      inline-size: 1.25em;
      block-size: 1.25em;
      border: 1px solid var(--color-border);
      border-radius: 50%;
      vertical-align: middle;
    }

    :host(.unknown) {
      background: linear-gradient(135deg, transparent 47%, var(--color-text-muted) 47% 53%, transparent 53%);
    }
  \`,
  host: {
    'aria-hidden': 'true',
    '[class.unknown]': '!code()',
    '[style.background-color]': 'code()',
  },
})
export class ColourDot {
  readonly colour = input.required<string>();

  protected readonly code = computed(() => codeOf(this.colour()));
}`,
  },
  parts: { 'field-colour-dot': ['ColourDot', '../colour-dot/colour-dot'] },
  display: {
    template: `
@for (colour of value(); track colour) {
  <span><field-colour-dot [colour]="colour" /> {{ colour | text }}</span>
}`,
    styles: `
:host { display: inline-flex; flex-wrap: wrap; gap: var(--space) calc(var(--space) * 3); }`,
  },
  cardLabel: {
    doc: 'Only the dots: a card has no room for "Burgundy, Turquoise and Beige".',
    template: `
@for (colour of value()?.slice(0, 4); track colour) {
  <span role="img" [attr.aria-label]="colour | text"><field-colour-dot [colour]="colour" /></span>
}
@if ((value()?.length ?? 0) > 4) {
  +{{ value()!.length - 4 }}
}`,
    styles: `
:host { display: inline-flex; align-items: center; gap: var(--space); }`,
  },
  filter: {
    reads: 'chosen',
    template: `
@for (colour of colours(); track colour) {
  <label>
    <input type="checkbox" [checked]="value().includes(colour)" (change)="toggle(colour)" />
    <field-colour-dot [colour]="colour" />
    {{ colour | text }}
  </label>
}`,
    styles: `
:host { display: grid; grid-template-columns: repeat(auto-fill, minmax(6.5em, 1fr)); gap: var(--space); }
label { position: relative; display: flex; align-items: center; gap: calc(var(--space) * 2); padding: calc(var(--space) * 2); border: 1px solid transparent; border-radius: var(--radius); cursor: pointer; }
input { position: absolute; opacity: 0; }
label:has(:checked) { border-color: var(--color-primary); font-weight: 600; }
label:has(:focus-visible) { outline: 2px solid var(--color-focus); }
@media (hover: hover) { label:hover { background: var(--color-surface); } }
@media (pointer: coarse) { label { min-block-size: 44px; box-sizing: border-box; } }`,
    members: `
  protected readonly colours = computed(
    () => this.attribute().options ?? COLOUR_NAMES,
  );

  protected toggle(colour: string): void {
    const chosen = toggleItem(this.value(), colour);
    this.valueChange.emit(chosen.length ? chosen : undefined);
  }`,
    tests: [
      [
        'filters by the name of a colour, not by its code',
        `
  const changed = edit($Filter);

  await userEvent.click(await screen.findByLabelText('Navy'));
  await userEvent.click(screen.getByLabelText('Red'));

  expect(changed).toHaveBeenLastCalledWith(['Navy', 'Red']);`,
      ],
    ],
  },
  formInput: {
    template: `
@for (colour of value(); track colour) {
  <ds-chip [removeLabel]="'Remove {colour}' | text: { colour: (colour | text) }" (removed)="remove(colour)">
    <field-colour-dot [colour]="colour" /> {{ colour | text }}
  </ds-chip>
}
<!-- It is for adding, so it never keeps a colour itself. -->
<ds-color-picker value="" [label]="attribute().label | text" [swatches]="swatches()" [customLabel]="attribute().options ? '' : ('Another colour' | text)" (valueChange)="add($event)" />`,
    styles: `
:host { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2); }
ds-color-picker { flex-basis: 100%; }`,
    members: `
  protected readonly swatches = computed<ColorSwatch[]>(() =>
    (this.attribute().options ?? COLOUR_NAMES).flatMap((colour) => {
      const color = codeOf(colour);
      return color && !this.value()?.includes(colour)
        ? [{ color, label: this.texts.text(colour) }]
        : [];
    }),
  );

  protected add(code: string): void {
    const name = this.attribute().options?.find(
      (option) => codeOf(option) === code,
    );
    const colours = this.value() ?? [];
    this.valueChange.emit([...new Set([...colours, name ?? nameOf(code)])]);
  }

  protected remove(colour: string): void {
    const others = this.value()?.filter((one) => one !== colour);
    this.valueChange.emit(others?.length ? others : undefined);
  }`,
  },
  comparisonCell: {
    template: `
@for (colour of value(); track colour) {
  <div><field-colour-dot [colour]="colour" /> {{ colour | text }}</div>
}`,
  },
  tableCell: {
    template: `
@if (value(); as colours) {
  <field-colour-dot [colour]="colours[0]" /> {{ colours[0] | text }}
  @if (colours.length > 1) {
    +{{ colours.length - 1 }}
  }
}`,
    styles: `
:host { white-space: nowrap; }`,
  },
  settings: settings({
    filter: 'list',
    template: `
<fieldset>
  <legend>{{ 'Colours sellers can choose' | text }}</legend>
  @for (colour of colours; track colour) {
    <ds-checkbox [checked]="settings().options?.includes(colour) ?? false" (checkedChange)="toggle(colour)">
      <span><field-colour-dot [colour]="colour" /> {{ colour | text }}</span>
    </ds-checkbox>
  }
  <p>{{ 'Without a choice, sellers can use every colour' | text }}</p>
</fieldset>`,
    styles: `
fieldset { display: grid; grid-template-columns: repeat(auto-fill, minmax(8em, 1fr)); gap: var(--space); margin: 0; padding: 0; border: 0; }
legend { padding: 0; font-weight: 600; }
p { grid-column: 1 / -1; margin: 0; color: var(--color-text-muted); }`,
    members: `
  protected readonly colours = COLOUR_NAMES;

  protected toggle(colour: string): void {
    const chosen = toggleItem(this.settings().options ?? [], colour);
    this.change({ options: chosen.length ? chosen : undefined });
  }
`,
    tests: [
      [
        'lets the market sell only some colours',
        `
  const changed = edit($Settings, undefined, { options: ['Black'] });

  await userEvent.click(await screen.findByLabelText('White'));

  expect(changed).toHaveBeenLastCalledWith(
    expect.objectContaining({ options: ['Black', 'White'] }),
  );`,
      ],
    ],
  }),
  shows: [
    ['Navy', 'Navy'],
    [['Black', 'Gold'], 'Black Gold'],
    ['#0af', '#0af'],
    ['Midnight dream', 'Midnight dream'],
  ],
  hides: ['', [], 12, null, { name: 'Navy' }],
  short: [
    ['TableCell', ['Black', 'Gold', 'Red'], 'Black +2'],
    ['ComparisonCell', 'Navy', 'Navy'],
  ],
  tests: [
    [
      'paints names and codes, and nothing it does not know',
      `
  expect(codeOf('navy')).toBe('#1c2b52');
  expect(codeOf('#0AF')).toBe('#00aaff');
  expect(codeOf('Midnight dream')).toBeUndefined();`,
    ],
    [
      'names every dot on a card',
      `
  show($CardLabel, ['Navy', 'Gold']);

  await screen.findByRole('img', { name: 'Navy' });
  screen.getByRole('img', { name: 'Gold' });`,
    ],
    [
      'adds colours by their name and takes them away again',
      `
  const changed = edit($FormInput, ['Black']);

  await userEvent.click(await screen.findByRole('radio', { name: 'Gold' }));
  expect(changed).toHaveBeenLastCalledWith(['Black', 'Gold']);

  await userEvent.click(await screen.findByRole('button', { name: 'Remove Black' }));
  expect(changed).toHaveBeenLastCalledWith(['Gold']);`,
    ],
  ],
};

const size = {
  type: 'string',
  model: `
${readWord('Size')}

/** Letters in the order of the shelf. Numbers sort by themselves. */
const LETTERS = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL'];

/** From small to large, however the market or the filter lists them. */
export function sortSizes(sizes: readonly string[]): string[] {
  const place = (size: string) => LETTERS.indexOf(size.toUpperCase());
  return [...sizes].sort(
    (one, other) =>
      place(one) - place(other) ||
      one.localeCompare(other, 'en', { numeric: true }),
  );
}

/** Sizes most markets need, to start from. */
export const SIZE_CHARTS: readonly {
  readonly name: string;
  readonly unit?: string;
  readonly sizes: readonly string[];
}[] = [
  { name: 'Letters', sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
  {
    name: 'European shoes',
    unit: 'EU',
    sizes: ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46'],
  },
  {
    name: 'British shoes',
    unit: 'UK',
    sizes: ['3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
  },
];`,
  pipes: {
    size: {
      doc: 'Such as "M", or "EU 42" when the attribute says whose sizes they are.',
      takes: 'system?: string',
      code: `return system ? \`\${this.texts.text(system)}\\u00a0\${value}\` : value;`,
    },
  },
  display: {
    template: `
@if (value(); as size) {
  <span class="size">{{ size | size: attribute().unit }}</span>
}`,
    styles: `
.size { display: inline-block; min-inline-size: 2em; padding: var(--space) calc(var(--space) * 2); border: 1px solid var(--color-border); border-radius: var(--radius); text-align: center; font-weight: 600; }`,
  },
  cardLabel: {
    template: `
@if (value(); as size) {
  {{ 'Size {size}' | text: { size: (size | size: attribute().unit) } }}
}`,
  },
  filter: {
    reads: 'chosen',
    template: `
<ds-chip-group [label]="attribute().label | text">
  @for (size of sizes(); track size) {
    <ds-chip selectable [selected]="value().includes(size)" (selectedChange)="toggle(size)">{{ size }}</ds-chip>
  }
</ds-chip-group>`,
    members: `
  protected readonly sizes = computed(() =>
    sortSizes(this.attribute().options ?? SIZE_CHARTS[0].sizes),
  );

  protected toggle(size: string): void {
    const chosen = toggleItem(this.value(), size);
    this.valueChange.emit(chosen.length ? sortSizes(chosen) : undefined);
  }`,
    tests: [
      [
        'lists sizes from small to large',
        `
  const changed = edit($Filter, undefined, { options: ['XL', 'S', '10', '9', 'M'] });
  await expect
    .poll(() => screen.queryAllByRole('button').map((one) => one.textContent.trim()))
    .toEqual(['9', '10', 'S', 'M', 'XL']);

  await userEvent.click(screen.getByRole('button', { name: 'XL' }));
  await userEvent.click(screen.getByRole('button', { name: 'S' }));

  expect(changed).toHaveBeenLastCalledWith(['S', 'XL']);`,
      ],
    ],
  },
  formInput: {
    template: `
@if (sizes().length) {
  <ds-segmented-control [label]="attribute().label | text" [value]="value() ?? ''" (valueChange)="valueChange.emit($event)">
    @for (size of sizes(); track size) {
      <ds-segmented-option [value]="size">{{ size }}</ds-segmented-option>
    }
  </ds-segmented-control>
} @else {
  <input dsInput autocomplete="off" autocapitalize="characters" [attr.aria-label]="attribute().label | text" [required]="attribute().required ?? false" [value]="value() ?? ''" (valueChange)="valueChange.emit($event.trim() || undefined)" />
}`,
    styles: `
:host { display: block; overflow-x: auto; }`,
    members: `
  protected readonly sizes = computed(() =>
    sortSizes(this.attribute().options ?? []),
  );`,
  },
  comparisonCell: 'value() | size: attribute().unit',
  tableCell: 'value() | size',
  settings: optionSettings({
    filter: 'list',
    label: 'Sizes',
    help: 'They are sorted for you',
    typed: ['S', 'M'],
    template: `
<div class="charts">
  @for (chart of charts; track chart.name) {
    <button dsButton type="button" variant="secondary" (click)="change({ options: chart.sizes, unit: chart.unit })">{{ chart.name | text }}</button>
  }
</div>`,
    styles: `
.charts { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2); }`,
    members: `
  protected readonly charts = SIZE_CHARTS;
`,
    tests: [
      [
        'fills in a whole chart at once',
        `
  const changed = edit($Settings);

  await userEvent.click(await screen.findByRole('button', { name: 'Letters' }));

  expect(changed).toHaveBeenLastCalledWith({
    ...attribute,
    options: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    unit: undefined,
  });`,
      ],
    ],
  }),
  shows: [
    ['M', 'M'],
    [42, 'EU 42', { unit: 'EU' }],
  ],
  hides: ['', null, ['M'], { size: 'M' }],
  short: [
    ['CardLabel', 'M', 'Size M'],
    ['TableCell', '42', '42', { unit: 'EU' }],
    ['ComparisonCell', '42', 'EU 42', { unit: 'EU' }],
  ],
  tests: [
    [
      'chooses one of the sizes of the market',
      `
  const changed = edit($FormInput, 'M', { options: ['L', 'M', 'S'] });

  await userEvent.click(await screen.findByRole('radio', { name: 'L' }));

  expect(changed).toHaveBeenLastCalledWith('L');`,
    ],
    [
      'takes any size when the market has no list',
      `
  const changed = edit($FormInput);

  await userEvent.type(await screen.findByRole('textbox'), '7 1/2');

  expect(changed).toHaveBeenLastCalledWith('7 1/2');`,
    ],
  ],
};

const gradeScale = `
/** The scale of the market from best to worst, or one that fits used things. */
export function scaleOf({
  options,
}: Pick<AttributeDefinition, 'options'>): readonly string[] {
  return options?.length
    ? options
    : ['New', 'Like new', 'Very good', 'Good', 'Fair'];
}`;

const grade = {
  type: 'string',
  model: `
${readWord('Grade')}
${gradeScale}

/** How far down the scale a grade is, from 0 for the best to 1. Not for unknown ones. */
export function depthOf(
  grade: string,
  scale: readonly string[],
): number | undefined {
  const place = scale.indexOf(grade);
  if (place < 0) return undefined;
  return scale.length > 1 ? place / (scale.length - 1) : 0;
}`,
  display: {
    template: `
@if (value(); as grade) {
  <ds-badge [tone]="tone()">{{ grade | text }}</ds-badge>
  @if (place(); as place) {
    <span class="place">{{ '{place} of {all}, 1 is the best' | text: { place, all: scale().length } }}</span>
  }
}`,
    styles: `
:host { display: inline-flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); }
.place { color: var(--color-text-muted); font-size: 0.875em; }`,
    members: `
  protected readonly scale = computed(() => scaleOf(this.attribute()));
  /** Nothing for a grade that isn't on the scale. */
  protected readonly place = computed(
    () => this.scale().indexOf(this.value() ?? '') + 1,
  );
  protected readonly tone = computed<BadgeTone>(() => {
    const depth = depthOf(this.value() ?? '', this.scale());
    if (depth === undefined) return 'neutral';
    if (depth < 0.5) return 'success';
    return depth < 1 ? 'neutral' : 'warning';
  });`,
  },
  cardLabel: 'value() | text',
  filter: {
    doc: 'Beside the search results. Whoever is fine with "good" is fine with "like new".',
    reads: 'chosen',
    template: `
<ds-radio [label]="attribute().label | text" [value]="worst()" (valueChange)="choose($event)">
  <ds-radio-option value="">{{ 'Any' | text }}</ds-radio-option>
  @for (grade of scale().slice(0, -1); track grade) {
    <ds-radio-option [value]="grade">
      {{ ($first ? '{grade}' : '{grade} or better') | text: { grade: (grade | text) } }}
    </ds-radio-option>
  }
</ds-radio>`,
    members: `
  protected readonly scale = computed(() => scaleOf(this.attribute()));
  /** The lowest grade among what is filtered by. */
  protected readonly worst = computed(
    () => this.scale().findLast((grade) => this.value().includes(grade)) ?? '',
  );

  protected choose(grade: string): void {
    const scale = this.scale();
    this.valueChange.emit(
      grade ? scale.slice(0, scale.indexOf(grade) + 1) : undefined,
    );
  }`,
    tests: [
      [
        'filters by a grade and everything better',
        `
  const changed = edit($Filter);

  await userEvent.click(await screen.findByRole('radio', { name: 'Very good or better' }));
  expect(changed).toHaveBeenLastCalledWith(['New', 'Like new', 'Very good']);

  await userEvent.click(screen.getByRole('radio', { name: 'Any' }));
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
      ],
    ],
  },
  formInput: {
    template: `
<ds-radio appearance="card" [label]="attribute().label | text" [required]="attribute().required ?? false" [value]="value() ?? ''" (valueChange)="valueChange.emit($event)">
  @for (grade of scale(); track grade) {
    <ds-radio-option [value]="grade" [description]="$first ? ('The best there is' | text) : $last ? ('The lowest one' | text) : undefined">{{ grade | text }}</ds-radio-option>
  }
</ds-radio>`,
    members: `
  protected readonly scale = computed(() => scaleOf(this.attribute()));`,
  },
  comparisonCell: {
    doc: 'Next to other listings: dots show at once which one is better.',
    template: `
@if (value(); as grade) {
  {{ grade | text }}
  <span class="dots" aria-hidden="true">
    @for (step of steps(); track $index) {
      <span [class.filled]="step"></span>
    }
  </span>
}`,
    styles: `
.dots { display: flex; gap: var(--space); margin-block-start: var(--space); }
.dots span { inline-size: 8px; block-size: 8px; border: 1px solid var(--color-text-muted); border-radius: 50%; }
.dots .filled { border-color: var(--color-primary); background: var(--color-primary); }`,
    members: `
  /** All filled for the best grade, one for the lowest. */
  protected readonly steps = computed(() => {
    const scale = scaleOf(this.attribute());
    const place = scale.indexOf(this.value() ?? '');
    return place < 0
      ? []
      : scale.map((_, index) => index < scale.length - place);
  });`,
  },
  tableCell: 'value() | text',
  settings: optionSettings({
    filter: 'list',
    label: 'Grades',
    help: 'From best to worst',
    typed: ['A', 'B'],
  }),
  shows: [
    ['New', 'New1 of 5, 1 is the best'],
    ['B', 'B2 of 3, 1 is the best', { options: ['A', 'B', 'C'] }],
    ['Loved to bits', 'Loved to bits'],
  ],
  hides: ['', null, ['New'], {}],
  short: [
    ['CardLabel', 'Like new', 'Like new'],
    ['TableCell', 'Good', 'Good'],
    ['ComparisonCell', 'Good', 'Good'],
  ],
  tests: [
    [
      'asks for one grade of the scale',
      `
  const changed = edit($FormInput, undefined, { options: ['A', 'B', 'C'] });

  await userEvent.click(await screen.findByRole('radio', { name: 'B' }));

  expect(changed).toHaveBeenLastCalledWith('B');`,
    ],
  ],
};

const letterScale = `
const SCALES: Readonly<Record<string, readonly string[]>> = {
  'A to G': ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
  'A+++ to D': ['A+++', 'A++', 'A+', 'A', 'B', 'C', 'D'],
  'A+ to H': ['A+', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
};`;

const energyClass = {
  type: 'string',
  model: `
/** The scales on labels: appliances, older appliances and buildings. */
export ${letterScale.trim()}

/** From best to worst. Appliances have A to G unless the market says otherwise. */
export function classesOf({
  options,
}: Pick<AttributeDefinition, 'options'>): readonly string[] {
  return options?.length ? options : SCALES['A to G'];
}

/** A letter and at most three plusses: \`a++\` is \`A++\`. */
export function readEnergyClass(value: unknown): string | undefined {
  const letter = textIn(value)?.toUpperCase();
  return letter && /^[A-H]\\+{0,3}$/.test(letter) ? letter : undefined;
}`,
  extra: {
    'energy-letter/energy-letter.ts': `
import { Component, computed, input } from '@angular/core';

/** One class as on the label: green for the best, red for the worst. */
@Component({
  selector: 'field-energy-letter',
  template: '{{ letter() }}',
  styles: \`
    :host {
      display: inline-block;
      box-sizing: border-box;
      min-inline-size: 2.5em;
      padding: 0.1em 0.9em 0.1em 0.5em;
      /* From green over yellow to red, in the colors of the market. */
      background: color-mix(in oklab, var(--from) calc(100% - var(--share)), var(--to) var(--share));
      clip-path: polygon(0 0, calc(100% - 0.6em) 0, 100% 50%, calc(100% - 0.6em) 100%, 0 100%);
      color: var(--color-text);
      font-weight: 700;
      --from: color-mix(in oklab, var(--color-success) 45%, var(--color-background));
      --to: color-mix(in oklab, var(--color-warning) 45%, var(--color-background));
    }

    :host(.low) {
      --from: color-mix(in oklab, var(--color-warning) 45%, var(--color-background));
      --to: color-mix(in oklab, var(--color-danger) 45%, var(--color-background));
    }
  \`,
  host: { '[class.low]': 'depth() > 0.5', '[style.--share]': 'share()' },
})
export class EnergyLetter {
  readonly letter = input.required<string>();
  /** All classes from best to worst. */
  readonly scale = input.required<readonly string[]>();

  /** From 0 for the best to 1 for the worst. */
  protected readonly depth = computed(() => {
    const place = this.scale().indexOf(this.letter());
    return Math.max(0, place) / Math.max(1, this.scale().length - 1);
  });
  /** How far it is through its half of the colors. */
  protected readonly share = computed(() => {
    const depth = this.depth();
    return \`\${Math.round((depth > 0.5 ? depth - 0.5 : depth) * 200)}%\`;
  });
}`,
  },
  parts: {
    'field-energy-letter': ['EnergyLetter', '../energy-letter/energy-letter'],
  },
  display: {
    doc: 'On the page of a listing, as on the label: the whole scale, and where this one is.',
    template: `
@if (value(); as own) {
  <div role="img" [attr.aria-label]="'Energy class {own}, on a scale from {best} to {worst}' | text: { own, best: scale()[0], worst: scale().at(-1)! }">
    @for (letter of scale(); track letter) {
      <field-energy-letter [class.own]="letter === own" [style.inline-size.em]="3 + $index * 0.8" [letter]="letter" [scale]="scale()" />
    }
  </div>
}`,
    styles: `
div { display: grid; justify-items: start; gap: 2px; font-size: 0.875em; }
field-energy-letter:not(.own) { opacity: 0.55; }
.own { font-size: 1.5em; }`,
    members: `
  /** A class the scale doesn't have still belongs on the label. */
  protected readonly scale = computed(() => {
    const classes = classesOf(this.attribute());
    const own = this.value();
    return own && !classes.includes(own) ? [own, ...classes] : classes;
  });`,
  },
  cardLabel: {
    template: `
@if (value(); as own) {
  <field-energy-letter [letter]="own" [scale]="scale()" />
}`,
    members: `
  protected readonly scale = computed(() => classesOf(this.attribute()));`,
  },
  filter: {
    doc: 'Beside the search results: one press for a class and everything better.',
    reads: 'chosen',
    template: `
<div role="radiogroup" [attr.aria-label]="'The lowest class' | text">
  @for (letter of scale(); track letter) {
    <label>
      <input type="radio" [name]="name" [checked]="letter === worst()" [attr.aria-label]="($first ? '{letter}' : '{letter} or better') | text: { letter }" (change)="choose(letter)" />
      <field-energy-letter [letter]="letter" [scale]="scale()" />
    </label>
  }
</div>
@if (worst()) {
  <button dsButton type="button" variant="ghost" (click)="valueChange.emit(undefined)">{{ 'Any class' | text }}</button>
}`,
    styles: `
div { display: flex; flex-wrap: wrap; gap: var(--space); }
label { position: relative; display: grid; align-items: center; border-radius: var(--radius); cursor: pointer; }
input { position: absolute; opacity: 0; }
label:has(:checked) { outline: 2px solid var(--color-primary); }
label:has(:focus-visible) { outline: 2px solid var(--color-focus); outline-offset: 2px; }
@media (pointer: coarse) { label { min-inline-size: 44px; min-block-size: 44px; } }`,
    members: `
  protected readonly scale = computed(() => classesOf(this.attribute()));
  protected readonly worst = computed(() =>
    this.scale().findLast((letter) => this.value().includes(letter)),
  );
  protected readonly name = inject(UniqueIds).next('field-energy-class');

  protected choose(letter: string): void {
    const scale = this.scale();
    this.valueChange.emit(scale.slice(0, scale.indexOf(letter) + 1));
  }`,
    tests: [
      [
        'filters by a class and everything better',
        `
  const changed = edit($Filter);

  await userEvent.click(await screen.findByRole('radio', { name: 'C or better' }));
  expect(changed).toHaveBeenLastCalledWith(['A', 'B', 'C']);

  await userEvent.click(await screen.findByRole('button', { name: 'Any class' }));
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
      ],
    ],
  },
  formInput: {
    template: `
<select dsSelect [attr.aria-label]="attribute().label | text" [placeholder]="'Look for it on the label' | text" [required]="attribute().required ?? false" [options]="classes()" [value]="value() ?? ''" (valueChange)="valueChange.emit($event || undefined)"></select>`,
    members: `
  protected readonly classes = computed<SelectOption[]>(() =>
    classesOf(this.attribute()).map((letter) => ({
      value: letter,
      label: letter,
    })),
  );`,
  },
  comparisonCell: {
    template: `
@if (value(); as own) {
  <field-energy-letter [letter]="own" [scale]="scale()" />
}`,
    members: `
  protected readonly scale = computed(() => classesOf(this.attribute()));`,
  },
  tableCell: 'value()',
  settings: settings({
    filter: 'list',
    template: `
<ds-form-field [label]="'Scale on the label' | text">
  <select dsSelect [options]="scales()" [value]="current()" (valueChange)="use($event)"></select>
</ds-form-field>`,
    members: `
  protected readonly scales = computed<SelectOption[]>(() =>
    Object.keys(SCALES).map((name) => ({
      value: name,
      label: this.texts.text(name),
    })),
  );
  protected readonly current = computed(() => {
    const classes = classesOf(this.settings()).join();
    return (
      Object.keys(SCALES).find((name) => SCALES[name].join() === classes) ?? ''
    );
  });

  protected use(scale: string): void {
    this.change({ options: SCALES[scale] });
  }
`,
    tests: [
      [
        'lets the market choose the scale for what it sells',
        `
  const changed = edit($Settings);

  await userEvent.selectOptions(await screen.findByLabelText('Scale on the label'), 'A+++ to D');

  expect(changed).toHaveBeenLastCalledWith(
    expect.objectContaining({
      options: ['A+++', 'A++', 'A+', 'A', 'B', 'C', 'D'],
    }),
  );`,
      ],
    ],
  }),
  shows: [
    ['B', 'ABCDEFG'],
    ['a++', 'A++ABCDEFG'],
  ],
  hides: ['good', 'Z', 1, null, ['A']],
  short: [
    ['CardLabel', 'a', 'A'],
    ['TableCell', 'B', 'B'],
    ['ComparisonCell', 'G', 'G'],
  ],
  tests: [
    [
      'says where the class is on the scale',
      `
  show($Display, 'B');

  await screen.findByRole('img', {
    name: 'Energy class B, on a scale from A to G',
  });`,
    ],
    [
      'asks for a class of the scale the market uses',
      `
  const changed = edit($FormInput, undefined, { options: ['A+', 'A', 'B'] });

  await screen.findByRole('option', { name: 'A+' });
  await userEvent.selectOptions(screen.getByRole('combobox'), 'A+');

  expect(changed).toHaveBeenLastCalledWith('A+');`,
    ],
  ],
};

export const choices = {
  'yes or no': yesOrNo,
  'single choice': singleChoice,
  'multiple choice': multipleChoice,
  colour,
  size,
  grade,
  'energy class': energyClass,
};
