/** One value a widget shows: said about a listing, or read from something the store has. */
import { entityOf } from '../about.mjs';
import { literal, quote, text } from '../options.mjs';
import { about, namesOf, several } from './about.mjs';
import { NOTHING_SAID } from './rows.mjs';

/**
 * @param say.attribute `{ name, label, type, unit, options }`, with its `example`
 * @param say.of instead: `{ entity, value, with, first }`, where `value` is code
 *   that uses the entity by its name. `first` takes the newest one, for widgets
 *   about something of one's own; `filters` and `sort` say which.
 * @param name what the value is called in code
 * @returns a feed for `dress()`, with `raw`: the code of an expression that may be undefined
 */
export function valueFrom(at, say, name = 'value', kind = 'number') {
  const read = {
    number: (value) => `numberIn(${value})`,
    text: (value) => `textIn(${value})`,
  }[kind];
  if (say.attribute) {
    const { attribute, example } = say;
    return {
      base: about(at, 'listing', {
        with: `attributes: { ${quote(attribute.name)}: ${literal(example)} }`,
        without: 'attributes: {}',
        isEmpty: `${name}() === undefined`,
        empty: say.empty ?? NOTHING_SAID,
      }),
      options: [
        text('attribute', 'Attribute that holds the value', attribute.name),
      ],
      members: `  protected readonly ${name} = computed(() =>
    this.listing.hasValue()
      ? ${read('this.listing.value()?.attributes[this.options.attribute]')}
      : undefined,
  );`,
    };
  }
  const { entity: entityName, value, first, asChosen, ...changes } = say.of;
  const entity = entityOf(entityName);
  const { variable, plural } = namesOf(entity);
  if (first) {
    const base = several(at, entityName, {
      request: `{ ${[changes.sort && `sort: '${changes.sort}'`, changes.filters && `filters: { ${changes.filters} }`, 'pageSize: 1'].filter(Boolean).join(', ')} }`,
      with: changes.with,
      empty: say.empty,
    });
    return {
      base,
      members: `  protected readonly ${name} = computed(() => {
    const ${variable} = this.${plural}.hasValue() ? this.${plural}.value()?.items[0] : undefined;
    return ${variable} && ${value};
  });`,
    };
  }
  const base = about(at, entityName, {
    with: changes.with,
    isEmpty: `${name}() === undefined`,
    empty: say.empty ?? NOTHING_SAID,
    without: changes.without,
  });
  if (asChosen) {
    return {
      base: {
        ...base,
        injects: `${base.injects}
  private readonly chosen = readFromPage(CHOSEN_VARIANT);`,
      },
      members: `  /** Of the size or colour somebody chose elsewhere on the page. */
  protected readonly ${name} = computed(() => {
    const loaded = this.${variable}.hasValue() ? this.${variable}.value() : undefined;
    const ${variable} = loaded && asVariant(loaded, chosenVariant(loaded, this.chosen()));
    return ${variable} && ${value};
  });`,
    };
  }
  return {
    base,
    members: `  protected readonly ${name} = computed(() => {
    const ${variable} = this.${variable}.hasValue() ? this.${variable}.value() : undefined;
    return ${variable} && ${value};
  });`,
  };
}

/** What the catalog asks about for this value to be there. */
export const valueAttributes = ({ attribute, example, asks = [] }) =>
  attribute ? [{ ...attribute, example }, ...asks] : asks;

/** How a number is written in a template. */
export const shown = (value, unit) =>
  unit ? `${value} | amount: '${unit}'` : `${value} | number`;
