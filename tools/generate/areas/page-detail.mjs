/** Pages about one thing, whose id is in the address. */
import { entityOf } from './about.mjs';
import { arranged, hasView } from './arranged.mjs';
import { permissionFor, pascal } from '../names.mjs';
import { detailPathFor } from './domain.mjs';
import { needsApi, tag } from './page-list.mjs';
import {
  factRow,
  factsOf,
  isForEverybody,
  isStaffPage,
  lookOf,
} from './facts-view.mjs';
import { optionConstants, optionsConstant } from './fields-view.mjs';
import { component, isPrivate, spec, titleOf } from './pages.mjs';
import { many, nameMany, nameOne, readerOf } from './stores.mjs';
import { VERBS } from './topics.mjs';
import { happyPath, hasWay } from './usual-way.mjs';
import { SPECIAL_STORES } from './special-stores.mjs';
import { canQuickEdit, hasInspector } from './ways.mjs';

/** What each action is called on a button, and what it needs to know. */
const ACTIONS = {
  'bag.add': ['Add to bag', 'bag', 'listing'],
  'saved.toggle': ['Save it for later', 'heart', 'listing'],
  'compare.add': ['Compare', 'copy', 'listing'],
  'offer.start': ['Make an offer', 'tag', 'listing'],
  'message.start': ['Write a message', 'message', 'any'],
  'report.start': ['Report it', 'flag', 'any'],
  'review.write': ['Write a review', 'star', 'any'],
  'boost.start': ['Boost it', 'sparkles', 'listing'],
  'insurance.quote': ['Insure it', 'shield', 'any'],
  'transport.quote': ['Have it delivered', 'truck', 'any'],
  'identity.confirm': ['Confirm it is you', 'lock', 'any'],
  'checkout.start': ['Go to checkout', 'credit-card', 'any'],
  'valuation.start': ['See what it is worth', 'chart', 'listing'],
};

/** What people come to such a page for: the picture is half of it. */
const IS_SHOWN_LARGE = ['listing', 'media-asset'];
/** What markets have widgets for, which then say it instead of the page. */
const HAS_WIDGETS = ['listing', 'seller', 'category', 'collection'];

export function detailParts({ domain, page }) {
  const entity = page.entity ? entityOf(page.entity) : domain.main;
  const isMain = entity === domain.main;
  const actions = domain.runs
    // What nobody can see yet, nobody can buy.
    .filter((name) => ACTIONS[name] && page.slug !== 'listing-preview')
    .map((name) => ({ name, label: ACTIONS[name][0], icon: ACTIONS[name][1] }))
    // The menu shows the first one a market has as a button.
    .sort(
      (one, other) =>
        Number(BUYING.includes(other.name)) - Number(BUYING.includes(one.name)),
    );
  // Who just ordered looks for their other orders, not for listings.
  const related =
    isMain && page.slug !== 'confirmation'
      ? (domain.others.find(({ name }) => name === 'listing') ?? entity)
      : entity;
  const isStaff = isStaffPage(domain);
  const dates = entity.fields.filter(
    (field) =>
      field.kind === 'date' && (isStaff || isForEverybody(entity, field)),
  );
  const isListing = entity.name === 'listing';
  const hasHistory =
    dates.filter(({ optional }) => domain.access !== 'anyone' || !optional)
      .length > 1;
  const long = entity.fields.filter(({ kind }) => kind === 'long-text');
  const progress = isMain && hasWay(domain);
  const hasHighlight =
    !HAS_PARTS.includes(entity.name) && !INSIDES[entity.name];
  const at = {
    domain,
    page,
    entity,
    isMain,
    isListing,
    isStaff,
    actions,
    related,
    name: page.className,
    steps: isMain && domain.verbs.length > 0,
    progress,
    hasHighlight,
    // The heading says it already.
    long: hasHighlight
      ? long.filter(
          ({ name }) =>
            !lookOf(entity).highlight.template.includes(`$.${name}`),
        )
      : long,
    dates: hasHistory ? dates : [],
    media: IS_SHOWN_LARGE.includes(entity.name)
      ? pictureField(entity)
      : undefined,
    facts: factsOf(entity, domain, { hasHighlight, hasDates: hasHistory }),
    relatedLink: detailPathFor(domain, related),
    relatedLabel: `'${related === entity ? `More ${nameMany(related)}` : related.labelMany}'`,
  };
  at.hasStory = Boolean(
    progress || at.long.length || INSIDES[entity.name] || picturesOf(entity),
  );
  at.hasFacts = isListing || at.facts.length > 0;
  at.prefix = tag(at);
  // Several pages show the same of these, so the entity has it.
  at.parts = HAS_PARTS.includes(entity.name)
    ? {
        media: `entity-${entity.name}-pictures`,
        facts: `entity-${entity.name}-facts`,
        story: `entity-${entity.name}-story`,
      }
    : {
        media: `${at.prefix}-media`,
        facts: `${at.prefix}-facts`,
        story: `${at.prefix}-story`,
      };
  return [
    pagePart(at),
    ...(HAS_PARTS.includes(entity.name)
      ? []
      : [
          ...(at.media ? [mediaPart(at)] : []),
          ...(at.hasFacts ? [factsPart(at)] : []),
          ...(at.hasStory ? [storyPart(at)] : []),
        ]),
    specPart(at),
  ];
}

