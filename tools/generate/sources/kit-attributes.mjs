/** What the kits and the pages about a listing look for in it, so the demo has it. See `areas/kits.mjs`. */
import { slug } from '../names.mjs';
import { kitAttributes } from '../areas/kits.mjs';

export async function kitAttributesFile(map) {
  const kits = map.areas.find(({ name }) => name === 'kits').domains;
  const known = ['listing', ...kits.map(({ name }) => name)]
    .map((name) => [name, kitAttributes(name) ?? []])
    .filter(([, attributes]) => attributes.length);
  const lines = known.map(
    ([name, attributes]) =>
      `'${name}': [${attributes
        .map(({ name: attribute, label, type, unit, options, example }) =>
          JSON.stringify({ name: attribute, label, type: slug(type), unit, options, example }),
        )
        .join(',\n')}]`,
  );
  return `import type { AttributeDefinition } from '@marketplace/core/catalog/util';

/** An attribute only a kit asks for, with a value that shows what it can do. */
export interface KitAttribute extends AttributeDefinition {
  readonly example?: unknown;
}

/**
 * By kit: what its widgets look for in a listing, besides the market's own catalog.
 * Under \`listing\` is what any kind of listing may have.
 */
export const KIT_ATTRIBUTES: Readonly<Record<string, readonly KitAttribute[]>> = {${lines.join(',\n')}};
`;
}
