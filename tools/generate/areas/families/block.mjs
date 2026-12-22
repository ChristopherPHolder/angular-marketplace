/** What the blocks have in common: how they are written down, what they load, and their usual options. */
import { pascal } from '../../names.mjs';
import { entityOf } from '../about.mjs';
import { detailPathFor, domainOf } from '../domain.mjs';
import { items, text } from '../options.mjs';
import { namesOf, seedOf } from './about.mjs';

/**
 * A block, written as `(at, use) => ({ … })`: what `widgetLibrary()` takes, in
 * the shorthand of `expand()`. `use` knows the names of the domain's own parts.
 */
export const block = (write) => (at) => {
  const made = write(at, partsOf(at));
  const { designs, below, above, wrapDesigns, styles } = made;
  return {
    skeleton: 'picture',
    ...made,
    ...(styles && { styles: css(styles) }),
    ...(above && { above: html(above) }),
    ...(below && { below: html(below) }),
    ...(wrapDesigns && { wrapDesigns: (inside) => html(wrapDesigns(inside)) }),
    designs: Object.fromEntries(
      Object.entries(designs).map(([name, design]) => [name, expand(design)]),
    ),
  };
};

/** A part of a block, written in the same shorthand. */
export function expand(part) {
  return {
    ...part,
    template: html(part.template),
    styles: css(part.styles ?? ''),
  };
}

/**
 * - `[[Words]]` is a text, and `[[{count} left|count: left()]]` one with values
 * - `aria="Words"` is a translated name for screen readers
 */
export const html = (template) =>
  template
    .replace(/\[\[([\s\S]+?)\]\]/g, (_, all) => `{{ ${translated(all)} }}`)
    .replace(
      / aria="([^"]+)"/g,
      (_, all) => ` [attr.aria-label]="${translated(all)}"`,
    );

function translated(all) {
  const [, words, values] = /^([^|]*)(?:\|([\s\S]*))?$/.exec(all);
  return `'${words.trim().replaceAll("'", "\\'")}' | text${values ? `: { ${values.trim()} }` : ''}`;
}

/**
 * - `s(3)` is three times the unit of distance
 * - `@narrow` and `@wide` follow the space the block gets
 * - `@moving` holds only for people who like movement
 */
export const css = (styles) =>
  styles
    .replace(/\bs\((-?[\d.]+)\)/g, 'calc(var(--space) * $1)')
    .replaceAll('@narrow', '@container (width < 40rem)')
    .replaceAll('@wide', '@container (width >= 40rem)')
    .replaceAll('@moving', '@media (prefers-reduced-motion: no-preference)');

/** Where the page about something is, without its id. */
export const pathTo = (at, entity) =>
  detailPathFor(domainOf(at.domain), entityOf(entity));

/** The parts of `blocks/<domain>/ui`, as tags. */
function partsOf(at) {
  const start = `${at.prefix}-${at.domain.split('/')[1]}`;
  return {
    /** The heading and the sentence below it, from the options. */
    heading: (more = '') =>
      `<${start}-heading [heading]="options().title" [text]="options().text"${more} />`,
    /** The button from the options. */
    action: (variant = 'primary', label = 'label', link = 'link') =>
      `<${start}-action${variant === 'primary' ? '' : ` variant="${variant}"`} [label]="options().${label}" [link]="options().${link}" />`,
    offer: (one) => `<${start}-offer [promotion]="${one}" />`,
    code: (code) => `<${start}-code [code]="${code}" />`,
    /** The address of the page about something, for a link. */
    to: (entity, one) =>
      `[coreMarketLink]="'${pathTo(at, entity)}/' + ${one}.id"`,
  };
}

/** The usual words of a block. Leave one out by leaving it empty. */
export const words = ({ title, text: more, label, link }) =>
  [
    title !== undefined && text('title', 'Heading', title),
    more !== undefined && text('text', 'Text below it', more),
    label !== undefined && text('label', 'Text of the button', label),
    link !== undefined && text('link', 'Where the button leads', link),
  ].filter(Boolean);

/** A block that says only what a market wrote. */
export const written = (at) => ({
  mount: { seed: seedOf(at, '{}') },
  testing: [`${at.domain}/testing`],
});

/**
 * What a block loads from the store of its domain.
 *
 * @param wanted by entity:
 *   request   code of the `ListRequest`
 *   empty     what to say when there is nothing
 *   optional  the block is complete without it, so it isn't waited for: the
 *             template gets a list that is empty at first
 *   with      what is special about them in the tests, and `count` how many
 *   named     another name in code than the plural of the entity
 */