/** What their pages are made of is written by hand, in `entities/<name>/ui`. */
const HAS_PARTS = ['guide', 'listing'];

const pictureField = (entity) =>
  entity.fields.find(({ kind }) => kind === 'picture' || kind === 'pictures');

/** What a page about a listing is there for. The first one a market has stands out. */
const BUYING = ['bag.add', 'offer.start', 'message.start', 'checkout.start'];

/** On the page of a listing, how it is sold decides about these. */
const BY_SALE_MODE = `/** How something is sold for these to make sense, and the widget that does the same. */
const BUYING: Readonly<Record<string, { readonly modes: readonly ListingSaleMode[]; readonly widget?: string }>> = {
  'bag.add': { modes: ['fixed-price', 'offers'], widget: 'purchase/bag/buy-box' },
  'offer.start': { modes: ['offers'], widget: 'purchase/offers/offer-button' },
  'message.start': { modes: ['rental', 'booking', 'contact'] },
};`;
const VERSION = `  /** In the size or colour somebody chose in a widget of this page. */
  private readonly version = computed(() => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    const chosen = this.layout().state.get(CHOSEN_VARIANT);
    return listing && asVariant(listing, chosenVariant(listing, chosen));
  });`;
const fittingActions = (
  page,
) => `  /** With the size or colour somebody chose in a widget of this page. */
  protected readonly params = computed((): ActionParams => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    const { state } = this.layout();
    const variant = chosenVariant(listing, state.get(CHOSEN_VARIANT))?.id;
    const quantity = state.get(CHOSEN_QUANTITY);
    return {
      ...(listing && { listingId: listing.id }),
      ...(variant && { variant }),
      ...(quantity && { quantity: String(quantity) }),
    };
  });
  /** Only what fits how it is sold, and what no widget on the page does already. */
  protected readonly actions = computed(() => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    const page = this.market.configuration().pages['${page}'];
    const placed = Object.values(page?.slots ?? {})
      .flat()
      .flatMap(({ widgets }) => widgets.map(({ widget }) => widget));
    return ACTIONS.filter(({ name }) => {
      const buying = BUYING[name];
      if (!buying) return true;
      const isFor = listing && isListingAvailable(listing) && buying.modes.includes(listing.saleMode);
      return isFor && !placed.includes(buying.widget ?? '');
    });
  });`;

