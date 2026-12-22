import {
  checkboxFilter,
  nameFilter,
  partsInput,
  presenceFilter,
  settings,
  severalPicker,
  typedInput,
} from '../surfaces.mjs';

const COUNTRY_CODES =
  'AD AE AF AG AL AM AO AR AT AU AZ BA BB BD BE BF BG BH BI BJ BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FM FR GA GB GD GE GH GM GN GQ GR GT GW GY HK HN HR HT HU ID IE IL IN IQ IR IS IT JM JO JP KE KG KH KI KM KN KP KR KW KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MM MN MR MT MU MV MW MX MY MZ NA NE NG NI NL NO NP NR NZ OM PA PE PG PH PK PL PS PT PW PY QA RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SY SZ TD TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VN VU WS YE ZA ZM ZW';

const countryList = `
/** ISO 3166. Their names come from the browser, in every language. */
const COUNTRIES: readonly string[] =
  '${COUNTRY_CODES}'.split(' ');

export function readCountryCode(value: unknown): string | undefined {
  const code = textIn(value)?.toUpperCase();
  return code && COUNTRIES.includes(code) ? code : undefined;
}

export function nameOfCountry(code: string, language: string): string {
  return new Intl.DisplayNames(language, { type: 'region' }).of(code) ?? code;
}

/** Sorted by name, which is different in every language. */
export function countryOptions(
  language: string,
  codes: readonly string[] = COUNTRIES,
): { value: string; label: string }[] {
  return codes
    .filter((code) => COUNTRIES.includes(code))
    .map((code) => ({ value: code, label: nameOfCountry(code, language) }))
    .sort((one, other) => one.label.localeCompare(other.label, language));
}`;

const countryPipe = {
  doc: '"Austria" for `AT`, in the language of the market.',
  from: 'string | undefined',
  code: 'return nameOfCountry(value, this.texts.language());',
};

const country = {
  type: 'string',
  read: 'readCountryCode',
  model: `${countryList}

/** Two letters make a flag. Windows shows the letters instead. */
export function flagOf(code: string): string {
  return code.replace(/./g, (letter) =>
    String.fromCodePoint(127397 + letter.charCodeAt(0)),
  );
}`,
  pipes: {
    country: countryPipe,
    flag: {
      doc: 'The flag, which always needs the name next to it.',
      from: 'string | undefined',
      code: 'return flagOf(value);',
    },
  },
  display: {
    template: `
<span aria-hidden="true">{{ value() | flag }}</span> {{ value() | country }}`,
  },
  cardLabel: {
    template: `
@if (value(); as code) {
  <span role="img" [attr.aria-label]="code | country" [title]="code | country">{{ code | flag }}</span>
  <span aria-hidden="true">{{ code }}</span>
}`,
    styles: `
:host { display: inline-flex; gap: var(--space); }`,
  },
  filter: {
    ...severalPicker({
      options:
        'countryOptions(this.texts.language(), this.attribute().options)',
      pipe: 'country',
      chosen: 'value()',
      emit: 'this.valueChange.emit(next.length ? next : undefined)',
      label: 'attribute().label | text',
      empty: 'No country has this name',
    }),
    reads: 'chosen',
    tests: [
      [
        'finds countries while people type',
        `
  const changed = edit($Filter);
  const field = await screen.findByRole<HTMLInputElement>('combobox');

  await userEvent.type(field, 'austri{Enter}');
  expect(changed).toHaveBeenLastCalledWith(['AT']);
  expect(field.value).toBe('');

  await userEvent.type(field, 'portu{Enter}');
  expect(changed).toHaveBeenLastCalledWith(['AT', 'PT']);

  await userEvent.click(await screen.findByRole('button', { name: 'Remove Austria' }));
  expect(changed).toHaveBeenLastCalledWith(['PT']);`,
      ],
    ],
  },
  formInput: {
    template: `
<ds-combobox [label]="attribute().label | text" [placeholder]="'Type to find a country' | text" [emptyLabel]="'No country has this name' | text" [clearLabel]="'Clear' | text" [required]="attribute().required ?? false" [options]="options()" [value]="value() ?? ''" (valueChange)="valueChange.emit($event || undefined)" />`,
    members: `
  protected readonly options = computed<ComboboxOption[]>(() =>
    countryOptions(this.texts.language(), this.attribute().options),
  );`,
  },
  comparisonCell: 'value() | country',
  tableCell: 'value() | country',
  settings: (() => {
    const picker = severalPicker({
      options: 'countryOptions(this.texts.language())',
      pipe: 'country',
      chosen: 'settings().options ?? []',
      emit: 'this.change({ options: next.length ? next : undefined })',
      label: "'Countries sellers can choose' | text",
      empty: 'No country has this name',
    });
    return settings({
      filter: 'list',
      template: `
<fieldset>
  <legend>{{ 'Countries sellers can choose' | text }}</legend>
  ${picker.template}
  <p>{{ 'Without a choice, sellers can use every country' | text }}</p>
</fieldset>`,
      styles: `
fieldset { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2); margin: 0; padding: 0; border: 0; }
legend { padding: 0; font-weight: 600; }
ds-combobox, p { flex-basis: 100%; min-inline-size: 0; }
p { margin: 0; color: var(--color-text-muted); }`,
      members: `${picker.members}\n`,
      tests: [
        [
          'lets the market offer only some countries',
          `
  const changed = edit($Settings);

  await userEvent.type(await screen.findByRole('combobox'), 'austri{Enter}');

  expect(changed).toHaveBeenLastCalledWith({ ...attribute, options: ['AT'] });`,
        ],
      ],
    });
  })(),
  shows: [
    ['AT', '🇦🇹 Austria'],
    ['pt', '🇵🇹 Portugal'],
  ],
  hides: ['XX', 'Austria', '', 43, null],
  short: [
    ['CardLabel', 'AT', '🇦🇹AT'],
    ['TableCell', 'AT', 'Austria'],
    ['ComparisonCell', 'PT', 'Portugal'],
  ],
  tests: [
    [
      'names countries in the language of the market',
      `
  useMarket({ language: 'de' });
  const { read } = show($TableCell, 'AT');

  await expect.poll(read).toBe('Österreich');`,
    ],
    [
      'offers sellers only the countries of the market',
      `
  const changed = edit($FormInput, undefined, { options: ['DE', 'AT'] });

  await userEvent.click(await screen.findByRole('combobox'));
  await expect
    .poll(() => screen.queryAllByRole('option').map((one) => one.textContent.trim()))
    .toEqual(['Austria', 'Germany']);
  await userEvent.click(screen.getByRole('option', { name: 'Germany' }));

  expect(changed).toHaveBeenLastCalledWith('DE');`,
    ],
  ],
};

