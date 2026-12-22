/**
 * Writes a library for each type of attribute. What a type is like stands in
 * `types/`, one file per family: how its value is read, written, filtered,
 * filled in and set up. Here that becomes seven components and their tests.
 *
 *   model        TypeScript: the shape of the value and `read…()`, which makes it of anything
 *   type         the TypeScript type of the value
 *   pipes        ways to write it, by name: `{ takes, code }`
 *   extra        files of its own, and `parts` with the components in them by tag
 *   numeric      lines up at the end of a table cell
 *   <surface>    a description from `surfaces.mjs`, or an expression that gives a text
 *   tests        see `spec.mjs`
 */
import { camel, pascal, slug } from '../names.mjs';
import {
  exportsOf,
  importsFor,
  slugOf,
  typesOf,
  withHelpers,
} from './code.mjs';
import { specOf } from './spec.mjs';
import { pipeOf, writeComponent } from './component.mjs';
import { choices } from './types/choices.mjs';
import { codes } from './types/codes.mjs';
import { contact } from './types/contact.mjs';
import { dates } from './types/dates.mjs';
import { media } from './types/media.mjs';
import { money } from './types/money.mjs';
import { numbers } from './types/numbers.mjs';
import { structured } from './types/structured.mjs';
import { texts } from './types/texts.mjs';
import { units } from './types/units.mjs';

const TYPES = {
  ...choices,
  ...codes,
  ...contact,
  ...dates,
  ...media,
  ...money,
  ...numbers,
  ...structured,
  ...texts,
  ...units,
};

export async function filesFor(library, { map }) {
  const name = library.path.split('/')[1];
  const type = map.fields.types.find((one) => slug(one) === name);
  const description = TYPES[type];
  if (!description) return undefined;

  const field = {
    read: `read${pascal(type)}`,
    pipes: {},
    parts: {},
    extra: {},
    ...description,
    slug: name,
    pascal: pascal(type),
    label: type[0].toUpperCase() + type.slice(1),
    exports: exportsOf(description.model),
  };
  const surfaces = map.fields.surfaces.map((surface) => ({
    slug: slug(surface),
    pascal: pascal(surface),
    ...describe(field, surface),
  }));

  const model = withHelpers(description.model);
  const files = {
    [`lib/${name}.ts`]: `${importsFor(model, {})}\n\n${model}`,
    [`lib/${name}.spec.ts`]: specOf(field, surfaces),
  };
  for (const [file, code] of Object.entries(field.extra)) {
    files[`lib/${file}`] = code.trim();
  }
  for (const pipe of Object.keys(field.pipes)) {
    files[`lib/${slugOf(pipe)}-pipe.ts`] = pipeOf(field, pipe);
  }
  for (const surface of surfaces) {
    Object.assign(files, await writeComponent(field, surface));
  }
  const types = typesOf(description.model);
  files['index.ts'] = [
    ...surfaces.map(
      ({ slug }) => `export * from './lib/${name}-${slug}/${name}-${slug}';`,
    ),
    ...(types.length
      ? [`export type { ${types.join(', ')} } from './lib/${name}';`]
      : []),
  ].join('\n');
  return files;
}

function describe(field, surface) {
  const description = field[camel(surface)];
  if (!description) throw new Error(`${field.slug} has no ${surface}`);
  return typeof description === 'string'
    ? { template: `{{ ${description} }}` }
    : description;
}