function pagePart({
  domain,
  page,
  entity,
  isMain,
  name,
  parts,
  steps,
  related,
  actions,
  dates,
  media,
  isListing,
  hasStory,
  hasFacts,
  isStaff,
  hasHighlight,
  relatedLink,
  relatedLabel,
}) {
  const { typeName: Type, variable, propertyName, contextKey } = entity;
  // Only these pages have widgets to choose a size or colour with.
  const follows = isListing && !isStaff && domain.name === 'details';
  const story = HAS_WIDGETS.includes(entity.name) ? ' use="default"' : '';
  // Next to large pictures there is room for one column, which has both.
  const factsSlot = isListing ? 'summary' : 'side';
  const permission =
    domain.access === 'permission'
      ? permissionFor(domain.areaName, domain.name, 'manage')
      : undefined;
  const inspects = hasInspector(entity);
  // Only the store of what a domain is about can change it.
  const edits = isMain && !SPECIAL_STORES[domain.path] && canQuickEdit(entity);
  const inspector = inspects
    ? `<entity-${entity.name}-inspector [${entity.propertyName}]="shown"${edits ? ` [editable]="${permission ? 'canEdit()' : 'true'}" (saved)="save($event)"` : ''} />
      ${edits ? `@if (saving.problem(); as problem) {\n<ds-alert tone="danger">{{ problem | text }}</ds-alert>\n}` : ''}`
    : '';
  const call = isMain
    ? 'this.store.one(this.id)'
    : `this.store.${readerOf(entity)}(this.id)`;
  const field = entity.fields.find(({ kind }) => kind === 'long-text');
  const relatedCall = related === domain.main ? 'list' : many(related);
  const picture = pictureField(entity);
  const isPublic = !isPrivate(domain);
  // Where the catalog may add what belongs to that kind of listing.
  const showsItsKind = domain.path === 'listing/details';
  const isSold = isListing && actions.some(({ name }) => name === 'bag.add');
  return component({
    name,
    doc: page.intro,
    before: actions.length
      ? `${isSold ? `${BY_SALE_MODE}\n\n` : ''}const ACTIONS: readonly MenuAction[] = [
  ${actions.map(({ name: action, label, icon }) => `{ name: '${action}', label: '${label}', icon: '${icon}'${BUYING.includes(action) ? ', isMain: true' : ''} }`).join(',\n  ')},
];`
      : '',
    template: `<core-page-layout page="${page.configName}" [context]="{ ${contextKey}: id() }"${showsItsKind ? ` [listingType]="${variable}.hasValue() ? ${variable}.value().type : undefined"` : ''}>
  @if (${variable}.hasValue()) {
    @let shown = ${variable}.value();
    ${
      media
        ? `<ng-template coreSlot="media" use="default">
      <${parts.media} [${variable}]="shown" />
    </ng-template>`
        : ''
    }
    <ng-template coreSlot="summary">
      <core-record-heading ${headingInputs({ domain, entity, media })}>
        ${headingContent({ entity, isStaff, isListing, hasHighlight })}
        ${steps ? `<core-next-steps [steps]="steps()" [busy]="moving.isBusy()" (chosen)="move($event)" />` : ''}
        <core-actions-menu ${actions.length ? `[actions]="actions${isSold ? '()' : ''}" ` : ''}[params]="${isSold ? 'params()' : `{ ${contextKey}: shown.id }`}" />
      </core-record-heading>
      ${
        steps
          ? `@if (moving.problem(); as problem) {
        <ds-alert tone="danger">{{ problem | text }}</ds-alert>
      }`
          : ''
      }
    </ng-template>
    ${
      hasStory || dates.length || inspects
        ? `<ng-template coreSlot="main"${story}>
      ${hasStory ? `<${parts.story} [${variable}]="shown" />` : ''}
      ${
        dates.length
          ? `<section>
        <h2>{{ 'What happened when' | text }}</h2>
        <core-moments [moments]="moments()" />
      </section>`
          : ''
      }
      ${inspector}
    </ng-template>`
        : ''
    }
    ${
      hasFacts
        ? `<ng-template coreSlot="${factsSlot}" use="default">
      <${parts.facts} [${variable}]="shown" />
    </ng-template>`
        : ''
    }
    <ng-template coreSlot="related" use="default">
      @if (others().length) {
        <h2>{{ ${relatedLabel} | text }}</h2>
        ${arranged(related, related.name === 'listing' || !hasView(related, 'tile') ? 'grid' : 'equal', { items: 'others()', label: relatedLabel, link: relatedLink, isEven: true })}
      }
    </ng-template>
  } @else if (${variable}.error()) {
    <ng-template coreSlot="main" use="alone">
      <core-load-failure [error]="${variable}.error()" (retry)="${variable}.reload()" />
    </ng-template>
  } @else {
    <ng-template coreSlot="summary">
      <ds-loading-state like="heading" [label]="'Loading' | text" />
    </ng-template>
  }
</core-page-layout>`,
    styles: `${
      dates.length
        ? `section { margin-block-start: calc(var(--space) * 8); }
section:first-child { margin-block-start: 0; }
`
        : ''
    }h2 { margin: 0 0 calc(var(--space) * 4); font: 600 1.25rem / 1.3 var(--font-heading); }
.amount { margin: 0; font: 600 1.5rem / 1.3 var(--font-heading); }`,
    members: `  private readonly store = inject(${domain.storeName});
${permission && (steps || edits) ? '  private readonly permissions = inject(Permissions);' : ''}
${
  edits
    ? `${permission ? `  protected readonly canEdit = computed(() => this.permissions.can('${permission}'));\n` : ''}  protected readonly saving = new Attempt();`
    : ''
}
${isSold ? '  private readonly market = inject(MarketStore);' : ''}
${follows ? '  private readonly layout = viewChild.required(PageLayout);' : ''}

  protected readonly id = injectRouteId();
  protected readonly ${variable} = ${call};
  private readonly around = this.store.${relatedCall}(() => ({ pageSize: ${related === entity ? 5 : 4} }));
  protected readonly others = computed(() =>
    this.around.hasValue() ? this.around.value().items${related === entity ? '.filter(({ id }) => id !== this.id())' : ''} : [],
  );
${follows ? `${VERSION}\n` : ''}${isListing ? `  protected readonly price = computed(() => {\n    ${follows ? 'const version = this.version();\n    return version && listingPrice(version);' : 'return this.listing.hasValue() ? listingPrice(this.listing.value()) : undefined;'}\n  });` : ''}
${isSold ? fittingActions(page.configName) : actions.length ? '  protected readonly actions = ACTIONS;' : ''}
${
  dates.length
    ? `  protected readonly moments = computed((): readonly Moment[] => {
    const ${variable} = this.${variable}.hasValue() ? this.${variable}.value() : undefined;
    return [
      ${dates.map((date) => `{ label: '${date.label}', at: ${variable}?.${date.name} }`).join(',\n      ')},
    ];
  });`
    : ''
}
${
  steps
    ? `  protected readonly steps = computed(() =>
    this.${variable}.hasValue()${permission ? ` && this.permissions.can('${permission}')` : ''} ? this.store.steps(this.${variable}.value()) : [],
  );
  protected readonly moving = new Attempt();`
    : ''
}

  constructor() {
    describePage(() => {
      const ${variable} = this.${variable}.hasValue() ? this.${variable}.value() : undefined;
      return {
        title: ${variable} ? ${propertyName}Title(${variable}) : ${JSON.stringify(titleOf(page))},
        description: ${field ? `${variable}?.${field.name}` : JSON.stringify(page.intro.replaceAll("'", '’'))},${picture && isPublic ? `\n        image: ${variable}?.${picture.name}${picture.kind === 'pictures' ? '[0]' : ''}?.src,` : ''}${isPublic ? '' : '\n        isPrivate: true,'}
      };
    });
  }
${
  steps
    ? `
  protected async move(status: ${Type}Status): Promise<void> {
    const ${variable} = this.${variable}.value();
    if (!${variable}) return;
    await this.moving.run(async () => this.${variable}.set(await this.store.move(${variable}, status)));
  }`
    : ''
}${
      edits
        ? `
  protected async save(changes: Partial<${Type}>): Promise<void> {
    const ${variable} = this.${variable}.value();
    if (!${variable}) return;
    await this.saving.run(async () => this.${variable}.set(await this.store.change(${variable}.id, changes)));
  }`
        : ''
    }`,
  });
}