const language = {
  type: 'readonly string[]',
  model: `
/** What the settings and the filter offer when the market chose nothing. */
export const COMMON_LANGUAGES: readonly string[] = 'en de fr es it pt nl pl cs hu ro sv da no fi el tr uk ru ar he hi zh ja ko'.split(' ');

/** One or more codes such as \`de\` or \`pt-BR\`. */
export function readLanguage(value: unknown): readonly string[] | undefined {
  const codes = (Array.isArray(value) ? value : [value]).flatMap((one) => {
    const code = textIn(one)?.replace('_', '-');
    return code && /^[a-z]{2,3}(-[a-z\\d]{2,8})*$/i.test(code)
      ? Intl.getCanonicalLocales(code)
      : [];
  });
  return codes.length ? [...new Set(codes)] : undefined;
}

export function languageOptions(
  language: string,
  codes: readonly string[] = COMMON_LANGUAGES,
): { value: string; label: string }[] {
  const names = new Intl.DisplayNames(language, { type: 'language' });
  return codes
    .map((code) => ({ value: code, label: names.of(code) ?? code }))
    .sort((one, other) => one.label.localeCompare(other.label, language));
}`,
  pipes: {
    language: {
      doc: '"German and Italian" for `de` and `it`, in the language of the market.',
      from: 'string | readonly string[] | undefined',
      code: `
    const language = this.texts.language();
    const names = new Intl.DisplayNames(language, { type: 'language' });
    const codes = typeof value === 'string' ? [value] : value;
    return joinWords(codes.map((code) => names.of(code) ?? code), language);`,
    },
  },
  display: {
    doc: 'On the page of a listing. Each language calls itself what its speakers call it, too.',
    template: `
@if (value()?.length === 1) {
  {{ value() | language }}
} @else if (value(); as codes) {
  <ul>
    @for (code of codes; track code) {
      <li>{{ code | language }}</li>
    }
  </ul>
}`,
    styles: `
ul { display: flex; flex-wrap: wrap; gap: var(--space) calc(var(--space) * 3); margin: 0; padding: 0; list-style: none; }`,
  },
  cardLabel: {
    doc: 'On a card, by their codes: "DE, EN". Screen readers hear the names.',
    template: `
@if (value(); as codes) {
  <span role="img" [attr.aria-label]="codes | language">{{ codes.join(', ').toUpperCase() }}</span>
}`,
  },
  filter: checkboxFilter({
    options: 'this.attribute().options ?? COMMON_LANGUAGES',
    label: 'option | language',
    test: {
      options: ['de', 'en', 'it'],
      pick: ['de', 'it'],
      names: ['German', 'Italian'],
    },
  }),
  formInput: {
    ...severalPicker({
      options:
        'languageOptions(this.texts.language(), this.attribute().options)',
      pipe: 'language',
      chosen: 'value() ?? []',
      emit: 'this.valueChange.emit(next.length ? next : undefined)',
      label: 'attribute().label | text',
      empty: 'No language has this name',
    }),
  },
  comparisonCell: 'value() | language',
  tableCell: 'value() | language',
  settings: settings({
    filter: 'list',
    template: `
<fieldset>
  <legend>{{ 'Languages to choose from' | text }}</legend>
  @for (code of codes; track code) {
    <ds-checkbox [checked]="settings().options?.includes(code) ?? false" (checkedChange)="toggle(code)">{{ code | language }}</ds-checkbox>
  }
</fieldset>`,
    styles: `
fieldset { display: grid; grid-template-columns: repeat(auto-fill, minmax(9em, 1fr)); gap: var(--space); margin: 0; padding: 0; border: 0; }
legend { padding: 0; font-weight: 600; }`,
    members: `
  protected readonly codes = COMMON_LANGUAGES;

  protected toggle(code: string): void {
    const chosen = toggleItem(this.settings().options ?? [], code);
    this.change({ options: chosen.length ? chosen : undefined });
  }
`,
    tests: [
      [
        'lets the market choose which languages matter',
        `
  const changed = edit($Settings);

  await userEvent.click(await screen.findByLabelText('German'));
  await userEvent.click(screen.getByLabelText('Czech'));

  expect(changed).toHaveBeenLastCalledWith({
    ...attribute,
    options: ['de', 'cs'],
  });`,
      ],
    ],
  }),
  shows: [
    ['de', 'German'],
    [['de', 'pt-br'], 'GermanBrazilian Portuguese'],
  ],
  hides: ['', 'German', 49, [], null],
  short: [
    ['CardLabel', ['de', 'en'], 'DE, EN'],
    ['TableCell', ['de', 'en', 'it'], 'German, English, and Italian'],
    ['ComparisonCell', 'cs', 'Czech'],
  ],
  tests: [
    [
      'adds languages one after the other',
      `
  const changed = edit($FormInput, ['de']);
  const field = await screen.findByRole('combobox');

  await userEvent.type(field, 'ital{Enter}');
  expect(changed).toHaveBeenLastCalledWith(['de', 'it']);

  await userEvent.click(await screen.findByRole('button', { name: 'Remove German' }));
  expect(changed).toHaveBeenLastCalledWith(['it']);`,
    ],
  ],
};

const EXACT = { settings: { exact: true } };
const isExact = `
  protected readonly isExact = computed(() =>
    isSpot(this.attribute().settings),
  );`;
const placeNames = nameFilter({
  placeholder: 'A town or a region',
  options: ['Graz', 'Linz', 'Vienna'],
  typed: 'Graz',
});
const onMap = presenceFilter('Only with a place on the map');
const pointInput = typedInput({
  type: 'Coordinates',
  attributes:
    'type="text" autocomplete="off" spellcheck="false" placeholder="48.2082, 16.3738"',
  read: 'parseCoordinates(text)',
  write: '`${value.latitude}, ${value.longitude}`',
  same: 'JSON.stringify(parseCoordinates(previous.value)) === JSON.stringify(value)',
  problem: 'Copy the numbers from a map, such as 48.2082, 16.3738',
  before: `
<button dsButton type="button" variant="ghost" [disabled]="isLooking()" (click)="useHere()"><ds-icon name="map-pin" /> {{ 'Use where I am' | text }}</button>`,
  after: `
@if (isLost()) {
  <p role="alert">{{ 'Your device does not say where you are' | text }}</p>
}`,
  members: `
  protected readonly isLooking = signal(false);
  protected readonly isLost = signal(false);

  protected useHere(): void {
    this.isLooking.set(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        this.isLooking.set(false);
        this.isLost.set(false);
        // Four decimals are about ten meters, and more is nobody's business.
        this.type(
          \`\${coords.latitude.toFixed(4)}, \${coords.longitude.toFixed(4)}\`,
        );
      },
      () => {
        this.isLooking.set(false);
        this.isLost.set(true);
      },
    );
  }`,
});

const townInput = partsInput({
  type: 'Place',
  read: 'readPlace(draft)',
  parts: [
    {
      name: 'name',
      label: 'Town',
      attributes:
        'autocomplete="address-level2" [required]="attribute().required ?? false"',
    },
    {
      name: 'region',
      label: 'Region',
      attributes: 'autocomplete="address-level1"',
    },
    {
      name: 'country',
      label: 'Country',
      attributes: 'autocomplete="country"',
      options: 'countries()',
    },
  ],
  members: `
  protected readonly countries = computed<SelectOption[]>(() =>
    countryOptions(this.texts.language()),
  );`,
  tests: [
    [
      'needs a town, and takes what else there is to say',
      `
  const changed = edit($FormInput);

  await userEvent.type(await screen.findByLabelText('Region'), 'Styria');
  expect(changed).toHaveBeenLastCalledWith(undefined);
  await userEvent.type(screen.getByLabelText('Town'), 'Bad Aussee');
  await userEvent.selectOptions(screen.getByLabelText('Country'), 'AT');

  expect(changed).toHaveBeenLastCalledWith({
    name: 'Bad Aussee',
    region: 'Styria',
    country: 'AT',
  });`,
    ],
  ],
});
const placeInput = {
  ...townInput,
  template: `
@if (isExact()) {
  <field-point-input [attribute]="attribute()" [value]="point()" (valueChange)="place($event)" />
} @else {
  ${townInput.template.trim()}
}`,
  members: `${isExact}
  protected readonly point = computed(() => pointIn(this.value()));
${townInput.members}

  /** What the place is called stays as it was. */
  protected place(point: Coordinates | undefined): void {
    this.valueChange.emit(
      readPlace({
        ...this.value(),
        ...(point ?? { latitude: undefined, longitude: undefined }),
      }),
    );
  }`,
  tests: [
    ...townInput.tests,
    [
      'takes what people copy from a map',
      `
  const changed = edit($FormInput, undefined, ${JSON.stringify(EXACT)});
  const field = await screen.findByRole<HTMLInputElement>('textbox');

  await userEvent.click(field);
  await userEvent.paste('48.2082° N, 16.3738° E');

  expect(changed).toHaveBeenLastCalledWith({
    latitude: 48.2082,
    longitude: 16.3738,
  });
  expect(field.value).toBe('48.2082° N, 16.3738° E');`,
    ],
    [
      'finds out where somebody is',
      `
  vi.stubGlobal('navigator', {
    ...navigator,
    geolocation: {
      getCurrentPosition: (found: (position: unknown) => void) =>
        found({ coords: { latitude: 48.20821234, longitude: -16.3738 } }),
    },
  });
  const changed = edit($FormInput, undefined, ${JSON.stringify(EXACT)});

  fireEvent.click(await screen.findByRole('button', { name: 'Use where I am' }));

  expect(changed).toHaveBeenLastCalledWith({
    latitude: 48.2082,
    longitude: -16.3738,
  });
  vi.unstubAllGlobals();`,
    ],
  ],
};

