import {
  AttributeDefinition,
  ListingType,
  WidgetPlacement,
} from '@marketplace/core/configuration/util';
import * as everything from '../index';

const kinds = Object.entries(everything).flatMap(([name, kind]) =>
  typeof kind === 'object' ? [{ name, kind }] : [],
);

describe.each(kinds)('$name', ({ kind }) => {
  it('asks everything once', () => {
    const names = kind.attributes.map(({ name }) => name);

    expect(names.filter((name, at) => names.indexOf(name) !== at)).toEqual([]);
  });

  it('only shows fields it asks for', () => {
    const asked = kind.attributes.map(({ name }) => name);

    const shown = placementsOf(kind).flatMap(({ options }) =>
      fieldsIn(options),
    );

    expect(shown.filter((name) => !asked.includes(name))).toEqual([]);
  });

  it('only names columns its tables have', () => {
    const wrong = placementsOf(kind).flatMap(({ options = {} }) => {
      const table = kind.attributes.find(
        ({ name, type }) => type === 'table' && name === options['field'],
      );
      return ['when', 'what', 'part', 'minutes']
        .map((role) => options[role])
        .filter((name) => name && table && !columnsIn(table).includes(name));
    });

    expect(wrong).toEqual([]);
  });

  const placementsOf = ({ slots = {} }: ListingType) =>
    Object.values(slots)
      .flat()
      .flatMap(({ widgets }): readonly WidgetPlacement[] => widgets);

  /** `field: 'x'`, `fields: ['x']`, and both again in lists of rules and parts. */
  function fieldsIn(options: unknown): readonly string[] {
    if (Array.isArray(options)) return options.flatMap(fieldsIn);
    if (typeof options !== 'object' || options === null) return [];
    return Object.entries(options).flatMap(([name, value]) => {
      if (name === 'field' || name === 'startsAt') return [String(value)];
      return name === 'fields' ? (value as string[]) : fieldsIn(value);
    });
  }

  const columnsIn = ({ settings }: AttributeDefinition): readonly unknown[] =>
    (settings?.['columns'] as readonly { readonly name: string }[]).map(
      ({ name }) => name,
    );
});