const mediaPart = ({ name, entity, media }) => {
  const { variable } = entity;
  const isMany = media.kind === 'pictures';
  return component({
    name: `${name}Media`,
    doc: isMany
      ? 'The pictures: the first one large, the others below it.'
      : 'The picture itself, as large as there is room.',
    template: isMany
      ? `<ul>
  @for (picture of ${variable}().${media.name}; track $index) {
    <li><ds-image ratio="4 / 3" [priority]="$first" [src]="picture.src" [alt]="picture.alt" /></li>
  }
</ul>`
      : `@if (${variable}().${media.name}; as picture) {
  <ds-image ratio="16 / 9" [priority]="true" [src]="picture.src" [alt]="picture.alt" />
}`,
    styles: isMany
      ? `ul { display: grid; grid-template-columns: repeat(4, 1fr); gap: calc(var(--space) * 2); margin: 0; padding: 0; list-style: none; }
li:first-child { grid-column: 1 / -1; }
ds-image { display: block; overflow: clip; border-radius: var(--radius); }`
      : 'ds-image { display: block; overflow: clip; border-radius: var(--radius); }',
    members: `  readonly ${variable} = input.required<${entity.typeName}>();`,
  });
};

/** Which one it is: its name, its picture and the page it came from. */
function headingInputs({ domain, entity, media }) {
  const { propertyName } = entity;
  const { avatar, image } = lookOf(entity);
  const back =
    domain.pages.find((one) => one.kind === 'list') ??
    domain.pages.find((one) => one.kind === 'overview');
  const isMany = entity.fields.some(
    (field) => field.name === image && field.kind === 'pictures',
  );
  return [
    `[heading]="shown | ${propertyName}Title"`,
    back &&
      `back="${back.path}" backLabel="${titleOf(back).replaceAll("'", '’')}"`,
    !media &&
      image &&
      `[cover]="shown.${image}${entity.fields.some(({ name, kind }) => name === image && kind === 'pictures') ? '[0]' : ''}"`,
    avatar && `[mark]="shown.${avatar}"`,
  ]
    .filter(Boolean)
    .join(' ');
}