const place = {
  type: 'Place',
  model: `
/** A town, a region, a neighborhood or a spot on the map: somewhere to go, not where to ring. */
export interface Place {
  readonly name?: string;
  readonly region?: string;
  /** Two letters, such as \`AT\`. */
  readonly country?: string;
  /** In degrees, always together with the longitude. */
  readonly latitude?: number;
  readonly longitude?: number;
}

/** Whether the market asks for a spot on the map, and not for a town. */
export function isSpot(settings: unknown): boolean {
  return partsOf(settings)['exact'] === true;
}

/** A name alone is enough, and so is a spot on the map. */
export function readPlace(value: unknown): Place | undefined {
  const parts = partsOf(typeof value === 'string' ? { name: value } : value);
  const { name, region, country } = parts;
  const known = textIn(name);
  const point = pointIn(parts);
  if (!known) return point;
  const around = textIn(region);
  const code = readCountryCode(country);
  return {
    name: known,
    ...(around ? { region: around } : {}),
    ...(code ? { country: code } : {}),
    ...point,
  };
}

/** In degrees, south and west are negative. */
export function pointIn(value: unknown): Coordinates | undefined {
  const { latitude, longitude } = partsOf(value);
  const north = finite(latitude);
  const east = finite(longitude);
  return north !== undefined &&
    east !== undefined &&
    Math.abs(north) <= 90 &&
    Math.abs(east) <= 180
    ? { latitude: north, longitude: east }
    : undefined;
}

/**
 * What maps let people copy: "48.2082, 16.3738", "48.2082° N, 16.3738° E" or
 * "48°12'30"N 16°22'26"E".
 */
export function parseCoordinates(text: string): Coordinates | undefined {
  const plain = /^\\s*(-?\\d+(?:\\.\\d+)?)\\s*[,;\\s]\\s*(-?\\d+(?:\\.\\d+)?)\\s*$/.exec(text);
  if (plain) {
    return pointIn({
      latitude: Number(plain[1]),
      longitude: Number(plain[2]),
    });
  }
  const angles = Array.from(
    text.matchAll(
      /(\\d+(?:\\.\\d+)?)\\s*°\\s*(?:(\\d+(?:\\.\\d+)?)\\s*['′]\\s*)?(?:(\\d+(?:\\.\\d+)?)\\s*["″]\\s*)?([NSEW])/gi,
    ),
    ([, degrees, minutes = '0', seconds = '0', side]) => ({
      side: side.toUpperCase(),
      angle:
        (Number(degrees) + Number(minutes) / 60 + Number(seconds) / 3600) *
        (/[SW]/i.test(side) ? -1 : 1),
    }),
  );
  const angle = (sides: string) =>
    angles.find(({ side }) => sides.includes(side))?.angle;
  return pointIn({ latitude: angle('NS'), longitude: angle('EW') });
}

/** Opens a map anybody can use, with a pin at the place. */
export function mapLinkOf({ latitude, longitude }: Coordinates): string {
  const place = buildQuery({ mlat: latitude, mlon: longitude });
  return \`https://www.openstreetmap.org/?\${place}#map=15/\${latitude}/\${longitude}\`;
}
${countryList}`,
  pipes: {
    place: {
      doc: 'Such as "Graz, Styria, Austria". Only the name when it is told to be short, and "48.2082° N, 16.3738° E" for a spot without one.',
      takes: "length?: 'short'",
      code: `
    const point = pointIn(value);
    if (!value.name) return point ? this.degrees(point) : '';
    if (length) return value.name;
    const country =
      value.country && nameOfCountry(value.country, this.texts.language());
    return [value.name, value.region, country].filter(Boolean).join(', ');
  }

  /** Four decimals are about ten meters. */
  private degrees({ latitude, longitude }: Coordinates): string {
    const write = (angle: number, positive: string, negative: string) => {
      const degrees = this.texts.number(Math.abs(angle), {
        maximumFractionDigits: 4,
      });
      return \`\${degrees}°\\u00a0\${angle < 0 ? negative : positive}\`;
    };
    return \`\${write(latitude, 'N', 'S')}, \${write(longitude, 'E', 'W')}\`;`,
    },
  },
  display: {
    template: `
@if (value(); as place) {
  <span><ds-icon name="map-pin" /> {{ place | place }}</span>
}
@if (map(); as map) {
  <a dsLink look="standalone" [href]="map" [newTabLabel]="'opens in a new tab' | text">{{ 'Show on a map' | text }}</a>
}`,
    styles: `
:host { display: flex; flex-wrap: wrap; gap: var(--space) calc(var(--space) * 3); font-variant-numeric: tabular-nums; }`,
    members: `
  protected readonly map = computed(() => {
    const point = pointIn(this.value());
    return point && mapLinkOf(point);
  });`,
  },
  parts: {
    'field-point-input': ['PointInput', '../point-input/point-input'],
  },
  extra: {
    'point-input/point-input.html': pointInput.template,
    'point-input/point-input.ts': `
import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { Coordinates } from '@marketplace/toolkit/geometry';
import { parseCoordinates } from '../place';

/** A spot on the map, the way people copy it, or where they are right now. */
@Component({
  selector: 'field-point-input',
  imports: [Button, Icon, Input, TextPipe],
  templateUrl: './point-input.html',
  styles: \`${pointInput.styles}\`,
})
export class PointInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Coordinates>();
  readonly valueChange = output<Coordinates | undefined>();
${pointInput.members}
}`,
  },
  cardLabel: {
    doc: 'On a card. Numbers say nothing there, but that it can be found on a map does.',
    template: `
@if (value(); as place) {
  @if (place.name) {
    {{ place | place: 'short' }}
  } @else {
    <span [title]="place | place"><ds-icon name="map-pin" /> {{ 'On the map' | text }}</span>
  }
}`,
  },
  filter: {
    reads: 'chosenOrFlag',
    template: `
@if (isExact()) {
  ${onMap.template.trim().replace('"value()"', '"value() === true"')}
} @else {
  ${placeNames.template.trim().replaceAll('value()', 'chosen()').replace('name.chosen()', 'name.value()')}
}`,
    styles: placeNames.styles,
    members: `${isExact}
  protected readonly chosen = computed(() => {
    const value = this.value();
    return value === true ? [] : value;
  });
${placeNames.members.replace('this.value()', 'this.chosen()')}`,
    tests: [
      ...placeNames.tests,
      ...onMap.tests.map(([name, code]) => [
        name,
        code.replace(
          'edit($Filter)',
          `edit($Filter, undefined, ${JSON.stringify(EXACT)})`,
        ),
      ]),
    ],
  },
  formInput: placeInput,
  comparisonCell: 'value() | place',
  tableCell: "value() | place: 'short'",
  settings: settings({
    filter: 'list',
    filterIs: "isExact() ? 'yes-no' : 'list'",
    members: `
  protected readonly isExact = computed(() =>
    isSpot(this.settings().settings),
  );

  /** A filter by names makes no sense for spots, and the other way around. */
  protected ask(exact: boolean): void {
    const { filter } = this.settings();
    this.setOwn({ exact: exact || undefined });
    if (filter) this.change({ filter: exact ? 'yes-no' : 'list' });
  }
`,
    template: `
<ds-switch labelFirst [checked]="isExact()" (checkedChange)="ask($event)">
  {{ 'Ask for a spot on the map' | text }}
</ds-switch>
@if (!isExact()) {
<ds-form-field [label]="'Places to filter by' | text" [help]="'Without any, people type a name' | text">
  <ds-tag-input [label]="'Places to filter by' | text" [removeLabel]="'Remove' | text" [value]="settings().options ?? []" (valueChange)="change({ options: $event.length ? $event : undefined })" />
</ds-form-field>
}`,
    tests: [
      [
        'lets the market ask for a spot, and changes the filter along',
        `
  const changed = edit($Settings, undefined, { filter: 'list' });

  await userEvent.click(await screen.findByLabelText('Ask for a spot on the map'));

  expect(changed).toHaveBeenLastCalledWith({
    ...attribute,
    ...${JSON.stringify(EXACT)},
    filter: 'yes-no',
  });`,
      ],
      [
        'lets the market list the places people look in',
        `
  const changed = edit($Settings);

  await userEvent.type(await screen.findByRole('textbox'), 'Graz,Linz{Enter}');

  expect(changed).toHaveBeenLastCalledWith({
    ...attribute,
    options: ['Graz', 'Linz'],
  });`,
      ],
    ],
  }),
  shows: [
    ['Graz', 'Graz'],
    [
      { name: 'Graz', region: 'Styria', country: 'AT' },
      'Graz, Styria, Austria',
    ],
    [{ name: 'Graz', country: 'Austria' }, 'Graz'],
    [
      { latitude: 48.20821, longitude: 16.3738 },
      '48.2082° N, 16.3738° EShow on a map',
    ],
    [{ latitude: -33.8568, longitude: -70 }, '33.8568° S, 70° WShow on a map'],
    [{ name: 'Graz', latitude: 47.07, longitude: 15.44 }, 'GrazShow on a map'],
  ],
  hides: [
    '',
    { region: 'Styria' },
    8010,
    null,
    [],
    { latitude: 91, longitude: 0 },
    { latitude: '48', longitude: '16' },
    { latitude: 48 },
    [48, 16],
  ],
  short: [
    ['CardLabel', { name: 'Graz', country: 'AT' }, 'Graz'],
    ['TableCell', { name: 'Graz', country: 'AT' }, 'Graz'],
    ['ComparisonCell', { name: 'Graz', country: 'AT' }, 'Graz, Austria'],
    ['CardLabel', { latitude: 48.2082, longitude: 16.3738 }, 'On the map'],
    ['TableCell', { latitude: 0, longitude: 0 }, '0° N, 0° E'],
    [
      'ComparisonCell',
      { latitude: 48.2082, longitude: 16.3738 },
      '48.2082° N, 16.3738° E',
    ],
  ],
  tests: [
    [
      'reads degrees with minutes and seconds',
      `
  expect(parseCoordinates('33°30\\'0"S 70°15\\'0"W')).toEqual({
    latitude: -33.5,
    longitude: -70.25,
  });
  expect(parseCoordinates('48.2 N')).toBeUndefined();
  expect(parseCoordinates('91, 16')).toBeUndefined();`,
    ],
  ],
};

