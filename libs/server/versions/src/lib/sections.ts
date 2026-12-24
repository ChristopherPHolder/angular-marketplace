import {
  MarketConfiguration,
  Options,
} from '@marketplace/core/configuration/util';
import { Body } from '@marketplace/server/http';

/** A part of a configuration that is saved as a whole. The address of a market never changes. */
export type SectionName = Exclude<keyof MarketConfiguration, 'market'>;

export type Changes = Partial<Omit<MarketConfiguration, 'market'>>;

/** Who looks after each section: `studio/<domain>`. */
const OWNERS: Readonly<Record<SectionName, string>> = {
  name: 'markets',
  language: 'markets',
  currency: 'markets',
  theme: 'themes',
  texts: 'texts',
  translations: 'texts',
  modules: 'modules',
  rules: 'modules',
  catalog: 'catalog',
  things: 'catalog',
  navigation: 'navigation',
  frame: 'layouts',
  frameOptions: 'layouts',
  pages: 'layouts',
  interactions: 'interactions',
  notifications: 'notification-rules',
  experiments: 'experiments',
  consent: 'markets',
  selling: 'selling-rules',
  search: 'search-tuning',
  legal: 'legal',
  addresses: 'web-addresses',
  audiences: 'audience-rules',
  tests: 'experiments',
  loyalty: 'markets',
  identity: 'markets',
};

export const SECTIONS = Object.keys(OWNERS) as readonly SectionName[];

export const permissionToChange = (section: SectionName) =>
  `studio.${OWNERS[section]}.manage`;

const text = (maxLength: number, more: object = {}) => ({
  type: 'string',
  maxLength,
  ...more,
});
const list = (items: object, maxItems: number) => ({
  type: 'array',
  maxItems,
  items,
});
const byName = (value: object, maxProperties: number) => ({
  type: 'object',
  maxProperties,
  additionalProperties: value,
});
const only = (properties: Body, required: readonly string[]) => ({
  type: 'object',
  properties,
  required,
  additionalProperties: false,
});

/** `listing/details/gallery` */
const path = text(200, { pattern: '^[a-z0-9]+[a-z0-9/-]*$' });
/** Layouts and widgets read their own options, and replace what makes no sense. */
const options = byName(
  { type: ['string', 'number', 'boolean', 'null', 'object', 'array'] },
  40,
);

/** Within the market. Empty for its first page, and never another website. */
const place = text(300, {
  pattern: '^(?!https?:)([a-z0-9][A-Za-z0-9/_:?=&.%|+,-]*)?$',
});
const menuItem = (depth: number): object =>
  only(
    {
      label: text(60, { minLength: 1 }),
      path: place,
      icon: text(40),
      module: path,
      permission: text(100),
      ...(depth > 1 && { children: list(menuItem(depth - 1), 30) }),
    },
    ['label', 'path'],
  );

/** Who sees something, and when. */
const when = only(
  {
    signedIn: { type: 'boolean' },
    company: { type: 'boolean' },
    permission: text(100),
    audiences: list(text(80), 20),
    listingTypes: list(path, 60),
    experiment: only(
      { name: text(60), group: { type: 'string', enum: ['a', 'b'] } },
      ['name', 'group'],
    ),
    from: text(40, { format: 'date-time' }),
    until: text(40, { format: 'date-time' }),
  },
  [],
);
/** @param depth how many may stand in for each other, or be inside of each other */
const widget = (depth: number): object =>
  only(
    {
      widget: path,
      design: text(60),
      options,
      label: text(80),
      only: { type: 'string', enum: ['phone', 'desktop'] },
      when,
      ...(depth > 1 && { fallback: widget(depth - 1) }),
    },
    ['widget'],
  );
/** A file of the market itself, so nothing on a page comes from somebody else. */
const ownFile = (endings: string) =>
  text(300, { pattern: `^/[A-Za-z0-9][A-Za-z0-9/_.-]*\\.(${endings})$` });