export function load(at, wanted) {
  const all = Object.entries(wanted).map(([name, one]) => {
    const entity = entityOf(name);
    const names = namesOf(entity);
    return { ...one, entity, ...names, called: one.named ?? names.plural };
  });
  const needed = all.filter(({ optional }) => !optional);
  const extra = all.filter(({ optional }) => optional);
  const seeds = all
    .filter(({ named }) => !named)
    .map(
      ({ plural, propertyName, count = 4, with: changes }) =>
        `${plural}: ${propertyName}Mother.list(${count}${changes ? `, { ${changes} }` : ''})`,
    );
  const [first] = needed;
  return {
    injects: `  private readonly store = inject(${domainOf(at.domain).storeName});`,
    resources: needed.map(({ called, plural, request, empty, entity }) => ({
      name: called,
      call: `this.store.${plural}(() => (${request}))`,
      failed: `We couldn’t load the ${entity.labelMany.toLowerCase()}`,
      isEmpty: `!${called}.value().items.length`,
      empty,
    })),
    inputs: [
      ...needed.map(({ called, typeName }) => ({
        name: called,
        type: `readonly ${typeName}[]`,
        value: `${called}.value().items`,
      })),
      ...extra.map(({ called, typeName }) => ({
        name: called,
        type: `readonly ${typeName}[]`,
        value: `${called}()`,
      })),
    ],
    members: extra
      .map(
        ({ called, plural, request }) =>
          `  private readonly ${called}Page = this.store.${plural}(() => (${request}));
  protected readonly ${called} = computed(() =>
    this.${called}Page.hasValue() ? (this.${called}Page.value()?.items ?? []) : [],
  );`,
      )
      .join('\n'),
    mount: {
      seed: seedOf(at, `{ ${seeds.join(', ')} }`),
      ...(first && {
        repository: `${first.typeName}RepositoryFake`,
        emptySeed: `{ ${first.plural}: [] }`,
      }),
    },
    testing: [
      `${at.domain}/testing`,
      ...new Set(
        all.flatMap(({ entity }) => [
          `entities/${entity.name}/testing`,
          `entities/${entity.name}/data-access`,
        ]),
      ),
    ],
  };
}

/** What several people wrote at once, such as `load()` and members of a block's own. */
export const join = (...parts) =>
  parts
    .flat()
    .filter(Boolean)
    .map((part) => part.trimEnd())
    .join('\n');

/**
 * The pictures of a block: the ones a market chose, or as long as it has none
 * those of the newest listings, so a block is never empty.
 *
 * @param count how many it needs
 */
export function pictured(at, count, { others = {} } = {}) {
  const loaded = load(at, {
    ...others,
    listing: {
      optional: true,
      named: 'newest',
      request: `this.options.pictures.length ? undefined : { filters: { status: 'live' }, sort: '-publishedAt', pageSize: ${count} }`,
    },
  });
  const type = `${pascal(at.widget)}Picture`;
  return {
    ...loaded,
    options: [
      items(
        'pictures',
        count === 1 ? 'Picture' : 'Pictures',
        type,
        { address: 'text', shows: 'text' },
        [],
        {
          about: 'A picture of the market’s own, and what one sees on it.',
        },
      ),
    ],
    inputs: [
      ...loaded.inputs.filter(({ name }) => name !== 'newest'),
      { name: 'pictures', type: 'readonly Picture[]', value: 'pictures()' },
    ],
    members: join(
      loaded.members,
      `  /** The market's own, or else those of the newest listings. */
  protected readonly pictures = computed((): readonly Picture[] =>
    this.options.pictures.length
      ? this.options.pictures.map(({ address, shows }) => ({ src: address, alt: shows, width: 1600, height: 1200 }))
      : this.newest().flatMap(({ pictures }) => pictures.slice(0, 1)),
  );`,
    ),
    mount: {
      ...loaded.mount,
      seed: seedOf(
        at,
        `{ listings: listingMother.list(${Math.max(count, 2)}, { status: 'live', publishedAt: '2026-03-01T09:00:00Z' })${Object.keys(others).length ? `, ${loaded.mount.seed.value.slice(2, -2)}` : ''} }`,
      ),
    },
  };
}

/** A picture that fills the box around it. `phone` and `desktop` say how wide that is. */
export const image = (picture, phone, desktop, more = '') =>
  `@if (${picture}; as picture) {
    <core-media-image ratio="auto" [picture]="picture" [sizes]="{ phone: '${phone}', desktop: '${desktop}' }"${more} />
  }`;

/** A round button with nothing but an icon. Goes with `ROUND`. */
export const round = (icon, label, click, more = '') =>
  `<button type="button" class="round"${label ? ` aria="${label}"` : ''} (click)="${click}"${more}><ds-icon ${icon.startsWith('[') ? icon : `name="${icon}"`} /></button>`;

