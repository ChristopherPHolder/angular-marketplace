/** Puts a widget library together: the widget, its designs, skeleton, settings and tests. */
import { pascal, sentence, slug } from '../names.mjs';
import { component, kebab, library, spec } from './code.mjs';
import { domainOf } from './domain.mjs';
import { usesBrowserStorage } from './special-stores.mjs';
import {
  choice,
  literal,
  optionsPart,
  quote,
  settingsMount,
  settingsPart,
  settingsTest,
} from './options.mjs';

export const HEADING = '<h2>{{ options.title | text }}</h2>';

/** More designs than this load one by one, when they are drawn. */
const TOGETHER = 3;

/**
 * @param at { plan, path, prefix, area, domain, widget, name, designs }
 * @param make what a family decided:
 *   doc         what the widget is for, in one sentence
 *   options     what a market can choose, from `options.mjs`
 *   about       what the page has to be about: { id, member, hint }, from `families/about.mjs`
 *   resources   what it loads: [{ name, call, isEmpty, empty, failed, failing, again }], and
 *               `has` as an expression for what isn't a `resource()`. Without `failed`,
 *               nobody hears about a failure and nothing keeps its place
 *   inputs      what each design gets besides `options`: [{ name, type, value }]
 *   outputs     what a design can ask for: [{ name, type, call }]
 *   members     more of the widget's class
 *   designs     { [design]: { doc, template, styles, members, before } }
 *   skeleton    the template of the placeholder, or its shape
 *   parts       more parts, such as calculations and the tests of them
 *   proof       a text every design shows, or `{ by: 'AltText', text, designs }`, where only
 *               some of them do without a click
 *   tests       more tests of the widget
 *   below       what stands under every design, such as a dialog
 *   wrapDesigns puts something around the design that is drawn, such as `@if`
 *   above       what stands over every design, such as a heading
 *   mount       { context, seed, repository, emptySeed, fixtures, providers, arrange, returns, isAsync, after },
 *               and `parameters: [["url = '/'", 'readonly url?: string']]` for what a test says itself
 *   whenEmpty   'say' when having nothing is worth saying: an invitation, or the point of the page.
 *               Otherwise a widget hides on pages for everybody, and says so on the others
 *   sellerForm  a part with the seller's questions, or a list with its spec
 */