const ownPicture = ownFile('svg|png|jpg|jpeg|webp|avif');
const look = only(
  {
    ground: { type: 'string', enum: ['soft', 'tinted', 'strong', 'picture'] },
    picture: ownPicture,
    badge: text(80),
    title: text(120),
    mark: text(80),
    text: text(400),
    space: { type: 'string', enum: ['none', 'little', 'much'] },
    heading: {
      type: 'string',
      enum: ['above', 'beside', 'centred', 'beside-tabs', 'beside-arrows'],
    },
    link: only(
      {
        label: text(60, { minLength: 1 }),
        path: place,
        as: { type: 'string', enum: ['link', 'button'] },
        at: { type: 'string', enum: ['title', 'end'] },
      },
      ['label', 'path'],
    ),
  },
  [],
);
const section = (depth: number): object =>
  only(
    {
      arrange: path,
      options,
      widgets: list(widget(4), 30),
      label: text(80),
      look,
      when,
      onPhone: { type: 'string', enum: ['first', 'last'] },
      ...(depth > 1 && { sections: list(section(depth - 1), 20) }),
    },
    ['arrange', 'widgets'],
  );
const slots = byName(list(section(4), 20), 10);
const page = only(
  {
    // Empty for a page that only holds what its code brings.
    template: text(80, { pattern: '^[a-z0-9/-]*$' }),
    options,
    slots,
    replaces: list(text(40), 10),
    interactions: byName(text(60), 40),
  },
  ['template', 'slots'],
);
const attribute = only(
  {
    name: path,
    label: text(80, { minLength: 1 }),
    type: path,
    unit: text(20),
    options: list(text(80), 100),
    group: text(60),
    filter: { type: 'string', enum: ['range', 'list', 'menu', 'yes-no'] },
    icon: text(30),
    onCard: { type: 'boolean' },
    onPicture: { type: 'boolean' },
    required: { type: 'boolean' },
    settings: options,
  },
  ['name', 'label', 'type'],
);

const money = { type: 'number', minimum: 0, maximum: 1_000_000_000 };
const share = { type: 'number', minimum: 0, maximum: 100 };
const whole = (maximum: number) => ({ type: 'integer', minimum: 0, maximum });
/** Names of kinds of listing. */
const listed = list(path, 60);
const countries = list(text(2, { pattern: '^[A-Z]{2}$' }), 250);
const day = text(10, { pattern: '^\\d{4}-\\d{2}-\\d{2}$' });

/** Lines, and groups of lines inside: only so deep that people still get them. */
const conditions = (depth: number): object =>
  only(
    {
      match: { type: 'string', enum: ['all', 'any'] },
      rules: list(
        {
          anyOf: [
            only(
              {
                field: text(60),
                comparison: text(40),
                value: { type: ['string', 'number'], maxLength: 200 },
              },
              ['field', 'comparison'],
            ),
            ...(depth > 1 ? [conditions(depth - 1)] : []),
          ],
        },
        20,
      ),
    },
    ['match', 'rules'],
  );

/** Kinds of something, each with what can be said about it. */
const kinds = (more: Body = {}) =>
  byName(
    only(
      {
        label: text(80, { minLength: 1 }),
        attributes: list(attribute, 80),
        ...more,
      },
      ['label', 'attributes'],
    ),
    60,
  );

