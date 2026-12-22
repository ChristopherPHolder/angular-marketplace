import { readFileSync } from 'node:fs';

/** The part of `tools/map/map.json` that configurations name things from. */
interface PlanFile {
  readonly areas: readonly {
    readonly name: string;
    readonly domains: readonly {
      readonly name: string;
      readonly pages?: readonly string[];
      readonly widgets?: readonly string[];
    }[];
  }[];
  readonly links: readonly { readonly via: string; readonly name: string }[];
  readonly layouts: readonly Named[];
  readonly interactions: readonly {
    readonly name: string;
    readonly options: readonly string[];
  }[];
  readonly fields: { readonly types: readonly string[] };
  readonly presets: readonly { readonly name: string }[];
  readonly sources: readonly { readonly name: string }[];
}
interface Named {
  readonly kind: string;
  readonly options: readonly string[];
}

/** `price history` → `price-history`, as the libraries are called. */
const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z\d]+/g, '-')
    .replace(/^-|-$/g, '');

/** Every name a market's configuration can use, whether it was built yet or not. */
export function readPlan() {
  // Tests run from the root of the repository.
  const file = readFileSync('tools/map/map.json', 'utf8');
  const plan = JSON.parse(file) as PlanFile;
  const domains = plan.areas.flatMap(({ name: area, domains }) =>
    domains.map((domain) => ({ ...domain, module: `${area}/${domain.name}` })),
  );
  const below = (part: 'pages' | 'widgets') =>
    domains.flatMap((domain) =>
      (domain[part] ?? []).map((name) => `${domain.module}/${slug(name)}`),
    );
  return {
    areas: plan.areas.map(({ name }) => name),
    modules: domains.map(({ module }) => module),
    pages: below('pages'),
    widgets: below('widgets'),
    topics: plan.links
      .filter(({ via }) => via === 'topic')
      .map(({ name }) => name),
    layouts: (kind: string) =>
      plan.layouts.find((one) => one.kind === kind)?.options.map(slug) ?? [],
    choices: (interaction: string) =>
      plan.interactions
        .find(({ name }) => slug(name) === interaction)
        ?.options.map(slug) ?? [],
    fields: plan.fields.types.map(slug),
    presets: plan.presets.map(({ name }) => name),
    sources: plan.sources.map(({ name }) => name),
  };
}
