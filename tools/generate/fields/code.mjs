/** Finds out what a piece of code imports, so descriptions don't have to say it. */

const MODULES = {
  '@angular/core':
    'Component DestroyRef Pipe PipeTransform afterNextRender computed effect inject input linkedSignal output signal untracked',
  '@marketplace/core/catalog/util':
    'AttributeDefinition RangeFilter columnsOf mostLinesOf rowsIn',
  '@marketplace/core/configuration/util': 'MarketStore Options',
  '@marketplace/core/forms/util': 'RowColumn rowOf',
  '@marketplace/core/localization/util': 'Texts',
  '@marketplace/design-system/color-picker': 'ColorSwatch',
  '@marketplace/design-system/combobox': 'ComboboxOption',
  '@marketplace/design-system/phone-input': 'PhoneCountry',
  '@marketplace/design-system/select': 'SelectOption',
  '@marketplace/design-system/badge': 'BadgeTone',
  '@marketplace/design-system/icon': 'IconName',
  '@marketplace/toolkit/collections': 'groupBy moveItem toggleItem uniqueBy',
  '@marketplace/toolkit/colors': 'contrastRatio parseHex toHex',
  '@marketplace/toolkit/dates':
    'Day DayRange OpeningHours daysBetween isDay openingHoursOverlap',
  '@marketplace/toolkit/files':
    'extensionOf formatFileSize isAccepted kindOf typeOf',
  '@marketplace/toolkit/geometry': 'Coordinates',
  '@marketplace/toolkit/ids': 'UniqueIds',
  '@marketplace/toolkit/money': 'Money formatMoney percentageOf',
  '@marketplace/toolkit/text':
    'initialsOf joinWords maskAllButLast matchesSearch shorten',
  '@marketplace/toolkit/units':
    'LengthUnit Quantity Unit UnitKind UnitSystem VolumeUnit WeightUnit convert formatQuantity kindOfUnit toReadable',
  '@marketplace/toolkit/urls': 'buildQuery safeWebsite siteName',
  '@marketplace/toolkit/validation': 'checkEmail checkPhone checkPostcode',
};

/** What a template uses, by how it is written there. */
const TEMPLATE_PARTS = [
  ...'Avatar Badge Checkbox Chip ChipGroup ColorPicker Combobox DatePicker DateRangePicker FilePicker FormField Icon Image InputGroup Meter NumberInput PhoneInput Radio RadioOption Rating RatingInput RatingStar SearchField SegmentedControl SegmentedOption Slider Switch TableContainer TagInput TextareaCount TimePicker Video'
    .split(' ')
    .map((name) => [new RegExp(`<${tagOf(name)}[\\s>/]`), name]),
  ...'Button Input Link Select Table Textarea'
    .split(' ')
    .map((name) => [new RegExp(`\\sds${name}[\\s>/]`), name]),
  [/<core-rows-control[\s>/]/, 'RowsControl'],
  [/\|\s*text\b/, 'TextPipe'],
  [/\|\s*money\b/, 'MoneyPipe'],
  [/\|\s*number\b/, 'NumberPipe'],
  [/\|\s*date\b/, 'DatePipe'],
];
const LIBRARY_OF = {
  ChipGroup: 'chip',
  InputGroup: 'input',
  RadioOption: 'radio',
  RatingStar: 'rating',
  SegmentedOption: 'segmented-control',
  TableContainer: 'table',
  TextareaCount: 'textarea',
};

/** Small functions that go along with the code that calls them. */
const HELPERS = {
  partsOf: `
/** Sources send whatever they like, so nothing in it is certain. */
function partsOf(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}`,
  textIn: `
function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}`,
  finite: `
function finite(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value)
    ? value
    : undefined;
}`,
  readRange: `
/** Filters come from an address, where anybody can write anything. */
function readRange(value: unknown): RangeFilter {
  const { min, max } = Object(value) as Record<string, unknown>;
  return {
    min: typeof min === 'number' ? min : undefined,
    max: typeof max === 'number' ? max : undefined,
  };
}`,
  readChosenOrFlag: `
function readChosenOrFlag(value: unknown): readonly string[] | true {
  return value === true || readChosen(value);
}`,
  readChosen: `
/** Filters come from an address, where anybody can write anything. */
function readChosen(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? value.filter((one) => typeof one === 'string')
    : [];
}`,
  readDraft: `
/** Anything but an attribute isn't a version of the settings. */
function readDraft(value: unknown): Partial<AttributeDefinition> {
  const isAttribute =
    typeof value === 'object' &&
    value !== null &&
    'name' in value &&
    'label' in value &&
    'type' in value;
  return isAttribute ? (value as Partial<AttributeDefinition>) : {};
}`,
};

function tagOf(name) {
  return `ds${name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`;
}

function kebab(name) {
  return tagOf(name).slice('ds-'.length);
}

/** `priceRange` → `price-range` */
export const slugOf = (name) => kebab(name[0].toUpperCase() + name.slice(1));

export function typesOf(code) {
  return Array.from(
    code.matchAll(/^export (?:interface|type) (\w+)/gm),
    ([, name]) => name,
  );
}

/** Names of the directives, components and pipes in a template. */
export function partsIn(template) {
  return TEMPLATE_PARTS.filter(([pattern]) => pattern.test(template))
    .map(([, name]) => name)
    .sort();
}

/** Adds the small functions that the code calls but doesn't have. */
export function withHelpers(code) {
  // One can call another that stands below it in the list.
  return Object.entries(HELPERS).reduce(
    (all, [name, helper]) =>
      new RegExp(`\\b${name}\\b`).test(all) &&
      !all.includes(`function ${name}(`)
        ? `${all}\n${helper}`
        : all,
    code.trim(),
  );
}

export function exportsOf(code) {
  return Array.from(
    code.matchAll(/^export (?:function|interface|type|const) (\w+)/gm),
    ([, name]) => name,
  );
}

/**
 * The import lines for some code.
 *
 * @param own names by the file they come from, such as `../price`
 * @param parts what the template uses
 */
export function importsFor(code, own, parts = []) {
  const bare = code
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '')
    .replace(/'(?:[^'\\\n]|\\.)*'/g, "''");
  const uses = (name) =>
    new RegExp(`(?<![\\w-]|[^.]\\.)${name}\\b(?!:)`).test(bare) &&
    !new RegExp(`(?:function|interface|type|class) ${name}\\b`).test(bare);
  const found = new Map();
  const add = (module, name) =>
    found.set(module, new Set([...(found.get(module) ?? []), name]));

  for (const [module, names] of Object.entries(MODULES)) {
    for (const name of names.split(' ')) if (uses(name)) add(module, name);
  }
  for (const [module, names] of Object.entries(own)) {
    for (const name of names) if (uses(name)) add(module, name);
  }
  for (const name of parts) {
    add(
      name.endsWith('Pipe')
        ? '@marketplace/core/localization/ui'
        : name === 'RowsControl'
          ? '@marketplace/core/forms/ui'
          : `@marketplace/design-system/${LIBRARY_OF[name] ?? kebab(name)}`,
      name,
    );
  }
  const rank = (module) =>
    module.startsWith('.') ? 2 : module.startsWith('@angular') ? 0 : 1;
  return [...found]
    .sort(([one], [other]) => rank(one) - rank(other) || (one < other ? -1 : 1))
    .map(
      ([module, names]) =>
        `import { ${[...names].sort().join(', ')} } from '${module}';`,
    )
    .join('\n');
}