export const ROUND = `.round { flex: none; display: grid; place-items: center; inline-size: 40px; block-size: 40px; padding: 0; border: 1px solid color-mix(in srgb, currentcolor 35%, transparent); border-radius: 50%; background: transparent; color: inherit; cursor: pointer; transition: background var(--motion); }
.round:focus-visible { outline: 2px solid currentcolor; outline-offset: 2px; }
@media (hover: hover) { .round:hover { background: color-mix(in srgb, currentcolor 15%, transparent); } }
@media (pointer: coarse) { .round { inline-size: 44px; block-size: 44px; } }`;

/** The buttons of something that takes turns: back, on, and stop. */
export const turning = (turns = 'turns') =>
  `${round('chevron-left', 'Previous', `${turns}.previous()`)}
  ${round('chevron-right', 'Next', `${turns}.next()`)}
  @if (options().seconds) {
    ${round(`[name]="${turns}.isPlaying() ? 'pause' : 'play'"`, '', `${turns}.toggle()`, ` [attr.aria-label]="(${turns}.isPlaying() ? 'Pause' : 'Play') | text"`)}
  }`;

/** A line under a link while somebody points at the thing it is in, and a frame for the keyboard. */
export const linked = (inside = 'a') =>
  `${inside}:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 3px; }`;

/** What there is to know about a listing, as far as the market asks for it. */
export const facts = (
  listing,
  limit,
) => `  private readonly market = inject(MarketStore);
  protected readonly facts = computed(() => {
    const listing = ${listing};
    const type = listing && this.market.configuration().catalog[listing.type];
    return type ? cardAttributes(type, listing.attributes, ${limit}) : [];
  });`;

/** Listings on a map, with the ground below them. */
export const onMap = (listings) => `  private readonly maps = inject(Maps);
  private readonly texts = inject(Texts);

  protected readonly places = computed(() =>
    ${listings}.map((listing) => ({
      id: listing.id,
      label: listingTitle(listing),
      text: this.texts.money(listing.price),
      coordinates: listing.location.coordinates,
    })),
  );
  protected readonly area = signal<Bounds | undefined>(undefined);
  private readonly shapes = this.maps.shapes(this.area);
  protected readonly ground = computed(() => (this.shapes.hasValue() ? this.shapes.value() : []));`;

/** The two buttons of a rail. */
export const railButtons = (rail = 'rail') =>
  `<div class="buttons">
    ${round('chevron-left', 'Previous', `${rail}.previous()`, ` [attr.aria-disabled]="${rail}.isAtStart()"`)}
    ${round('chevron-right', 'Next', `${rail}.next()`, ` [attr.aria-disabled]="${rail}.isAtEnd()"`)}
  </div>`;

/** The attributes of a rail. `label` is a text, and `more` such as ` centred`. */
export const railOf = (domain, label, more = '') =>
  `class="rail" blocks${pascal(domain)}Rail #rail="rail" interactionMoving${more} [label]="${label} | text" (moved)="$event === 'next' ? rail.next() : rail.previous()"`;

export const RAIL = `.rail { display: flex; gap: s(4); margin: 0; padding: s(1); overflow-x: auto; overscroll-behavior-x: contain; list-style: none; scroll-snap-type: x mandatory; scrollbar-width: none; }
.rail > * { flex: none; scroll-snap-align: start; }
.rail:focus-visible { border-radius: var(--radius); outline: 2px solid var(--color-focus); outline-offset: 2px; }
@moving { .rail { scroll-behavior: smooth; } }
.buttons { display: flex; gap: s(2); }
.buttons [aria-disabled='true'] { opacity: 0.4; cursor: default; }
${ROUND}`;

/** Slides in the design system's swiper, moved the way the market chose. */
export const swiper = ({
  label,
  items,
  wide = items,
  gap,
  more = '',
  inside,
}) => `<ds-swiper
  interactionMoving
  #moving="interactionMoving"
  #swiper
  itemsPerView="${items}"
  [itemsPerViewWide]="${wide}"${gap ? `\n  gap="${gap}"` : ''}${more}
  [label]="${label} | text"
  [previousLabel]="'Previous' | text"
  [nextLabel]="'Next' | text"
  [pauseLabel]="'Pause' | text"
  [playLabel]="'Play' | text"
  [autoplay]="moving.controls().autoplay"
  (moved)="$event === 'next' ? swiper.next() : swiper.previous()"
>
  ${inside}
</ds-swiper>`;

/** Hidden, but still there for people who hear the page. */
export const UNSEEN =
  'position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden; clip-path: inset(50%);';
