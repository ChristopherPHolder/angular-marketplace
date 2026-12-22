import {
  MarketConfiguration,
  Options,
  Slots,
} from '@marketplace/core/configuration/util';
import { OptionsDeclaration } from '@marketplace/core/layout/util';
import { layoutOptions } from '../../app/registry/layout-options';
import { kindOf } from './configuration-problems';

/** Options no layout knows, or that it would replace by its standard, one line each. */
export async function optionProblemsOf({
  frame,
  frameOptions,
  pages,
  catalog,
}: Pick<
  MarketConfiguration,
  'frame' | 'frameOptions' | 'pages' | 'catalog'
>): Promise<readonly string[]> {
  const inPages = Object.entries(pages).flatMap(
    ([page, { template, options, slots }]) => [
      { layout: `${kindOf(page)}/${template}`, options },
      ...arrangementsIn(slots),
    ],
  );
  const inCatalog = Object.values(catalog).flatMap(({ slots = {} }) =>
    arrangementsIn(slots),
  );
  const used = [
    { layout: `frame/${frame}`, options: frameOptions },
    ...inPages,
    ...inCatalog,
  ];
  const problems = used.map(async ({ layout, options = {} }) => {
    // The plan has layouts that aren't built yet.
    const declaration = await layoutOptions[layout]?.();
    return declaration
      ? unread(options, declaration).map((option) => `${layout}: ${option}`)
      : [];
  });
  return (await Promise.all(problems)).flat();
}

const arrangementsIn = (slots: Slots) =>
  Object.values(slots)
    .flat()
    .map(({ arrange, options }) => ({
      layout: `arrangement/${arrange}`,
      options,
    }));

/** Whatever isn't the same anymore once the layout has read it. */
export function unread(
  options: Options,
  { fields }: OptionsDeclaration,
): readonly string[] {
  return Object.entries(options).flatMap(([name, value]) => {
    const field = fields[name];
    if (!field) return [`"${name}" isn't an option`];
    const read = field.read(value);
    if (field.kind === 'list' && Array.isArray(value)) {
      return value.length === (read as readonly unknown[]).length
        ? value.flatMap((item) => unread(item, field.item))
        : [`"${name}" has too many or too few`];
    }
    if (field.kind === 'texts' && Array.isArray(value)) {
      return value.length === (read as readonly string[]).length
        ? []
        : [`"${name}" has something that is no text`];
    }
    return read === value
      ? []
      : [`"${name}" can't be ${JSON.stringify(value)}`];
  });
}