/** What matters most about it, next to its name and below it. */
function headingContent({ entity, isStaff, isListing, hasHighlight }) {
  const { name, propertyName } = entity;
  const { usual, amount } = lookOf(entity);
  const label = `<entity-${name}-label state [${propertyName}]="shown" />`;
  const state = !entity.statuses.length
    ? ''
    : usual && !isStaff
      ? `@if (shown.status !== '${usual}') {
          ${label}
        }`
      : label;
  const amountField = entity.fields.find((one) => one.name === amount);
  const says = isListing
    ? `@if (price(); as price) {
          <entity-price-label summary class="amount" [price]="price" />
        }`
    : hasHighlight
      ? `<entity-${name}-highlight summary [${propertyName}]="shown" />`
      : amountField
        ? `<p summary class="amount">{{ shown.${amount} | money }}</p>`
        : '';
  return [state, says].filter(Boolean).join('\n        ');
}

const factsPart = ({ name, domain, entity, facts, isStaff }) => {
  const { variable, typeName } = entity;
  const rows = facts.map((field) => factRow(entity, field, domain, 'shown'));
  return component({
    name: `${name}Facts`,
    doc: isStaff
      ? 'Everything on record about it.'
      : 'What helps to decide, without what the page says anyway.',
    template: `<h2>{{ 'At a glance' | text }}</h2>
@let shown = ${variable}();
<dl>
  ${rows.join('\n')}
</dl>`,
    styles: `:host { display: block; }
:host(:not(:first-child)) { margin-block-start: calc(var(--space) * 6); }
h2 { margin: 0 0 calc(var(--space) * 2); font: 600 1.125rem / 1.3 var(--font-heading); }
dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); column-gap: calc(var(--space) * 8); margin: 0; }
div { display: flex; justify-content: space-between; gap: calc(var(--space) * 4); padding-block: calc(var(--space) * 2); border-block-end: 1px solid var(--color-border); }
dt { color: var(--color-text-muted); }
dd { min-inline-size: 0; margin: 0; overflow-wrap: anywhere; text-align: end; }`,
    members: `  readonly ${variable} = input.required<${typeName}>();
${optionConstants(entity, facts)}`,
  });
};

/** What is inside some of them, such as the messages of a conversation. */
const INSIDES = {
  order: `<section>
  <h2>{{ 'What was ordered' | text }}</h2>
  <ul class="lines">
    @for (line of order().lines; track $index) {
      <li>
        <ds-image ratio="1" [src]="line.picture?.src" alt="" />
        <a dsLink [coreMarketLink]="'listing/details/' + line.listingId">{{ line.listingName }}</a>
        <span>{{ line.quantity | number }} × {{ line.price | money }}</span>
      </li>
    }
  </ul>
</section>`,
  invoice: `<section>
  <h2>{{ 'What it is for' | text }}</h2>
  <ul class="lines">
    @for (line of invoice().lines; track $index) {
      <li>
        <span class="count">{{ line.quantity | number }} ×</span>
        <strong>{{ line.text }}</strong>
        <span>{{ line.price | money }}</span>
      </li>
    }
  </ul>
</section>`,
  shipment: `<section>
  <h2>{{ 'Where it was' | text }}</h2>
  <ds-timeline [label]="'Where it was' | text">
    @for (event of shipment().events; track $index) {
      <ds-timeline-item [heading]="event.text + ', ' + event.place" [time]="event.at | date" [dateTime]="event.at" state="done" />
    }
  </ds-timeline>
</section>`,
  conversation: `<section>
  <h2>{{ 'Messages' | text }}</h2>
  <ol>
    @for (message of conversation().messages; track message.id) {
      <li [class.own]="message.authorId === conversation().startedById">
        <strong>{{ message.authorName }}</strong>
        <p>{{ message.text }}</p>
        <time [attr.datetime]="message.sentAt">{{ message.sentAt | date }}</time>
      </li>
    }
  </ol>
</section>`,
};
const picturesOf = (entity) =>
  ['claim', 'review'].includes(entity.name)
    ? entity.fields
        .filter(({ kind }) => kind === 'pictures')
        .map(
          (field) => `@if (${entity.variable}().${field.name}.length) {
  <section>
    <h2>{{ '${field.label}' | text }}</h2>
    <ul class="pictures">
      @for (picture of ${entity.variable}().${field.name}; track $index) {
        <li><ds-image ratio="4 / 3" [src]="picture.src" [alt]="picture.alt" /></li>
      }
    </ul>
  </section>
}`,
        )
        .join('\n')
    : '';