const address = {
  type: 'Address',
  model: `
export interface Address {
  readonly street: string;
  /** Such as "2nd floor". */
  readonly extra?: string;
  readonly postcode?: string;
  readonly town: string;
  /** Two letters, such as \`AT\`. */
  readonly country: string;
}

export function readAddress(value: unknown): Address | undefined {
  const { street, extra, postcode, town, country } = partsOf(value);
  const road = textIn(street);
  const city = textIn(town);
  const code = readCountryCode(country);
  if (!road || !city || !code) return undefined;
  const more = textIn(extra);
  const post = checkPostcode(textIn(postcode) ?? '', code);
  return {
    street: road,
    ...(more ? { extra: more } : {}),
    ...(post.valid && post.value ? { postcode: post.value } : {}),
    town: city,
    country: code,
  };
}

/** Where the postcode comes after the town, as on letters there. */
const POSTCODE_LAST = ['AU', 'CA', 'GB', 'IE', 'IN', 'NZ', 'US'];

/** As on a letter, without the country. */
export function linesOf({
  street,
  extra,
  postcode,
  town,
  country,
}: Address): string[] {
  const place = POSTCODE_LAST.includes(country)
    ? [town, postcode]
    : [postcode, town];
  return [street, extra, place.filter(Boolean).join(' ')].flatMap(
    (line) => line || [],
  );
}

/** Finds it on a map anybody can use. */
export function mapLinkOf(address: Address): string {
  const search = [...linesOf(address), address.country].join(', ');
  return \`https://www.openstreetmap.org/search?\${buildQuery({ query: search })}\`;
}
${countryList}`,
  pipes: { country: countryPipe },
  display: {
    template: `
@if (value(); as address) {
  <address>
    @for (line of lines(); track $index) {
      <div>{{ line }}</div>
    }
    <div>{{ address.country | country }}</div>
  </address>
  <a dsLink look="standalone" [href]="map()" [newTabLabel]="'opens in a new tab' | text">{{ 'Show on a map' | text }}</a>
}`,
    styles: `
address { margin-block-end: var(--space); font-style: normal; }`,
    members: `
  protected readonly lines = computed(() => {
    const address = this.value();
    return address ? linesOf(address) : [];
  });
  protected readonly map = computed(() => {
    const address = this.value();
    return address && mapLinkOf(address);
  });`,
  },
  cardLabel: {
    doc: 'Only the town on a card: nobody rings before they saw the listing.',
    template: '{{ value()?.town }}',
  },
  filter: nameFilter({
    placeholder: 'A town',
    options: ['Graz', 'Linz', 'Vienna'],
    typed: 'Graz',
  }),
  formInput: partsInput({
    type: 'Address',
    read: 'readAddress(draft)',
    parts: [
      {
        name: 'street',
        label: 'Street and number',
        attributes:
          'autocomplete="address-line1" [required]="attribute().required ?? false"',
      },
      {
        name: 'extra',
        label: 'Floor, door or company',
        attributes: 'autocomplete="address-line2"',
      },
      {
        name: 'postcode',
        label: 'Postcode',
        attributes: 'autocomplete="postal-code" autocapitalize="characters"',
        error: 'postcodeProblem() | text',
      },
      {
        name: 'town',
        label: 'Town',
        attributes: 'autocomplete="address-level2"',
      },
      {
        name: 'country',
        label: 'Country',
        attributes: 'autocomplete="country"',
        options: 'countries()',
      },
    ],
    members: `
  protected readonly countries = computed<SelectOption[]>(() =>
    countryOptions(this.texts.language(), this.attribute().options),
  );
  /** Every country has postcodes of its own shape. */
  protected readonly postcodeProblem = computed(() => {
    const { postcode, country = '' } = this.draft();
    return postcode && !checkPostcode(postcode, country).valid
      ? 'This is not a postcode in this country'
      : '';
  });`,
    tests: [
      [
        'checks the postcode for the country',
        `
  const changed = edit($FormInput);

  await userEvent.type(await screen.findByLabelText('Street and number'), 'Ringstraße 1');
  await userEvent.type(screen.getByLabelText('Town'), 'Graz');
  await userEvent.selectOptions(screen.getByLabelText('Country'), 'AT');
  await userEvent.type(screen.getByLabelText('Postcode'), '80');
  await screen.findByText('This is not a postcode in this country');

  await userEvent.type(screen.getByLabelText('Postcode'), '10');

  expect(changed).toHaveBeenLastCalledWith({
    street: 'Ringstraße 1',
    postcode: '8010',
    town: 'Graz',
    country: 'AT',
  });`,
      ],
    ],
  }),
  comparisonCell: {
    template: `
@if (value(); as address) {
  {{ address.town }}, {{ address.country | country }}
}`,
  },
  tableCell: {
    template: `
@if (value(); as address) {
  {{ address.postcode }} {{ address.town }}
}`,
    styles: `
:host { white-space: nowrap; }`,
  },
  settings: settings({
    filter: 'list',
    template: `
<ds-form-field [label]="'Towns to filter by' | text" [help]="'Without any, people type a name' | text">
  <ds-tag-input [label]="'Towns to filter by' | text" [removeLabel]="'Remove' | text" [value]="settings().options ?? []" (valueChange)="change({ options: $event.length ? $event : undefined })" />
</ds-form-field>`,
  }),
  shows: [
    [
      { street: 'Ringstraße 1', postcode: '8010', town: 'Graz', country: 'AT' },
      'Ringstraße 18010 GrazAustriaShow on a map',
    ],
    [
      {
        street: '1 Main St',
        extra: 'Floor 2',
        postcode: '10001',
        town: 'New York',
        country: 'us',
      },
      '1 Main StFloor 2New York 10001United StatesShow on a map',
    ],
  ],
  hides: [
    'Ringstraße 1, Graz',
    { street: 'Ringstraße 1', town: 'Graz' },
    { town: 'Graz', country: 'AT' },
    null,
  ],
  short: [
    [
      'CardLabel',
      { street: 'Ringstraße 1', town: 'Graz', country: 'AT' },
      'Graz',
    ],
    [
      'TableCell',
      { street: 'Ringstraße 1', postcode: '8010', town: 'Graz', country: 'AT' },
      '8010 Graz',
    ],
    [
      'ComparisonCell',
      { street: 'Ringstraße 1', town: 'Graz', country: 'AT' },
      'Graz, Austria',
    ],
  ],
  tests: [
    [
      'links to a map with the whole address',
      `
  show($Display, {
    street: 'Ringstraße 1',
    postcode: '8010',
    town: 'Graz',
    country: 'AT',
  });

  const link = await screen.findByRole<HTMLAnchorElement>('link');
  await expect
    .poll(() => new URL(link.href).searchParams.get('query'))
    .toBe('Ringstraße 1, 8010 Graz, AT');`,
    ],
  ],
};

