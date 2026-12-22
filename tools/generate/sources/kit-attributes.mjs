/** What the kits and the pages about a listing look for in it, so the demo has it. See `areas/kits.mjs`. */
import { kitAttributes } from '../areas/kits.mjs';

export async function kitAttributesFile(map) {
  const kits = map.areas.find(({ name }) => name === 'kits').domains;
  const known = ['listing', ...kits.map(({ name }) => name)]
    .map((name) => [name, kitAttributes(name)])
    .filter(([, attributes]) => attributes.length);
  const lines = known.map(
    ([kit, attributes]) =>
      `'${kit}': [${attributes
        .map(({ name, options, example, others }) =>
          JSON.stringify({
            name,
            // Any of them for a listing's own widgets. Those of a kit come with examples that fit together.
            ...(kit === 'listing' && {
              options: options?.map((one) => one.value ?? one),
            }),
            example,
            others,
          }),
        )
        .join(',\n')}]`,
  );
  return `/** An attribute only a kit asks for, with a value that shows what it can do. */
export interface KitAttribute {
  readonly name: string;
  readonly options?: readonly string[];
  readonly example?: unknown;
  /** The same of other listings, in the same order: all second ones belong together. */
  readonly others?: readonly unknown[];
}

/**
 * By kit: what its widgets look for in a listing, besides the market's own catalog.
 * Under \`listing\` is what any kind of listing may have.
 */
export const KIT_ATTRIBUTES: Readonly<Record<string, readonly KitAttribute[]>> = {${lines.join(',\n')}};
`;
}