export function widgetLibrary(at, make) {
  const { name, designs } = at;
  const nothing = nothingToShow(make);
  const options = [
    ...make.options,
    ...(nothing
      ? [
          choice(
            'whenEmpty',
            'When there is nothing to show',
            make.whenEmpty ??
              (domainOf(at.domain).access === 'anyone' ? 'hide' : 'say'),
            ['hide', 'say'],
          ),
        ]
      : []),
  ];
  const {
    doc,
    resources = [],
    outputs = [],
    parts = [],
    proof,
    tests = [],
    mount = {},
    sellerForm,
    testing = [],
  } = make;
  const usesCurrency = designs.some((design) =>
    /\bcurrency\(\)/.test(
      `${make.designs[design]?.template}${make.designs[design]?.members}`,
    ),
  );
  const inputs = [
    ...(make.inputs ?? []),
    ...(usesCurrency
      ? [{ name: 'currency', type: 'string', value: 'currency()' }]
      : []),
  ];
  const members = [withCurrency(make, usesCurrency), make.members]
    .filter(Boolean)
    .join('\n');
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
  // A tab or a title around the widget says it already.
  const above = make.above?.replace(HEADING, `@if (!label) {\n  ${HEADING}\n}`);
  const all = [above, make.wrapDesigns?.(drawn) ?? drawn, make.below]
    .filter(Boolean)
    .join('\n');
  const loaded = resources.reduceRight((inside, one) => {
    const { name: resource, isEmpty, empty, failed } = one;
    const failure = failed
      ? `} @else if (${one.failing ?? `${resource}.error()`}) {
  <core-error-message message="${failed}" (retry)="${one.again ?? `${resource}.reload()`}" />
} @else {
  ${skeletonTag}
}`
      : '}';
    return `@if (${hasValue(one)}) {
  ${
    isEmpty
      ? `@if (${isEmpty}) {
    ${empty.startsWith('<') ? empty : `<ds-empty-state [heading]="${quoteText(empty)} | text" [level]="3" />`}
  } @else {
    ${inside}
  }`
      : inside
  }
${failure}`;
  }, all);
  const template = make.about
    ? `@if (!${make.about.member}) {
  <ds-empty-state [heading]="${quoteText(make.about.hint)} | text" [level]="3" />
} @else ${
        resources.length
          ? loaded.replace('@if', 'if')
          : `{
  ${loaded}
}`
      }`
    : loaded;

  const usesOptions =
    nothing ||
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
    host: hostOf(make.host, nothing),
    providers: make.providers,
    styles:
      make.styles ?? ':host { display: block; container-type: inline-size; }',
    members: [
      `  private readonly widget = injectWidget<${optionsName}>();`,
      above?.includes('!label') &&
        `  protected readonly label = this.widget.label;`,
      make.injects,
      make.about &&
        `  protected readonly ${make.about.member} = ${make.about.value ?? `this.widget.context['${make.about.id}']`};`,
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

  const domain = domainOf(at.domain);
  const { asks: sends, keeps } = domain;
  const { context, seed, fixtures, repository, emptySeed } = mount;
  const providers = [
    context
      ? `provideWidget({ context: ${context}, ...placed })`
      : 'provideWidget(placed)',
    ...(seed ? [`${seed.provide}(seed)`] : []),
    // Every page exists, so a test sees where people go.
    "provideRouter([{ path: '**', children: [] }])",
    ...(usesBrowserStorage(domain) ? ['provideBrowserStorageFake()'] : []),
    ...new Set([
      // The store of these sends or keeps something itself.
      ...(sends || keeps ? ['provideApiClientFake()'] : []),
      ...(mount.providers ?? []),
    ]),
  ];
  const needsProof = proof && designs.length > 1;
  const settingsCheck = settingsTest(name, options);
  const isSaid = resources.find(({ empty }) => empty && !empty.startsWith('<'));
  const isHidden = options.at(-1)?.value === 'hide';
  const body = [
    ...tests,
    ...(emptySeed && isSaid
      ? [
          `  it('disappears when there is nothing to show', async () => {
    mount${name}({ seed: ${emptySeed}${isHidden ? '' : ", options: { whenEmpty: 'hide' }"} });

    const words = await screen.findByText(${quote(isSaid.empty)});
    await expect.poll(() => words.closest('[hidden]')).toBeInstanceOf(HTMLElement);
  });`,
          `  it('says so instead where that helps', async () => {
    mount${name}({ seed: ${emptySeed}${isHidden ? ", options: { whenEmpty: 'say' }" : ''} });

    const words = await screen.findByText(${quote(isSaid.empty)});
    expect(words.closest('[hidden]')).toBeNull();
  });`,
        ]
      : []),
    make.about &&
      `  it('needs a page that is about one', async () => {
    mount${name}({ context: {} });

    expect(await screen.findByText(${quote(make.about.hint)})).toBeInstanceOf(HTMLElement);
  });`,
    repository &&
      `  it('can be tried again when loading failed', async () => {
    const repository = mount${name}({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });`,
    needsProof &&
      `  it.each(${literal((proof.designs ?? designs).map(slug))})('says what matters as “%s”', async (design) => {
    ${mount.isAsync ? 'await ' : ''}mount${name}({ design });

    expect((await screen.findAllBy${proof.by ?? 'Text'}(${proof.text ?? proof})).length).toBeGreaterThan(0);
  });`,
    settingsCheck,
  ].filter(Boolean);
  const { parameters = [] } = mount;
  const more = [
    ...parameters.map(([, type]) => type),
    seed && `readonly seed?: ${seed.type}`,
    repository && 'readonly refusal?: number',
  ].filter(Boolean);
  const parameter = more.length
    ? `{ ${[...parameters.map(([name]) => name), seed && `seed = ${seed.value}`, repository && 'refusal'].filter(Boolean).join(', ')}, ...placed }: Partial<PlacedWidget> & { ${more.join('; ')} } = {}`
    : 'placed: Partial<PlacedWidget> = {}';
  const returns = mount.returns ?? (repository && 'repository');
  const mountCode = `  ${mount.isAsync ? 'async ' : ''}function mount${name}(${parameter}) {
    TestBed.configureTestingModule({
      providers: [${providers.join(', ')}],
    });
    ${repository ? `const repository = TestBed.inject(${repository});\n    repository.refuse(refusal);` : ''}
    ${mount.arrange ?? ''}
    TestBed.createComponent(${name}Widget);
    ${returns ? `return ${returns};` : ''}
  }`;
  const written = [
    optionsPart(name, options),
    ...parts,
    widget,
    ...designParts.map(({ part }) => part),
    skeleton,
    settings,
    ...[sellerForm ?? []].flat(),
    spec(
      `${name}Widget`,
      `${fixtures ? `${fixtures}\n\n` : ''}describe(${name}Widget, () => {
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
    parts: written,
    testing: [
      'core/widgets/util',
      'core/forms/testing',
      'core/actions/testing',
      'core/configuration/testing',
      'core/api/testing',
      'core/notifications/util',
      'core/storage/testing',
      ...testing,
    ],
  });
}

const hasValue = ({ name, has }) => has ?? `${name}.hasValue()`;

/** When a widget has nothing to show, as an expression for its template. */
function nothingToShow({ about, resources = [] }) {
  const isEmpty = resources.reduceRight((inside, one) => {
    const cases = [one.isEmpty, inside].filter(Boolean);
    return cases.length
      ? `${hasValue(one)} && ${cases.length > 1 ? `(${cases.join(' || ')})` : cases[0]}`
      : '';
  }, '');
  return [about && `!${about.member}`, isEmpty && `(${isEmpty})`]
    .filter(Boolean)
    .join(' || ');
}

/** Hidden as a whole, so the page leaves no gap for it either. */
const hostOf = (host, nothing) =>
  nothing
    ? `{ ${host ? `${host.trim().slice(1, -1).trim().replace(/,$/, '')}, ` : ''}'[hidden]': \`options.whenEmpty === 'hide' && (${nothing})\` }`
    : host;

/** Amounts are written in the currency of the market. */
function withCurrency({ injects = '', members = '' }, usesCurrency) {
  if (!usesCurrency && !/this\.currency\(\)/.test(members)) return '';
  const hasMarket = /inject\(MarketStore\)/.test(`${injects}${members}`);
  return `${hasMarket ? '' : '  private readonly market = inject(MarketStore);\n'}  protected readonly currency = computed(() => this.market.configuration().currency);`;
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