const phoneNumber = {
  type: 'string',
  model: `
/** The countries sellers can choose from, by what people dial for them. */
const DIAL_CODES: Readonly<Record<string, string>> = {
  AT: '43', DE: '49', CH: '41', LI: '423', IT: '39', FR: '33', ES: '34', PT: '351',
  NL: '31', BE: '32', LU: '352', GB: '44', IE: '353', DK: '45', SE: '46', NO: '47',
  FI: '358', PL: '48', CZ: '420', SK: '421', HU: '36', SI: '386', HR: '385', RO: '40',
  BG: '359', GR: '30', TR: '90', US: '1', CA: '1', AU: '61', NZ: '64', IN: '91', JP: '81',
};
/** Where people don't dial a zero first inside the country, or where it stays. */
const NO_ZERO = ['IT', 'ES', 'PT', 'LU', 'DK', 'NO', 'PL', 'CZ', 'GR', 'US', 'CA'];

/** Only with its country: \`+43 660 1234567\`. Which country 0660 is in, nobody knows. */
export function readPhoneNumber(value: unknown): string | undefined {
  const text = textIn(value);
  if (!text || !/^(\\+|00)/.test(text)) return undefined;
  const checked = checkPhone(text, '');
  return checked.valid ? checked.value : undefined;
}

/** In groups people can read out: \`+43 660 123 4567\`. */
export function groupPhone(number: string): string {
  const digits = number.slice(1);
  const dialCode =
    Object.values(DIAL_CODES)
      .filter((code) => digits.startsWith(code))
      .sort((one, other) => other.length - one.length)[0] ??
    digits.slice(0, 2);
  const groups = digits
    .slice(dialCode.length)
    .replace(/(\\d{3})(?=\\d{3})/g, '$1 ');
  return \`+\${dialCode} \${groups}\`;
}

/** @param codes the countries of the market, with the most likely one first */
export function phoneCountries(
  language: string,
  codes: readonly string[] = Object.keys(DIAL_CODES),
): PhoneCountry[] {
  const names = new Intl.DisplayNames(language, { type: 'region' });
  return codes
    .filter((code) => code in DIAL_CODES)
    .map((code) => ({
      code,
      name: names.of(code) ?? code,
      dialCode: DIAL_CODES[code],
      ...(NO_ZERO.includes(code) ? { trunkPrefix: '' } : {}),
    }));
}`,
  pipes: {
    phone: {
      doc: 'In groups people can read out: "+43 660 123 4567".',
      code: 'return groupPhone(value);',
    },
  },
  display: {
    doc: 'On the page of a listing. A phone calls it, a computer hands it to one.',
    template: `
@if (value(); as number) {
  <a dsLink [href]="'tel:' + number"><ds-icon name="phone" /> {{ number | phone }}</a>
}`,
    styles: `
a { display: inline-flex; align-items: center; gap: calc(var(--space) * 2); white-space: nowrap; }
@media (pointer: coarse) { a { min-block-size: 44px; } }`,
  },
  cardLabel: 'value() | phone',
  filter: presenceFilter('Only sellers you can call'),
  formInput: {
    template: `
<ds-phone-input [label]="attribute().label | text" [countryLabel]="'Country' | text" [numberLabel]="attribute().label | text" [countries]="countries()" [required]="attribute().required ?? false" [invalid]="isWrong()" [value]="typed()" (valueChange)="type($event)" (touch)="left.set(true)" />
@if (isWrong()) {
  <p role="alert">{{ 'This number is too short or too long' | text }}</p>
}`,
    styles: `
p { margin: var(--space) 0 0; color: var(--color-danger); }`,
    members: `
  protected readonly countries = computed(() =>
    phoneCountries(this.texts.language(), this.attribute().options),
  );
  /** Also what isn't a whole number yet. */
  protected readonly typed = linkedSignal<string | undefined, string>({
    source: this.value,
    computation: (value, previous) =>
      previous && readPhoneNumber(previous.value) === value
        ? previous.value
        : (value ?? ''),
  });
  protected readonly left = signal(false);
  protected readonly isWrong = computed(
    () =>
      this.left() && this.typed() !== '' && !readPhoneNumber(this.typed()),
  );

  protected type(number: string): void {
    this.left.set(false);
    this.typed.set(number);
    this.valueChange.emit(readPhoneNumber(number));
  }`,
  },
  comparisonCell: 'value() | phone',
  tableCell: {
    template: `
@if (value(); as number) {
  <a dsLink look="quiet" [href]="'tel:' + number">{{ number | phone }}</a>
}`,
    styles: `
:host { white-space: nowrap; }`,
  },
  settings: settings({
    filter: 'yes-no',
    template: `
<ds-form-field [label]="'Country to start with' | text" [help]="'Sellers can still choose another one' | text">
  <select dsSelect [options]="countries()" [value]="settings().options?.[0] ?? 'AT'" (valueChange)="startWith($event)"></select>
</ds-form-field>`,
    members: `
  protected readonly countries = computed<SelectOption[]>(() =>
    phoneCountries(this.texts.language()).map(({ code, name }) => ({
      value: code,
      label: name,
    })),
  );

  protected startWith(country: string): void {
    const all = this.countries().map(({ value }) => value);
    this.change({ options: [...new Set([country, ...all])] });
  }
`,
    tests: [
      [
        'starts with the country most sellers are in',
        `
  const changed = edit($Settings);

  await screen.findByRole('option', { name: 'Portugal' });
  await userEvent.selectOptions(screen.getByLabelText('Country to start with'), 'PT');

  expect(changed.mock.lastCall?.[0].options.slice(0, 2)).toEqual(['PT', 'AT']);`,
      ],
    ],
  }),
  shows: [
    ['+436601234567', '+43 660 123 4567'],
    ['0044 20 7946 0000', '+44 207 946 0000'],
  ],
  hides: ['0660 1234567', '+43 12', 'call me', 436601234567, null],
  short: [
    ['CardLabel', '+436601234567', '+43 660 123 4567'],
    ['TableCell', '+436601234567', '+43 660 123 4567'],
    ['ComparisonCell', '+15550100200', '+1 555 010 0200'],
  ],
  tests: [
    [
      'calls the number when somebody presses it',
      `
  show($Display, '+43 660 1234567');

  const link = await screen.findByRole<HTMLAnchorElement>('link');
  await expect.poll(() => link.href).toBe('tel:+436601234567');`,
    ],
    [
      'takes a number the way people know it, and stores it for the whole world',
      `
  const changed = edit($FormInput, undefined, { options: ['AT', 'DE'] });
  const field = await screen.findByRole('textbox');

  await userEvent.type(field, '0660');
  expect(changed).toHaveBeenLastCalledWith(undefined);
  await userEvent.type(field, ' 1234567');

  expect(changed).toHaveBeenLastCalledWith('+436601234567');`,
    ],
  ],
};