function storyPart({ domain, name, entity, long, progress }) {
  const { typeName: Type, variable, propertyName } = entity;
  return component({
    name: `${name}Story`,
    doc: `What there is to know about this ${nameOne(entity)}.`,
    before: progress
      ? `const WAY: readonly ${Type}Status[] = [${happyPath(entity)
          .map(({ value }) => `'${value}'`)
          .join(', ')}];`
      : '',
    template: `${progress ? `<core-status-way [status]="${variable}().status" [statuses]="statuses" [way]="way" />\n` : ''}${long
      .map((field) =>
        field.optional
          ? `@if (${variable}().${field.name}; as ${field.name}) {
  <section>
    <h2>{{ '${field.label}' | text }}</h2>
    <p>{{ ${field.name} }}</p>
  </section>
}`
          : `<section>
  <h2>{{ '${field.label}' | text }}</h2>
  <p>{{ ${variable}().${field.name} }}</p>
</section>`,
      )
      .join('\n')}
${(INSIDES[entity.name] ?? '').replaceAll(`${propertyName}()`, `${variable}()`)}
${picturesOf(entity)}`,
    styles: `:host { display: grid; gap: calc(var(--space) * 6); }
ul, ol { display: grid; gap: calc(var(--space) * 3); margin: 0; padding: 0; list-style: none; }
.lines li { display: grid; grid-template-columns: 3.5rem 1fr auto; align-items: center; gap: calc(var(--space) * 3); }
.count { color: var(--color-text-muted); }
.pictures { grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr)); }
ol li { justify-self: start; max-inline-size: min(100%, 34rem); padding: calc(var(--space) * 3) calc(var(--space) * 4); border-radius: var(--radius); background: var(--color-surface); }
.own { justify-self: end; background: color-mix(in srgb, var(--color-primary) 12%, var(--color-surface)); }
time { color: var(--color-text-muted); font-size: 0.75rem; }
h2 { margin: 0 0 calc(var(--space) * 2); font-family: var(--font-heading); font-size: 1.25rem; }
p { max-inline-size: 68ch; margin: 0; line-height: 1.6; white-space: pre-line; }`,
    members: `  readonly ${variable} = input.required<${Type}>();${
      progress
        ? `

  protected readonly statuses = ${optionsConstant(entity)};
  protected readonly way = WAY;`
        : ''
    }`,
  });
}