/** What each section may hold. Names that don't exist are skipped by the app. */
const SCHEMAS: Readonly<Record<SectionName, object>> = {
  name: text(60, { minLength: 1 }),
  language: text(20, { pattern: '^[a-z]{2}(-[A-Z]{2})?$' }),
  currency: text(3, { pattern: '^[A-Z]{3}$' }),
  theme: byName(text(200), 60),
  texts: byName(text(2000), 3000),
  translations: byName(byName(text(2000), 3000), 20),
  modules: list(path, 500),
  // By module. Each domain replaces what makes no sense.
  rules: byName(options, 500),
  catalog: kinds({ slots }),
  things: kinds({ goesWith: list(path, 60) }),
  navigation: list(menuItem(2), 30),
  frame: path,
  frameOptions: options,
  pages: byName(page, 400),
  interactions: byName(text(60), 40),
  notifications: list(
    only(
      {
        topic: text(80),
        show: { type: 'string', enum: ['toast', 'banner', 'inbox', 'nothing'] },
      },
      ['topic', 'show'],
    ),
    100,
  ),
  experiments: byName(text(60), 40),
  consent: only(
    {
      purposes: list(
        { type: 'string', enum: ['measuring', 'suggestions', 'marketing'] },
        3,
      ),
      before: { type: 'string', enum: ['nothing', 'everything'] },
      version: { type: 'integer', minimum: 1 },
    },
    [],
  ),
  selling: only(
    {
      ways: byName(
        only({ kinds: listed, days: whole(365), least: share }, []),
        10,
      ),
      fees: list(
        only(
          {
            name: text(80, { minLength: 1 }),
            kinds: listed,
            ways: listed,
            from: money,
            percent: share,
            fixed: money,
            least: money,
            most: money,
          },
          ['name', 'percent'],
        ),
        40,
      ),
      currencies: list({ type: 'string', pattern: '^[A-Z]{3}$' }, 40),
      limits: only(
        {
          lowestPrice: money,
          highestPrice: money,
          fewestPictures: whole(20),
          mostListings: whole(1_000_000),
          daysToSend: whole(365),
          daysToReturn: whole(365),
        },
        [],
      ),
      asks: only(
        {
          quantity: { type: 'boolean' },
          versions: { type: 'boolean' },
          shipping: { type: 'boolean' },
        },
        [],
      ),
      shops: only(
        { review: { type: 'boolean' }, withAccount: { type: 'boolean' } },
        [],
      ),
      deadlines: byName(
        only(
          {
            days: whole(365),
            then: { type: 'string', enum: ['remind', 'cancel', 'go-on'] },
          },
          ['days', 'then'],
        ),
        20,
      ),
      checkout: only(
        {
          guests: { type: 'boolean' },
          payments: list(text(60), 20),
          steps: list(
            only(
              {
                name: text(60, { minLength: 1 }),
                asks: list(
                  only({ name: text(60), required: { type: 'boolean' } }, [
                    'name',
                  ]),
                  30,
                ),
              },
              ['name', 'asks'],
            ),
            8,
          ),
        },
        [],
      ),
    },
    [],
  ),
  search: only(
    {
      ranking: byName({ type: 'number', minimum: 0, maximum: 5 }, 20),
      findsSold: { type: 'boolean' },
      synonyms: list(
        only({ words: list(text(60), 30), from: list(text(60), 30) }, [
          'words',
        ]),
        500,
      ),
      pinned: list(
        only(
          {
            words: text(120, { minLength: 1 }),
            first: list(text(120), 20),
            hidden: list(text(120), 50),
          },
          ['words', 'first'],
        ),
        200,
      ),
    },
    [],
  ),
  legal: only(
    {
      documents: list(
        only(
          {
            name: path,
            title: text(120, { minLength: 1 }),
            texts: byName(text(60_000), 20),
            countries,
            from: day,
            needsConsent: { type: 'boolean' },
          },
          ['name', 'title', 'texts', 'from'],
        ),
        60,
      ),
      notices: list(
        only(
          {
            name: path,
            text: text(600, { minLength: 1 }),
            at: {
              type: 'string',
              enum: ['listing', 'checkout', 'selling', 'footer'],
            },
            countries,
            kinds: listed,
          },
          ['name', 'text', 'at'],
        ),
        60,
      ),
    },
    [],
  ),
  addresses: only(
    {
      domains: list(
        only(
          {
            host: text(253, {
              pattern: '^([a-z0-9]([a-z0-9-]*[a-z0-9])?\\.)+[a-z]{2,}$',
            }),
            language: text(20, { pattern: '^[a-z]{2}(-[A-Z]{2})?$' }),
          },
          ['host'],
        ),
        20,
      ),
      // Never to another website: a market would send its visitors anywhere.
      redirects: list(only({ from: place, to: place }, ['from', 'to']), 1000),
    },
    [],
  ),
  audiences: list(
    only(
      { name: path, label: text(80, { minLength: 1 }), when: conditions(3) },
      ['name', 'label', 'when'],
    ),
    60,
  ),
  tests: list(
    only(
      {
        name: path,
        label: text(80, { minLength: 1 }),
        question: text(400),
        goal: text(80),
        state: { type: 'string', enum: ['draft', 'running', 'over'] },
        share: { type: 'integer', minimum: 1, maximum: 100 },
        versions: list(
          only(
            {
              name: path,
              label: text(80, { minLength: 1 }),
              changes: only(
                {
                  theme: byName(text(200), 60),
                  texts: byName(text(2000), 100),
                  pages: byName(page, 20),
                  interactions: byName(text(60), 40),
                  frame: path,
                  frameOptions: options,
                },
                [],
              ),
            },
            ['name', 'label', 'changes'],
          ),
          6,
        ),
        from: day,
        until: day,
      },
      ['name', 'label', 'goal', 'state', 'share', 'versions'],
    ),
    40,
  ),
  loyalty: only(
    {
      pointsPerUnit: { type: 'number', exclusiveMinimum: 0, maximum: 1000 },
      validMonths: { type: 'integer', minimum: 1, maximum: 120 },
      levels: list(
        only(
          {
            name: text(40, { minLength: 1 }),
            from: { type: 'integer', minimum: 0 },
            perks: list(text(120), 12),
            factor: { type: 'number', minimum: 1, maximum: 10 },
          },
          ['name', 'from', 'perks'],
        ),
        6,
      ),
      rewards: list(
        only(
          {
            id: path,
            name: text(80, { minLength: 1 }),
            text: text(300),
            points: { type: 'integer', minimum: 1 },
            kind: {
              type: 'string',
              enum: ['free-delivery', 'amount', 'percentage', 'gift'],
            },
            value: { type: 'number', exclusiveMinimum: 0 },
          },
          ['id', 'name', 'points', 'kind'],
        ),
        40,
      ),
    },
    [],
  ),
  identity: only(
    {
      logo: ownPicture,
      phone: text(40, { pattern: '^[0-9+() .-]*$' }),
      email: text(200, { pattern: '^[^\\s@<>]+@[^\\s@<>]+$' }),
      place: text(120),
      profiles: list(
        only(
          {
            label: text(40, { minLength: 1 }),
            address: text(300, { pattern: '^https://[^\\s"<>]+$' }),
            icon: text(40),
          },
          ['label', 'address'],
        ),
        12,
      ),
      header: only(
        {
          search: { type: 'boolean' },
          profiles: { type: 'boolean' },
          signUp: { type: 'boolean' },
          action: only({ label: text(40, { minLength: 1 }), path: place }, [
            'label',
            'path',
          ]),
        },
        [],
      ),
      footer: only(
        {
          text: text(600),
          columns: list(
            only(
              {
                title: text(60, { minLength: 1 }),
                links: list(
                  only({ label: text(60, { minLength: 1 }), path: place }, [
                    'label',
                    'path',
                  ]),
                  20,
                ),
              },
              ['title', 'links'],
            ),
            6,
          ),
          widgets: list(widget(1), 4),
        },
        [],
      ),
      entrance: only({ picture: ownPicture, tabs: { type: 'boolean' } }, []),
      languages: list(text(20, { pattern: '^[a-z]{2}(-[A-Z]{2})?$' }), 40),
      fonts: list(
        only(
          {
            family: text(60, { pattern: '^[\\w -]+$' }),
            file: ownFile('woff2'),
            weights: text(9, { pattern: '^[1-9]\\d{2,3}( [1-9]\\d{2,3})?$' }),
          },
          ['family', 'file'],
        ),
        12,
      ),
    },
    [],
  ),
};

/** What a section may hold, for whoever fills in only some of them. */
export const schemaOf = (section: SectionName) => SCHEMAS[section];

/** `null` gives a section back to what is published. */
export const changesSchema = {
  type: 'object',
  minProperties: 1,
  additionalProperties: false,
  properties: Object.fromEntries(
    SECTIONS.map((name) => [
      name,
      { anyOf: [SCHEMAS[name], { type: 'null' }] },
    ]),
  ),
} as const;

export function isSame(section: string, one: unknown, other: unknown): boolean {
  const [first, second] = [one, other].map((value) =>
    // Which modules are on, not in which order somebody switched them on.
    JSON.stringify(
      section === 'modules' ? [...(value as string[])].sort() : sorted(value),
    ),
  );
  return first === second;
}

/** The order of names means nothing, the order of a list does. */
function sorted(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sorted);
  if (typeof value !== 'object' || value === null) return value;
  const entries = Object.entries(value as Options);
  return Object.fromEntries(
    entries
      .sort(([one], [other]) => (one < other ? -1 : 1))
      .map(([name, inside]) => [name, sorted(inside)]),
  );
}