const emailAddress = {
  type: 'string',
  model: `
export function readEmailAddress(value: unknown): string | undefined {
  const checked = checkEmail(textIn(value) ?? '');
  return checked.valid ? checked.value : undefined;
}

/** Where most people have their address. */
const COMMON = ['gmail.com', 'outlook.com', 'hotmail.com', 'yahoo.com', 'icloud.com', 'gmx.net', 'web.de'];

/** What somebody probably meant by "gmial.com". A valid address can still be a wrong one. */
export function likelyAddress(address: string): string | undefined {
  const [name, domain] = address.split('@');
  if (!domain || COMMON.includes(domain)) return undefined;
  const meant = COMMON.find((common) => isOneSlipAway(domain, common));
  return meant && \`\${name}@\${meant}\`;
}

/** One letter too many, too few or wrong, or two that changed places. */
function isOneSlipAway(typed: string, meant: string): boolean {
  let start = 0;
  while (start < typed.length && typed[start] === meant[start]) start++;
  const [one, other] = [typed.slice(start), meant.slice(start)];
  return (
    one.slice(1) === other ||
    one === other.slice(1) ||
    one.slice(1) === other.slice(1) ||
    (one[0] === other[1] && one[1] === other[0] && one.slice(2) === other.slice(2))
  );
}`,
  display: {
    template: `
@if (value(); as address) {
  <a dsLink [href]="'mailto:' + address"><ds-icon name="mail" /> {{ address }}</a>
}`,
    styles: `
a { overflow-wrap: anywhere; }
@media (pointer: coarse) { a { display: inline-flex; align-items: center; gap: var(--space); min-block-size: 44px; } }`,
  },
  cardLabel: {
    template: '{{ value() }}',
    styles: `
:host { overflow-wrap: anywhere; }`,
  },
  filter: presenceFilter('Only sellers with an email address'),
  formInput: typedInput({
    attributes:
      'type="email" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false"',
    read: 'readEmailAddress(text)',
    problem: 'An address looks like name@example.com',
    after: `
@if (likely(); as likely) {
  <button dsButton type="button" variant="ghost" (click)="type(likely)">{{ 'Did you mean {address}?' | text: { address: likely } }}</button>
}`,
    members: `
  protected readonly likely = computed(() => {
    const address = this.value();
    return this.left() && address ? likelyAddress(address) : undefined;
  });`,
  }),
  comparisonCell: 'value()',
  tableCell: {
    template: `
@if (value(); as address) {
  <a dsLink look="quiet" [href]="'mailto:' + address">{{ address }}</a>
}`,
  },
  settings: settings({ filter: 'yes-no' }),
  shows: [
    ['shop@example.com', 'shop@example.com'],
    [' shop@Example.COM ', 'shop@example.com'],
  ],
  hides: [
    'shop',
    'shop@example',
    'a b@example.com',
    '',
    null,
    ['shop@example.com'],
  ],
  short: [
    ['CardLabel', 'shop@example.com', 'shop@example.com'],
    ['TableCell', 'shop@example.com', 'shop@example.com'],
    ['ComparisonCell', 'shop@example.com', 'shop@example.com'],
  ],
  tests: [
    [
      'finds a slip in an address that looks fine',
      `
  const changed = edit($FormInput);

  await userEvent.type(await screen.findByRole('textbox'), 'ada@gmial.com');
  await userEvent.tab();
  await userEvent.click(
    await screen.findByRole('button', { name: 'Did you mean ada@gmail.com?' }),
  );

  expect(changed).toHaveBeenLastCalledWith('ada@gmail.com');`,
    ],
    [
      'leaves other addresses alone',
      `
  expect(likelyAddress('ada@gmail.com')).toBeUndefined();
  expect(likelyAddress('ada@example.com')).toBeUndefined();
  expect(likelyAddress('ada@gmai.com')).toBe('ada@gmail.com');`,
    ],
    [
      'says what is wrong after somebody left the field',
      `
  const changed = edit($FormInput);
  const field = await screen.findByRole('textbox');

  await userEvent.type(field, 'ada@');
  expect(screen.queryByRole('alert')).toBeNull();
  await userEvent.tab();

  await screen.findByRole('alert');
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
    ],
  ],
};

const link = {
  type: 'WebLink',
  model: `
export interface WebLink {
  readonly url: string;
  /** What to call it. The name of the site when it is left out. */
  readonly label?: string;
}

/** An address, or one with a label. Only websites pass: never \`javascript:\`. */
export function readLink(value: unknown): WebLink | undefined {
  const { url, label } = partsOf(
    typeof value === 'string' ? { url: value } : value,
  );
  const address = safeWebsite(textIn(url) ?? '');
  if (!address) return undefined;
  const text = textIn(label);
  return text ? { url: address, label: text } : { url: address };
}`,
  pipes: {
    linkText: {
      doc: 'Its label, or the part of the address people recognize.',
      code: `
    return value.label ? this.texts.text(value.label) : siteName(value.url);`,
    },
  },
  display: {
    template: `
@if (value(); as link) {
  <!-- Sellers write these, so search engines don't count them. -->
  <a dsLink rel="noopener nofollow ugc" [href]="link.url" [newTabLabel]="'opens in a new tab' | text">{{ link | linkText }}</a>
}`,
    styles: `
a { overflow-wrap: anywhere; }`,
  },
  cardLabel: 'value() | linkText',
  filter: presenceFilter('Only with a link'),
  formInput: {
    ...typedInput({
      type: 'WebLink',
      attributes:
        'type="url" inputmode="url" autocomplete="url" autocapitalize="none" spellcheck="false" placeholder="example.com"',
      read: 'readLink(text)',
      write: 'value.url',
      same: 'readLink(previous.value)?.url === value?.url',
      problem: 'An address looks like www.example.com',
    }),
  },
  comparisonCell: 'value() | linkText',
  tableCell: {
    template: `
@if (value(); as link) {
  <a dsLink look="quiet" rel="noopener nofollow ugc" [href]="link.url">{{ link | linkText }}</a>
}`,
  },
  settings: settings({ filter: 'yes-no' }),
  shows: [
    ['https://www.example.com/shop?a=1', 'example.com'],
    [{ url: 'example.com', label: 'Manual' }, 'Manual'],
  ],
  hides: ['javascript:alert(1)', 'shop', '', { label: 'Manual' }, null],
  short: [
    ['CardLabel', 'https://example.com', 'example.com'],
    ['TableCell', { url: 'https://example.com', label: 'Manual' }, 'Manual'],
    ['ComparisonCell', 'https://example.com', 'example.com'],
  ],
  tests: [
    [
      'opens in a new tab, and says so',
      `
  show($Display, 'example.com/manual');

  const link = await screen.findByRole<HTMLAnchorElement>('link', {
    name: /opens in a new tab/,
  });
  expect(link.href).toBe('https://example.com/manual');
  expect(link.target).toBe('_blank');`,
    ],
    [
      'adds what people leave out of an address',
      `
  const changed = edit($FormInput);
  const field = await screen.findByRole<HTMLInputElement>('textbox');

  await userEvent.type(field, 'example.com');

  expect(changed).toHaveBeenLastCalledWith({ url: 'https://example.com/' });
  expect(field.value).toBe('example.com');`,
    ],
  ],
};

const person = {
  type: 'Person',
  model: `
/** Somebody who made it, wrote it or plays in it. */
export interface Person {
  readonly name: string;
  /** Such as "Author". */
  readonly role?: string;
  /** The address of a picture. */
  readonly photo?: string;
}

export function readPerson(value: unknown): Person | undefined {
  const { name, role, photo } = partsOf(
    typeof value === 'string' ? { name: value } : value,
  );
  const known = textIn(name);
  if (!known) return undefined;
  const does = textIn(role);
  const picture = textIn(photo);
  return {
    name: known,
    ...(does ? { role: does } : {}),
    ...(picture ? { photo: picture } : {}),
  };
}`,
  display: {
    template: `
@if (value(); as person) {
  <!-- The name is right next to it. -->
  <ds-avatar aria-hidden="true" [name]="person.name" [image]="person.photo ?? ''" />
  <span>
    {{ person.name }}
    @if (person.role; as role) {
      <span class="role">{{ role | text }}</span>
    }
  </span>
}`,
    styles: `
:host { display: inline-flex; align-items: center; gap: calc(var(--space) * 2); }
.role { display: block; color: var(--color-text-muted); font-size: 0.875em; }`,
  },
  cardLabel: 'value()?.name',
  filter: nameFilter({
    placeholder: 'First and last name',
    options: ['Ada Winter', 'Ben Sommer', 'Cleo Berg'],
    typed: 'Ada Winter',
  }),
  formInput: partsInput({
    type: 'Person',
    read: 'readPerson(draft)',
    parts: [
      {
        name: 'name',
        label: 'Name',
        attributes:
          'autocomplete="off" autocapitalize="words" [required]="attribute().required ?? false"',
      },
      {
        name: 'role',
        label: 'What they do',
        attributes: 'autocomplete="off"',
        help: 'Such as author or designer',
      },
      {
        name: 'photo',
        label: 'Address of a picture',
        attributes: 'type="url" inputmode="url" autocomplete="off"',
      },
    ],
    tests: [
      [
        'needs only a name',
        `
  const changed = edit($FormInput);

  await userEvent.type(await screen.findByLabelText('Name'), 'Ada Winter');
  expect(changed).toHaveBeenLastCalledWith({ name: 'Ada Winter' });

  await userEvent.type(screen.getByLabelText('What they do'), 'Author');
  expect(changed).toHaveBeenLastCalledWith({ name: 'Ada Winter', role: 'Author' });`,
      ],
    ],
  }),
  comparisonCell: {
    template: `
@if (value(); as person) {
  {{ person.name }}
  @if (person.role; as role) {
    <span class="role">({{ role | text }})</span>
  }
}`,
    styles: `
.role { color: var(--color-text-muted); }`,
  },
  tableCell: 'value()?.name',
  settings: settings({
    filter: 'list',
    template: `
<ds-form-field [label]="'Names to filter by' | text" [help]="'Without any, people type a name' | text">
  <ds-tag-input [label]="'Names to filter by' | text" [removeLabel]="'Remove' | text" [value]="settings().options ?? []" (valueChange)="change({ options: $event.length ? $event : undefined })" />
</ds-form-field>`,
  }),
  shows: [
    [{ name: 'Ada Winter', role: 'Author' }, 'AW Ada Winter Author'],
    ['Ada Winter', 'AW Ada Winter'],
  ],
  hides: ['', { role: 'Author' }, 12, null, []],
  short: [
    ['CardLabel', { name: 'Ada Winter', role: 'Author' }, 'Ada Winter'],
    ['TableCell', 'Ada Winter', 'Ada Winter'],
    [
      'ComparisonCell',
      { name: 'Ada Winter', role: 'Author' },
      'Ada Winter (Author)',
    ],
  ],
};

const company = {
  type: 'Company',
  model: `
export interface Company {
  readonly name: string;
  /** The number in a public register. */
  readonly registration?: string;
  readonly website?: string;
}

export function readCompany(value: unknown): Company | undefined {
  const { name, registration, website } = partsOf(
    typeof value === 'string' ? { name: value } : value,
  );
  const known = textIn(name);
  if (!known) return undefined;
  const number = textIn(registration);
  const site = safeWebsite(textIn(website) ?? '');
  return {
    name: known,
    ...(number ? { registration: number } : {}),
    ...(site ? { website: site } : {}),
  };
}`,
  display: {
    template: `
@if (value(); as company) {
  @if (company.website; as website) {
    <a dsLink rel="noopener nofollow ugc" [href]="website" [newTabLabel]="'opens in a new tab' | text">{{ company.name }}</a>
  } @else {
    {{ company.name }}
  }
  @if (company.registration; as registration) {
    <span class="registration">{{ 'Registered as {number}' | text: { number: registration } }}</span>
  }
}`,
    styles: `
.registration { display: block; color: var(--color-text-muted); font-size: 0.875em; }`,
  },
  cardLabel: 'value()?.name',
  filter: nameFilter({
    placeholder: 'The whole name',
    options: ['Nordlicht', 'Lindgrün', 'Kettenwerk'],
    typed: 'Nordlicht',
  }),
  formInput: partsInput({
    type: 'Company',
    read: 'readCompany(draft)',
    parts: [
      {
        name: 'name',
        label: 'Name',
        attributes:
          'autocomplete="organization" [required]="attribute().required ?? false"',
      },
      {
        name: 'registration',
        label: 'Registration number',
        attributes: 'autocomplete="off" spellcheck="false"',
      },
      {
        name: 'website',
        label: 'Website',
        attributes:
          'type="url" inputmode="url" autocomplete="url" autocapitalize="none" placeholder="example.com"',
        error: 'websiteProblem() | text',
      },
    ],
    members: `
  protected readonly websiteProblem = computed(() => {
    const { website } = this.draft();
    return website && !safeWebsite(website)
      ? 'An address looks like www.example.com'
      : '';
  });`,
    tests: [
      [
        'takes a website the way people write it',
        `
  const changed = edit($FormInput);

  await userEvent.type(await screen.findByLabelText('Name'), 'Nordlicht');
  await userEvent.type(screen.getByLabelText('Website'), 'nordlicht');
  await screen.findByText('An address looks like www.example.com');
  await userEvent.type(screen.getByLabelText('Website'), '.example');

  expect(changed).toHaveBeenLastCalledWith({
    name: 'Nordlicht',
    website: 'https://nordlicht.example/',
  });`,
      ],
    ],
  }),
  comparisonCell: 'value()?.name',
  tableCell: {
    template: `<span [title]="value()?.registration ?? ''">{{ value()?.name }}</span>`,
  },
  settings: settings({
    filter: 'list',
    template: `
<ds-form-field [label]="'Companies to filter by' | text" [help]="'Without any, people type a name' | text">
  <ds-tag-input [label]="'Companies to filter by' | text" [removeLabel]="'Remove' | text" [value]="settings().options ?? []" (valueChange)="change({ options: $event.length ? $event : undefined })" />
</ds-form-field>`,
  }),
  shows: [
    ['Nordlicht', 'Nordlicht'],
    [
      { name: 'Nordlicht', registration: 'FN 1234 x' },
      'Nordlicht Registered as FN 1234 x',
    ],
  ],
  hides: ['', { registration: 'FN 1234 x' }, 12, null, []],
  short: [
    [
      'CardLabel',
      { name: 'Nordlicht', registration: 'FN 1234 x' },
      'Nordlicht',
    ],
    ['TableCell', 'Nordlicht', 'Nordlicht'],
    ['ComparisonCell', { name: 'Nordlicht' }, 'Nordlicht'],
  ],
  tests: [
    [
      'never links to anything but a website',
      `
  const { read } = show($Display, {
    name: 'Nordlicht',
    website: 'javascript:alert(1)',
  });

  await expect.poll(read).toBe('Nordlicht');
  expect(screen.queryByRole('link')).toBeNull();`,
    ],
  ],
};

const brand = {
  type: 'Brand',
  model: `
export interface Brand {
  readonly name: string;
  /** The address of a picture. */
  readonly logo?: string;
}

/** Usually just the name, so people can filter by it. */
export function readBrand(value: unknown): Brand | undefined {
  const { name, logo } = partsOf(
    typeof value === 'string' ? { name: value } : value,
  );
  const known = textIn(name);
  const picture = textIn(logo);
  return known && picture ? { name: known, logo: picture } : known ? { name: known } : undefined;
}`,
  display: {
    doc: 'On the page of a listing: the logo if there is one, or else the name.',
    template: `
@if (value(); as brand) {
  @if (brand.logo; as logo) {
    <ds-image fit="contain" [src]="logo" [alt]="brand.name">{{ brand.name }}</ds-image>
  } @else {
    <strong>{{ brand.name }}</strong>
  }
}`,
    styles: `
ds-image { display: block; inline-size: 120px; block-size: 48px; }`,
  },
  cardLabel: 'value()?.name',
  filter: {
    doc: 'Beside the search results. There can be hundreds of brands, so people type to find theirs.',
    reads: 'chosen',
    template: `
<ds-search-field [label]="'Find a brand' | text" [clearLabel]="'Clear' | text" [placeholder]="'Find a brand' | text" [(value)]="search" (searched)="find($event)" />
@for (brand of found(); track brand) {
  <ds-checkbox [checked]="value().includes(brand)" (checkedChange)="toggle(brand)">{{ brand }}</ds-checkbox>
}`,
    styles: `
:host { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--space); max-block-size: 24em; overflow-y: auto; }`,
    members: `
  protected readonly search = signal('');
  /** What is chosen comes first and stays, whatever people type after it. */
  protected readonly found = computed(() => {
    const chosen = this.value();
    const others = (this.attribute().options ?? []).filter(
      (brand) =>
        !chosen.includes(brand) && matchesSearch(brand, this.search()),
    );
    return [...chosen, ...others];
  });

  protected toggle(brand: string): void {
    const chosen = toggleItem(this.value(), brand);
    this.valueChange.emit(chosen.length ? chosen : undefined);
  }

  /** Enter takes the only one left, or a brand the market doesn't list. */
  protected find(text: string): void {
    const left = this.found().filter((brand) => !this.value().includes(brand));
    const brand = left.length === 1 ? left[0] : left.length ? '' : text;
    if (!brand) return;
    this.toggle(brand);
    this.search.set('');
  }`,
    tests: [
      [
        'finds a brand by typing, without the mouse',
        `
  const changed = edit($Filter, undefined, {
    options: ['Nordlicht', 'Lindgrün', 'Kettenwerk'],
  });

  await userEvent.type(await screen.findByLabelText('Find a brand'), 'lindgrun');
  await expect
    .poll(() => screen.queryAllByRole('checkbox').length)
    .toBe(1);
  await userEvent.keyboard('{Enter}');

  expect(changed).toHaveBeenLastCalledWith(['Lindgrün']);
  await expect
    .poll(() => screen.queryAllByRole('checkbox').length)
    .toBe(3);`,
      ],
    ],
  },
  formInput: {
    template: `
<input dsInput autocomplete="off" autocapitalize="words" [attr.list]="attribute().options ? listId : null" [attr.aria-label]="attribute().label | text" [required]="attribute().required ?? false" [value]="value()?.name ?? ''" (blur)="tidy()" (valueChange)="name.set($event); valueChange.emit(read($event))" />
@if (attribute().options; as options) {
  <datalist [id]="listId">
    @for (option of options; track option) {
      <option [value]="option"></option>
    }
  </datalist>
}`,
    members: `
  protected readonly listId = inject(UniqueIds).next('field-brand');
  protected readonly read = readBrand;
  protected readonly name = signal('');

  /** "nordlicht" and "Nordlicht" would be two brands in the filter. */
  protected tidy(): void {
    const known = this.attribute().options?.find(
      (option) => option.toLowerCase() === this.name().trim().toLowerCase(),
    );
    if (known && known !== this.name()) this.valueChange.emit({ name: known });
  }`,
  },
  comparisonCell: 'value()?.name',
  tableCell: 'value()?.name',
  settings: settings({
    filter: 'list',
    template: `
<ds-form-field [label]="'Brands' | text" [help]="'Paste a list to add many at once' | text">
  <ds-tag-input [label]="'Brands' | text" [removeLabel]="'Remove' | text" [value]="settings().options ?? []" (valueChange)="change({ options: $event.length ? $event : undefined })" />
</ds-form-field>`,
    tests: [
      [
        'takes a pasted list of brands',
        `
  const changed = edit($Settings);

  await userEvent.click(await screen.findByRole('textbox'));
  await userEvent.paste('Nordlicht\\nLindgrün');

  expect(changed).toHaveBeenLastCalledWith({
    ...attribute,
    options: ['Nordlicht', 'Lindgrün'],
  });`,
      ],
    ],
  }),
  shows: [
    ['Nordlicht', 'Nordlicht'],
    [{ name: 'Lindgrün' }, 'Lindgrün'],
  ],
  hides: ['', { logo: '/logo.svg' }, 12, null, ['Nordlicht']],
  short: [
    ['CardLabel', { name: 'Nordlicht', logo: '/logo.svg' }, 'Nordlicht'],
    ['TableCell', 'Nordlicht', 'Nordlicht'],
    ['ComparisonCell', 'Nordlicht', 'Nordlicht'],
  ],
  tests: [
    [
      'shows a logo with the name for people who cannot see it',
      `
  show($Display, { name: 'Nordlicht', logo: '/logo.svg' });

  await screen.findByRole('img', { name: 'Nordlicht' });`,
    ],
    [
      'writes a brand the way the market does',
      `
  const changed = edit($FormInput, undefined, { options: ['Nordlicht'] });

  await userEvent.type(await screen.findByRole('combobox'), 'nordlicht');
  await userEvent.tab();

  expect(changed).toHaveBeenLastCalledWith({ name: 'Nordlicht' });`,
    ],
  ],
};

export const contact = {
  country,
  language,
  place,
  address,
  'phone number': phoneNumber,
  'email address': emailAddress,
  link,
  person,
  company,
  brand,
};