function specPart(at) {
  const { domain, page, entity, name, steps, actions, dates } = at;
  const { typeName: Type, propertyName, contextKey } = entity;
  const isSold =
    entity.name === 'listing' && actions.some(({ name }) => name === 'bag.add');
  const seed = many(entity);
  const manyName = pascal(entity.plural);
  const title = `${propertyName}Title(ONE)`;
  const heading = `(await screen.findAllByText(${title})).length`;
  const tests = [
    `it('shows the one from the address', async () => {
    openPage();

    expect(${heading}).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(${title});
  });`,
    `it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(HTMLElement);
  });`,
    `it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(${heading}).toBeGreaterThan(0);
  });`,
  ];
  const { access } = domain;
  const kept = entity.fields.find(
    (field) =>
      ['number', 'text'].includes(field.kind) &&
      !isForEverybody(entity, field) &&
      !field.optional,
  );
  if (kept && access !== 'permission') {
    tests.push(`it('leaves the record of it to those who work with it', async () => {
    openPage();

    await screen.findAllByText(${title});
    expect(screen.queryByText('${kept.label}')).toBeNull();
  });`);
  }
  const start =
    steps &&
    entity.statuses.find(({ next = [] }) =>
      next.some((one) => domain.verbs.includes(one)),
    );
  if (start) {
    const FINALS = [
      'blocked',
      'cancelled',
      'closed',
      'declined',
      'dismissed',
      'ended',
      'refunded',
      'rejected',
      'withdrawn',
    ];
    const to = start.next
      .filter((one) => domain.verbs.includes(one))
      .sort(
        (a, b) => Number(FINALS.includes(a)) - Number(FINALS.includes(b)),
      )[0];
    tests.push(`it('takes the next step', async () => {
    const fake = openPage({ status: '${start.value}' });

    await userEvent.click(await screen.findByRole('button', { name: '${VERBS[to]}' }));
    ${FINALS.includes(to) ? "await userEvent.click(await screen.findByRole('button', { name: 'Yes, go on' }));" : ''}

    await expect.poll(() => fake.get${manyName}()).toMatchObject([{ status: '${to}' }]);
  });`);
  }
  if (actions.length) {
    const [action] = actions;
    tests.push(`it('offers only what this market can do', async () => {
    openPage({ unavailable: [${actions
      .slice(1)
      .map((one) => `'${one.name}'`)
      .join(', ')}] });

    await userEvent.click(await screen.findByRole('button', { name: '${action.label}' }));
    await userEvent.click(screen.getByRole('button', { name: 'More' }));

    expect(TestBed.inject(ActionsFake).ran()).toEqual([{ name: '${action.name}', params: { ${contextKey}: ONE.id } }]);
    ${actions[1] ? `expect(screen.queryByRole('menuitem', { name: '${actions[1].label}' })).toBeNull();` : ''}
  });`);
    if (isSold) {
      tests.push(
        `it('asks people to write where a price tag isn’t enough', async () => {
    openPage({ listing: { ...ONE, saleMode: 'contact' } });

    expect(await screen.findByRole('button', { name: 'Write a message' })).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('button', { name: 'Add to bag' })).toBeNull();
  });`,
        `it('leaves buying to the widget that does it', async () => {
    openPage();
    await screen.findByRole('button', { name: 'Add to bag' });

    useMarket({
      market: 'wheels',
      pages: {
        '${page.configName}': {
          template: 'listing/classic',
          slots: { summary: [{ arrange: 'stack', widgets: [{ widget: 'purchase/bag/buy-box' }] }] },
        },
      },
    });

    await expect.poll(() => screen.queryByRole('button', { name: 'Add to bag' })).toBeNull();
  });`,
      );
    }
  } else if (dates.length) {
    tests.push(`it('says what happened when', async () => {
    openPage();

    expect(await screen.findByRole('heading', { name: 'What happened when' })).toBeInstanceOf(HTMLElement);
    expect((await screen.findAllByText('${dates[0].label}')).length).toBeGreaterThan(0);
  });`);
  }
  return spec(
    name,
    `describe(${name}, () => {
  ${tests.join('\n\n  ')}

  const ONE = ${propertyName}Mother.build({ id: 'demo:4'${isSold ? ", status: 'live', quantity: 1, saleMode: 'offers'" : ''} });

  function openPage({ id = ONE.id, refusal${isSold ? ', listing = ONE' : ''}${start ? ', status = ONE.status' : ''}${actions.length ? ', unavailable = []' : ''} }: {
    readonly id?: string;
    readonly refusal?: number;
    ${isSold ? 'readonly listing?: Listing;' : ''}
    ${start ? `readonly status?: ${Type}Status;` : ''}
    ${actions.length ? 'readonly unavailable?: readonly string[];' : ''}
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provide${domain.typeName}Fakes({ ${seed}: [${start ? '{ ...ONE, status }' : isSold ? 'listing' : 'ONE'}] }),
        ${needsApi(domain) ? 'provideApiClientFake(),' : ''}
        provideActionsFake(),
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { paramMap: of(convertToParamMap({ id })) } },
      ],
    });
    ${actions.length ? 'TestBed.inject(ActionsFake).setUnavailable(...unavailable);' : ''}
    const fake = TestBed.inject(${Type}RepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(${name});
    return fake;
  }
});
`,
  );
}
