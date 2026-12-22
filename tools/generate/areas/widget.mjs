/** Puts a widget library together: the widget, its designs, skeleton, settings and tests. */
import { pascal, sentence, slug } from '../names.mjs';
import { component, kebab, library, spec } from './code.mjs';
import {
  literal,
  optionsPart,
  quote,
  settingsMount,
  settingsPart,
  settingsTest,
} from './options.mjs';

/** More designs than this load one by one, when they are drawn. */
const TOGETHER = 3;

/**
 * @param at { plan, path, prefix, area, domain, widget, name, designs }
 * @param make what a family decided:
 *   doc         what the widget is for, in one sentence
 *   options     what a market can choose, from `options.mjs`
 *   resources   what it loads: [{ name, call, isEmpty, empty, failed }]
 *   inputs      what each design gets besides `options`: [{ name, type, value }]
 *   outputs     what a design can ask for: [{ name, type, call }]
 *   members     more of the widget's class
 *   designs     { [design]: { doc, template, styles, members, before } }
 *   skeleton    the template of the placeholder, or its shape
 *   parts       more parts, such as calculations and the tests of them
 *   proof       a text every design shows
 *   tests       more tests of the widget
 *   mount       { placed, providers, arrange }
 *   sellerForm  a part with the seller's questions
 */
export function widgetLibrary(at, make) {
  const { name, designs } = at;
  const {
    doc,
    options,
    resources = [],
    inputs = [],
    outputs = [],
    members = '',
    parts = [],
    proof,
    tests = [],
    mount = {},
    sellerForm,
    testing = [],
  } = make;
  const heading = `“${sentence(at.widget)}”`;
  const optionsName = `${name}Options`;
  const designParts = designs.map((design) => {
    const drawn = make.designs[design];
    if (!drawn) throw new Error(`${at.path}: no design "${design}"`);
    const usesOptions = /\boptions\(\)/.test(
      `${drawn.template}${drawn.members ?? ''}${drawn.host ?? ''}`,
    );
    const uses = (name) =>
      new RegExp(`\\b${name}\\b`).test(
        `${drawn.template}${drawn.members ?? ''}${drawn.host ?? ''}`,
      );
    const ownInputs = inputs.filter(({ name }) => uses(name));
    const ownOutputs = outputs.filter(({ name }) => uses(name));
    const own = [
      ...(usesOptions
        ? [`  readonly options = input.required<${optionsName}>();`]
        : []),
      ...ownInputs.map(
        ({ name, type }) => `  readonly ${name} = input.required<${type}>();`,
      ),
      ...ownOutputs.map(
        ({ name, type = 'void' }) => `  readonly ${name} = output<${type}>();`,
      ),
    ].join('\n');
    return {
      design,
      usesOptions,
      ownInputs,
      ownOutputs,
      part: component({
        ...drawn,
        name: `${name}${pascal(design)}`,
        members: [own, drawn.members].filter(Boolean).join('\n\n'),
        isPrivate: true,
      }),
    };
  });

  const tagOf = ({ design, usesOptions, ownInputs, ownOutputs }) =>
    `<${at.prefix}-${kebab(`${name}${pascal(design)}`)}${usesOptions ? ' [options]="options"' : ''}${ownInputs
      .map(({ name, value }) => ` [${name}]="${value}"`)
      .join(
        '',
      )}${ownOutputs.map(({ name, call }) => ` (${name})="${call}"`).join('')} />`;
  const isSplit = designs.length > TOGETHER;
  const skeletonTag = `<${at.prefix}-${kebab(name)}-skeleton />`;
  const draw = (one) =>
    isSplit
      ? `@defer (on immediate; hydrate on viewport) {
        ${tagOf(one)}
      } @placeholder {
        ${skeletonTag}
      }`
      : tagOf(one);
  const [first, ...others] = designParts;
  const drawn = others.length
    ? `@switch (design) {
    ${others.map((one) => `@case ('${slug(one.design)}') { ${draw(one)} }`).join('\n    ')}
    @default { ${draw(first)} }
  }`
    : tagOf(first);
  const template = resources.reduceRight((inside, one) => {
    const { name: resource, isEmpty, empty, failed } = one;
    return `@if (${resource}.hasValue()) {
  ${
    isEmpty
      ? `@if (${isEmpty}) {
    ${empty.startsWith('<') ? empty : `<ds-empty-state [heading]="${quoteText(empty)} | text" [level]="3" />`}
  } @else {
    ${inside}
  }`
      : inside
  }
} @else if (${resource}.error()) {
  <core-error-message message="${failed}" (retry)="${resource}.reload()" />
} @else {
  ${skeletonTag}
}`;
  }, drawn);

  const usesOptions =
    /\boptions\b/.test(members) ||
    designParts.some((one) => one.usesOptions) ||
    /\boptions\b/.test(template) ||
    resources.some(({ call }) => /\boptions\b/.test(call));
  const widget = component({
    name: `${name}Widget`,
    doc,
    from: make.from,
    before: make.before,
    template,
    host: make.host,
    providers: make.providers,
    styles:
      make.styles ?? ':host { display: block; container-type: inline-size; }',
    members: [
      `  private readonly widget = injectWidget<${optionsName}>();`,
      make.injects,
      [
        others.length &&
          `  protected readonly design = this.widget.design ?? '${slug(first.design)}';`,
        usesOptions &&
          `  protected readonly options = read${optionsName}(this.widget.options);`,
      ]
        .filter(Boolean)
        .join('\n'),
      ...resources.map(
        ({ name, call }) => `  protected readonly ${name} = ${call};`,
      ),
      members,
    ]
      .filter(Boolean)
      .join('\n'),
  });
  const skeleton = component({
    name: `${name}Skeleton`,
    doc: 'Keeps the place free while the rest loads.',
    isPrivate: true,
    ...skeletonOf(make.skeleton),
  });
  const settings = settingsPart(name, heading, options);

  const providers = [
    'provideWidget(placed)',
    'provideRouter([])',
    ...(mount.providers ?? []),
  ];
  const needsProof = proof && designs.length > 1;
  const body = [
    ...tests,
    needsProof &&
      `  it.each(${literal(designs.map(slug))})('says what matters as “%s”', async (design) => {
    ${mount.isAsync ? 'await ' : ''}mount${name}({ design });

    expect((await screen.findAllByText(${proof})).length).toBeGreaterThan(0);
  });`,
    settingsTest(name, options),
  ].filter(Boolean);
  const mountCode = `  ${mount.isAsync ? 'async ' : ''}function mount${name}(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [${providers.join(', ')}],
    });
    ${mount.arrange ?? ''}
    TestBed.createComponent(${name}Widget);
    ${mount.returns ? `return ${mount.returns};` : ''}
  }`;
  const all = [
    optionsPart(name, options),
    ...parts,
    widget,
    ...designParts.map(({ part }) => part),
    skeleton,
    settings,
    ...(sellerForm ? [sellerForm] : []),
    spec(
      `${name}Widget`,
      `describe(${name}Widget, () => {
${body.join('\n\n')}

${mountCode}

${settingsMount(name)}
});
${mount.after ?? ''}`,
      { from: make.testFrom },
    ),
  ];
  return library({
    plan: at.plan,
    path: at.path,
    prefix: at.prefix,
    parts: all,
    testing: [
      'core/widgets/util',
      'core/forms/testing',
      'core/actions/testing',
      'core/configuration/testing',
      'core/api/testing',
      'core/notifications/util',
      ...testing,
    ],
  });
}

const quoteText = (text) => `'${text.replaceAll("'", "\\'")}'`;

/** A placeholder with about the size and rhythm of what comes. */
function skeletonOf(shape = 'text') {
  if (typeof shape === 'object') return shape;
  const inside = {
    text: `<ds-skeleton width="40%" height="1.5rem" shape="block" />
  <ds-skeleton [lines]="4" />`,
    card: `<ds-skeleton shape="block" ratio="4 / 3" />
  <ds-skeleton [lines]="2" />`,
    picture: `<ds-skeleton shape="block" ratio="16 / 9" />`,
    bar: `<ds-skeleton shape="block" height="3rem" />`,
    row: `<div class="row">
    <ds-skeleton shape="circle" width="3rem" height="3rem" />
    <ds-skeleton [lines]="2" />
  </div>`,
    chart: `<ds-skeleton width="30%" />
  <ds-skeleton shape="block" height="16rem" />`,
    form: `@for (field of [1, 2, 3]; track field) {
    <ds-skeleton width="25%" />
    <ds-skeleton shape="block" height="2.75rem" />
  }`,
    list: `@for (row of [1, 2, 3, 4]; track row) {
    <div class="row">
      <ds-skeleton shape="block" width="4rem" height="3rem" />
      <ds-skeleton [lines]="2" />
    </div>
  }`,
    grid: `<div class="grid">
    @for (card of [1, 2, 3, 4]; track card) {
      <ds-skeleton shape="block" ratio="1" />
    }
  </div>`,
    table: `@for (row of [1, 2, 3, 4, 5]; track row) {
    <ds-skeleton shape="block" height="2rem" />
  }`,
  }[shape];
  const styles = {
    row: '.row { display: grid; grid-template-columns: auto 1fr; gap: calc(var(--space) * 3); align-items: center; }',
    list: '.row { display: grid; grid-template-columns: auto 1fr; gap: calc(var(--space) * 3); align-items: center; margin-block-end: calc(var(--space) * 3); }',
    grid: '.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr)); gap: calc(var(--space) * 4); }',
  }[shape];
  return {
    template: `<ds-skeleton-group [label]="'Loading' | text">
  ${inside}
</ds-skeleton-group>`,
    styles: styles ?? '',
  };
}
