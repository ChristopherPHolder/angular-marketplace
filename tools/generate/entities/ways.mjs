/**
 * More ways of looking at one kind of thing, each only where its fields make it sensible:
 * many of them as a board, a month, a timeline, a plot, a comparison and so on, and one of
 * them as a panel, a sheet to print, a short form or its history. Two switchers,
 * `<entity-x-ways>` and `<entity-x-inspector>`, are what pages use.
 *
 * Which there are follows from the description alone, so the plan can count them.
 */
import {
  constant,
  nestedChoices,
  optionsName,
  quote,
  withNames,
} from './kinds.mjs';
import { pascal } from '../names.mjs';

const COMPARABLE = [
  'number',
  'money',
  'date',
  'choice',
  'flag',
  'rating',
  'percentage',
];
const NUMERIC = ['number', 'money', 'rating', 'percentage'];
const EDITABLE = [
  'text',
  'long-text',
  'number',
  'percentage',
  'money',
  'date',
  'choice',
  'flag',
];

/** What a description offers to build views from. */
function partsOf(entity) {
  const fields = entity.fields;
  const statuses = entity.statuses?.length ? entity.statuses : undefined;
  const dates = fields.filter(({ kind }) => kind === 'date');
  // What somebody plans says more than when it was written down.
  const date =
    dates.find(
      ({ name, system }) => !system && /start|date|due|on$|at$/i.test(name),
    ) ??
    dates.find(({ system }) => !system) ??
    dates[0];
  const numbers = fields.filter(
    ({ kind, name }) => NUMERIC.includes(kind) && name !== 'position',
  );
  const amount =
    numbers.find(({ kind }) => kind === 'money') ??
    numbers.find(({ kind }) => kind === 'number') ??
    numbers[0];
  const choices = fields.filter(({ kind }) => kind === 'choice');
  const comparable = fields.filter(({ kind }) => COMPARABLE.includes(kind));
  const coordinates = fields.find(({ kind }) => kind === 'coordinates');
  const place = fields.find(
    ({ kind, name }) =>
      kind === 'text' && /city|place|country|location|region/i.test(name),
  );
  const picture = fields.find(({ kind }) =>
    ['picture', 'pictures'].includes(kind),
  );
  const editable = fields.filter(
    ({ kind, system, name }) =>
      EDITABLE.includes(kind) && !system && name !== 'position',
  );
  return {
    statuses,
    dates,
    date,
    numbers,
    amount,
    choices,
    comparable,
    coordinates,
    place,
    picture,
    editable,
  };
}

/** The views of many, in the order they are offered. */
const MANY = {
  board: ({ statuses }) => statuses,
  month: ({ date }) => date,
  timeline: ({ date }) => date,
  plot: ({ coordinates }) => coordinates,
  places: ({ place, coordinates }) => place && !coordinates,
  comparison: ({ comparable }) => comparable.length >= 3,
  breakdown: ({ choices, statuses }) => statuses || choices.length,
  figures: ({ numbers }) => numbers.length >= 2,
  wall: ({ picture }) => picture,
  'list-sheet': ({ comparable }) => comparable.length >= 2,
  bulk: () => true,
};
/** The views of one. */
const ONE = {
  'detail-panel': ({ comparable }) => comparable.length >= 2,
  'print-sheet': () => true,
  'quick-edit': ({ editable }) => editable.length >= 2,
  activity: ({ dates }) => dates.length,
  flow: ({ statuses }) => statuses && statuses.some(({ next }) => next?.length),
};

/** @returns the names of the views this entity gets, the switchers included. */
export function waysOf(entity) {
  const parts = partsOf(entity);
  const chosen = (all) =>
    Object.entries(all)
      .filter(([, fits]) => fits(parts))
      .map(([name]) => name);
  return {
    many: chosen(MANY),
    one: chosen(ONE),
    all: [...chosen(MANY), ...chosen(ONE), 'ways', 'inspector'],
  };
}

const LABELS = {
  board: 'Board',
  month: 'Month',
  timeline: 'Timeline',
  plot: 'Map',
  places: 'Places',
  comparison: 'Compare',
  breakdown: 'Breakdown',
  figures: 'Figures',
  wall: 'Pictures',
  'list-sheet': 'Print list',
  bulk: 'Many at once',
  'detail-panel': 'Details',
  'print-sheet': 'Print',
  'quick-edit': 'Quick edit',
  activity: 'Activity',
  flow: 'Progress',
};

const lowerFirst = (words) => words[0].toLowerCase() + words.slice(1);

/** @returns view → part, as `ui.mjs` writes them. */
export function wayParts(entity) {
  const parts = partsOf(entity);
  const { many, one } = waysOf(entity);
  const context = makeContext(entity, parts);
  const written = Object.fromEntries(
    [...many, ...one].map((view) => [view, WRITERS[view](context)]),
  );
  written.ways = switcher(context, many);
  written.inspector = inspector(context, one);
  return written;
}

function makeContext(entity, parts) {
  const { typeName: Type, propertyName: item, plural, name } = entity;
  const Item = pascal(item);
  const manyName = plural.replace(/-(\w)/g, (_, c) => c.toUpperCase());
  const title = `${item}Title`;
  return {
    entity,
    parts,
    Type,
    item,
    Item,
    name,
    manyName,
    words: lowerFirst(entity.labelMany),
    word: lowerFirst(entity.label),
    title,
    itemsInput: `readonly ${manyName} = input.required<readonly ${Type}[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();`,
    all: `this.${manyName}()`,
    /** A link to one, or only its name. `of` is the expression for the id. */
    named: (id, words) => `@if (link(); as path) {
  <a [coreMarketLink]="path + '/' + ${id}">${words}</a>
} @else {
  <span>${words}</span>
}`,
    statusList: `${constant(name)}_STATUSES`,
    optionFn: `${item}Option`,
  };
}

/** How one value reads in a template. `path` may be missing. */
function show(context, field, path) {
  switch (field.kind) {
    case 'money':
      return `{{ ${path} | money }}`;
    case 'number':
      return `{{ ${path} | number }}`;
    case 'rating':
      return `{{ ${path} | number: { maximumFractionDigits: 1 } }} ★`;
    case 'percentage':
      return `{{ ${path} | number }} %`;
    case 'date':
      return `{{ ${path} | date }}`;
    case 'flag':
      return `{{ (${path} ? 'Yes' : 'No') | text }}`;
    case 'choice':
      return `{{ words(${optionsName(context.entity, field)}, ${path}) | text }}`;
    default:
      return `{{ ${path} }}`;
  }
}

/** The word of a choice, as a method, and what it needs from the model. */
function choiceWords(context, fields) {
  const chosen = fields.filter(({ kind }) => kind === 'choice');
  if (!chosen.length) return { code: '', uses: [] };
  return {
    code: `protected words(options: readonly { value: string; label: string }[], value: string | undefined): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }`,
    uses: chosen.map((field) => optionsName(context.entity, field)),
    members: chosen
      .map((field) => {
        const name = optionsName(context.entity, field);
        return `protected readonly ${name} = ${name};`;
      })
      .join('\n'),
  };
}

const amountOf = ({ parts }, one = 'one') =>
  !parts.amount
    ? '0'
    : parts.amount.kind === 'money'
      ? `(${one}.${parts.amount.name}?.amount ?? 0)`
      : `(${one}.${parts.amount.name} ?? 0)`;

const currencyCode = ({ parts, manyName }) =>
  parts.amount?.kind === 'money'
    ? `protected readonly currency = computed(() => this.${manyName}().find((one) => one.${parts.amount.name})?.${parts.amount.name}?.currency ?? 'EUR');`
    : '';

const sumText = (context, expression, currency = 'currency()') =>
  context.parts.amount.kind === 'money'
    ? `{{ { amount: ${expression}, currency: ${currency} } | money }}`
    : `{{ ${expression} | number }}`;

const BASE = `:host { display: block; container-type: inline-size; color: var(--color-text); font-family: var(--font-body); }
a { color: var(--color-primary); }
h3 { margin: 0; font: 600 1rem / 1.3 var(--font-heading); }
.muted { color: var(--color-text-muted); font-size: 0.875rem; }
ul, ol { margin: 0; padding: 0; list-style: none; }
button, select, input, textarea { font: inherit; color: inherit; }
button { cursor: pointer; border: 1px solid var(--color-border); border-radius: var(--radius-button, var(--radius)); background: var(--color-surface); padding: calc(var(--space) * 1.5) calc(var(--space) * 3); }
button:focus-visible, a:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
button[aria-pressed='true'] { border-color: var(--color-primary); color: var(--color-primary); }
button:disabled { cursor: default; opacity: 0.5; }
input, select, textarea { border: 1px solid var(--color-border); border-radius: var(--radius); background: var(--color-background); padding: calc(var(--space) * 1.5) calc(var(--space) * 2); }`;
const TABLE = `.scroll { overflow-x: auto; }
table { inline-size: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
th, td { border-block-end: 1px solid var(--color-border); padding: calc(var(--space) * 2); text-align: start; vertical-align: top; }
thead th { color: var(--color-text-muted); font-size: 0.8125rem; }`;
const CARDS = `li.card { display: grid; gap: var(--space); border: 1px solid var(--color-border); border-radius: var(--radius-card, var(--radius)); background: var(--color-surface); padding: calc(var(--space) * 3); overflow-wrap: anywhere; }`;
const PRINT = `@media print { button { display: none; } }`;

/** The fields worth a column or a line, the telling ones first. */
const telling = ({ parts, entity }, limit) => {
  const first = [...parts.choices.slice(0, 2), parts.amount, parts.date].filter(
    Boolean,
  );
  return [...new Set([...first, ...parts.comparable, ...entity.fields])]
    .filter(({ kind }) => [...COMPARABLE, 'text'].includes(kind))
    .slice(0, limit);
};

const optionalValue = (field, context, path, wrap) =>
  field.optional
    ? `@if (${path} !== undefined) {\n${wrap(show(context, field, path))}\n}`
    : wrap(show(context, field, path));

const WRITERS = {
  board(context) {
    const { parts, manyName, Type, item, title, words, statusList } = context;
    const facts = telling(context, 3).filter((one) => one !== parts.amount);
    const chosen = choiceWords(context, facts);
    const sum = parts.amount;
    return {
      about: `${context.entity.labelMany} in one column for each status, with what each column adds up to.`,
      inputs: context.itemsInput,
      template: `<ol class="columns">
  @for (column of columns(); track column.status.value) {
    <li class="column">
      <h3>{{ column.status.label | text }} <span class="muted">{{ column.all.length | number }}</span></h3>
      ${sum ? `<p class="muted">${sumText(context, 'column.sum')}</p>` : ''}
      <ul>
        @for (one of column.all; track one.id) {
          <li class="card">
            <strong>${context.named('one.id', `{{ one | ${title} }}`)}</strong>
            ${sum ? optionalValue(sum, context, `one.${sum.name}`, (v) => `<span class="amount">${v}</span>`) : ''}
            ${facts.map((field) => optionalValue(field, context, `one.${field.name}`, (v) => `<span class="muted">{{ ${quote(field.label)} | text }}: ${v}</span>`)).join('\n            ')}
          </li>
        } @empty {
          <li class="muted">{{ ${quote(`No ${words} here`)} | text }}</li>
        }
      </ul>
    </li>
  }
</ol>`,
      code: `protected readonly columns = computed(() =>
    ${statusList}.map((status) => {
      const all = this.${manyName}().filter((one) => one.status === status.value);
      return { status, all${sum ? `, sum: all.reduce((total, one) => total + ${amountOf(context)}, 0)` : ''} };
    }),
  );
  ${sum ? currencyCode(context) : ''}
  ${chosen.code}
  ${chosen.members ?? ''}`,
      uses: [statusList, Type, title, ...chosen.uses],
      styles: `${BASE}
.columns { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(14rem, 1fr); gap: calc(var(--space) * 3); overflow-x: auto; }
.column { display: grid; align-content: start; gap: calc(var(--space) * 2); }
.column ul { display: grid; gap: calc(var(--space) * 2); }
.column p { margin: 0; }
.amount { font-weight: 600; }
${CARDS}`,
    };
  },

  month(context) {
    const { parts, manyName, title, words, entity } = context;
    const field = parts.date;
    return {
      about: `${entity.labelMany} on a calendar, one month at a time, by ${field.label.toLowerCase()}.`,
      inputs: context.itemsInput,
      template: `<header>
  <button type="button" (click)="turn(-1)" [attr.aria-label]="'Month before' | text">‹</button>
  <h3 aria-live="polite">{{ first() | date: 'long' }}</h3>
  <button type="button" (click)="turn(1)" [attr.aria-label]="'Month after' | text">›</button>
  <span class="muted">{{ inMonth() | number }} {{ ${quote(words)} | text }} · {{ ${quote(field.label)} | text }}</span>
</header>
<ol class="days">
  @for (day of days(); track day.key) {
    <li [class.outside]="!day.isInMonth" [class.busy]="day.all.length">
      <time [attr.datetime]="day.key">{{ day.number }}</time>
      <ul>
        @for (one of day.all; track one.id) {
          <li>${context.named('one.id', `{{ one | ${title} }}`)}</li>
        }
      </ul>
    </li>
  }
</ol>`,
      code: `/** How many months from the first one that has something. */
  private readonly offset = signal(0);
  private readonly start = computed(() => {
    const dates = this.${manyName}().flatMap((one) => (one.${field.name} ? [one.${field.name}] : []));
    return dates.sort().at(-1) ?? '2026-01-01';
  });
  protected readonly first = computed(() => {
    const [year, month] = this.start().split('-').map(Number);
    return new Date(Date.UTC(year, month - 1 + this.offset(), 1)).toISOString();
  });
  protected readonly days = computed(() => {
    const first = new Date(this.first());
    const month = first.getUTCMonth();
    const from = Date.UTC(first.getUTCFullYear(), month, 1 - ((first.getUTCDay() + 6) % 7));
    return Array.from({ length: 42 }, (_, index) => {
      const day = new Date(from + index * 86_400_000);
      const key = day.toISOString().slice(0, 10);
      return {
        key,
        number: day.getUTCDate(),
        isInMonth: day.getUTCMonth() === month,
        all: this.${manyName}().filter((one) => one.${field.name}?.startsWith(key)),
      };
    });
  });
  protected readonly inMonth = computed(() =>
    this.days().reduce((count, day) => count + (day.isInMonth ? day.all.length : 0), 0),
  );

  protected turn(months: number): void {
    this.offset.update((offset) => offset + months);
  }`,
      core: ['signal'],
      uses: [title],
      styles: `${BASE}
header { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 3); margin-block-end: calc(var(--space) * 3); }
header h3 { min-inline-size: 10rem; text-align: center; }
.days { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); }
.days > li { min-block-size: 5rem; border: 1px solid var(--color-border); padding: var(--space); font-size: 0.8125rem; overflow-wrap: anywhere; }
.outside { color: var(--color-text-muted); opacity: 0.6; }
.busy { background: color-mix(in srgb, var(--color-primary) 8%, transparent); }
@container (width < 40rem) {
  .days > li { min-block-size: 3rem; font-size: 0.6875rem; }
}`,
    };
  },

  timeline(context) {
    const { parts, manyName, title, entity, words } = context;
    const field = parts.date;
    const beside = telling(context, 4).filter(
      (one) => one !== field && one.kind !== 'text',
    );
    const chosen = choiceWords(context, beside);
    return {
      about: `${entity.labelMany} in the order of ${field.label.toLowerCase()}, month by month.`,
      inputs: context.itemsInput,
      template: `<button type="button" [attr.aria-pressed]="oldestFirst()" (click)="oldestFirst.set(!oldestFirst())">{{ 'Oldest first' | text }}</button>
@for (month of months(); track month.key) {
  <section>
    <h3>{{ month.key | date: 'long' }} <span class="muted">{{ month.all.length | number }}</span></h3>
    <ol>
      @for (one of month.all; track one.id) {
        <li>
          <time [attr.datetime]="one.${field.name}">{{ one.${field.name} | date }}</time>
          <div>
            <strong>${context.named('one.id', `{{ one | ${title} }}`)}</strong>
            ${beside
              .slice(0, 3)
              .map((other) =>
                optionalValue(
                  other,
                  context,
                  `one.${other.name}`,
                  (v) =>
                    `<span class="muted">{{ ${quote(other.label)} | text }}: ${v}</span>`,
                ),
              )
              .join('\n            ')}
          </div>
        </li>
      }
    </ol>
  </section>
} @empty {
  <p class="muted">{{ ${quote(`No ${words} with a date`)} | text }}</p>
}`,
      code: `protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.${manyName}()
      .filter((one) => one.${field.name})
      .sort((a, b) => (a.${field.name} ?? '').localeCompare(b.${field.name} ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, ${context.Type}[]>();
    for (const one of dated) {
      const month = (one.${field.name} ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: \`\${key}-01\`, all }));
  });
  ${chosen.code}
  ${chosen.members ?? ''}`,
      core: ['signal'],
      uses: [title, context.Type, ...chosen.uses],
      styles: `${BASE}
section { margin-block-start: calc(var(--space) * 5); }
ol { display: grid; gap: calc(var(--space) * 3); margin-block-start: calc(var(--space) * 2); border-inline-start: 2px solid var(--color-border); padding-inline-start: calc(var(--space) * 4); }
ol li { display: grid; grid-template-columns: 4.5rem 1fr; gap: calc(var(--space) * 3); }
ol div { display: flex; flex-wrap: wrap; column-gap: calc(var(--space) * 3); }
time { color: var(--color-text-muted); }`,
    };
  },

  plot(context) {
    const { parts, manyName, title, entity, words } = context;
    const at = parts.coordinates.name;
    return {
      about: `Where the ${words} are, drawn in relation to each other, with a list beside it.`,
      inputs: context.itemsInput,
      template: `<div class="layout">
  <svg viewBox="0 0 100 70" role="img" [attr.aria-label]="${quote(`Where the ${words} are`)} | text">
    <rect x="0" y="0" width="100" height="70" />
    @for (point of points(); track point.one.id) {
      <circle [attr.cx]="point.x" [attr.cy]="point.y" [attr.r]="chosen() === point.one.id ? 2.5 : 1.4" [class.chosen]="chosen() === point.one.id" (click)="chosen.set(point.one.id)">
        <title>{{ point.one | ${title} }}</title>
      </circle>
    }
  </svg>
  <ol>
    @for (point of points(); track point.one.id) {
      <li>
        <button type="button" [attr.aria-pressed]="chosen() === point.one.id" (click)="chosen.set(point.one.id)">{{ point.one | ${title} }}</button>
        <span class="muted">{{ point.latitude | number: { maximumFractionDigits: 2 } }}, {{ point.longitude | number: { maximumFractionDigits: 2 } }}</span>
        @if (link(); as path) {
          <a [coreMarketLink]="path + '/' + point.one.id">{{ 'Open' | text }}</a>
        }
      </li>
    } @empty {
      <li class="muted">{{ ${quote(`None of the ${words} has a place`)} | text }}</li>
    }
  </ol>
</div>`,
      code: `protected readonly chosen = signal<string | undefined>(undefined);
  protected readonly points = computed(() => {
    const placed = this.${manyName}().flatMap((one) => (one.${at} ? [{ one, ...one.${at} }] : []));
    const latitudes = placed.map(({ latitude }) => latitude);
    const longitudes = placed.map(({ longitude }) => longitude);
    const south = Math.min(...latitudes);
    const west = Math.min(...longitudes);
    const high = Math.max(...latitudes) - south || 1;
    const wide = Math.max(...longitudes) - west || 1;
    return placed.map((point) => ({
      ...point,
      x: 5 + ((point.longitude - west) / wide) * 90,
      y: 65 - ((point.latitude - south) / high) * 60,
    }));
  });`,
      core: ['signal'],
      uses: [title],
      styles: `${BASE}
.layout { display: grid; gap: calc(var(--space) * 4); }
@container (width > 48rem) {
  .layout { grid-template-columns: 3fr 2fr; }
}
svg { inline-size: 100%; }
rect { fill: var(--color-surface); stroke: var(--color-border); stroke-width: 0.5; }
circle { cursor: pointer; fill: var(--color-primary); }
circle.chosen { fill: var(--color-danger); }
ol { display: grid; gap: var(--space); max-block-size: 24rem; overflow: auto; }
ol li { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); }`,
    };
  },

  places(context) {
    const { parts, manyName, title, entity, words } = context;
    const field = parts.place.name;
    return {
      about: `${entity.labelMany} gathered by ${parts.place.label.toLowerCase()}.`,
      inputs: context.itemsInput,
      template: `<label>{{ ${quote(parts.place.label)} | text }} <input type="search" [value]="search()" (input)="search.set($any($event.target).value)" /></label>
<ul class="places">
  @for (place of places(); track place.name) {
    <li class="card">
      <h3>{{ place.name || ('Somewhere else' | text) }}</h3>
      <meter min="0" [max]="${manyName}().length" [value]="place.all.length" [attr.aria-label]="place.name"></meter>
      <span class="muted">{{ place.all.length | number }} {{ ${quote(words)} | text }}</span>
      <ul>
        @for (one of place.all.slice(0, 5); track one.id) {
          <li>${context.named('one.id', `{{ one | ${title} }}`)}</li>
        }
      </ul>
    </li>
  } @empty {
    <li class="muted">{{ 'No place fits' | text }}</li>
  }
</ul>`,
      code: `protected readonly search = signal('');
  protected readonly places = computed(() => {
    const wanted = this.search().trim().toLowerCase();
    const groups = new Map<string, ${context.Type}[]>();
    for (const one of this.${manyName}()) {
      const name = one.${field} ?? '';
      groups.set(name, [...(groups.get(name) ?? []), one]);
    }
    return [...groups]
      .map(([name, all]) => ({ name, all }))
      .filter(({ name }) => name.toLowerCase().includes(wanted))
      .sort((a, b) => b.all.length - a.all.length);
  });`,
      core: ['signal'],
      uses: [title, context.Type],
      styles: `${BASE}
.places { display: grid; grid-template-columns: repeat(auto-fill, minmax(13rem, 1fr)); gap: calc(var(--space) * 3); margin-block-start: calc(var(--space) * 3); }
meter { inline-size: 100%; }
${CARDS}`,
    };
  },

  comparison(context) {
    const { manyName, title, entity, words } = context;
    const fields = telling(context, 10);
    const chosen = choiceWords(context, fields);
    const best = fields.filter(({ kind }) => NUMERIC.includes(kind));
    return {
      about: `Up to four ${words} next to each other, with what differs and what is highest.`,
      inputs: context.itemsInput,
      template: `<fieldset>
  <legend>{{ ${quote(`Choose up to four ${words}`)} | text }}</legend>
  @for (one of ${manyName}(); track one.id) {
    <label><input type="checkbox" [checked]="picked().includes(one.id)" [disabled]="!picked().includes(one.id) && picked().length >= 4" (change)="pick(one.id)" /> {{ one | ${title} }}</label>
  }
</fieldset>
<label class="differs"><input type="checkbox" [checked]="onlyDifferent()" (change)="onlyDifferent.set(!onlyDifferent())" /> {{ 'Only what differs' | text }}</label>
@if (compared().length) {
  <div class="scroll">
    <table>
      <thead>
        <tr>
          <th scope="col">{{ ${quote(entity.label)} | text }}</th>
          @for (one of compared(); track one.id) {
            <th scope="col">${context.named('one.id', `{{ one | ${title} }}`)}</th>
          }
        </tr>
      </thead>
      <tbody>
        ${fields
          .map(
            (field) => `@if (!onlyDifferent() || differs('${field.name}')) {
          <tr>
            <th scope="row">{{ ${quote(field.label)} | text }}</th>
            @for (one of compared(); track one.id) {
              <td${NUMERIC.includes(field.kind) ? ` [class.best]="one.id === highest().${field.name}"` : ''}>${optionalValue(field, context, `one.${field.name}`, (v) => v)}</td>
            }
          </tr>
        }`,
          )
          .join('\n        ')}
      </tbody>
    </table>
  </div>
} @else {
  <p class="muted">{{ 'Choose some to see them side by side' | text }}</p>
}`,
      code: `private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(() => this.choice() ?? this.${manyName}().slice(0, 2).map(({ id }) => id));
  protected readonly compared = computed(() => this.${manyName}().filter(({ id }) => this.picked().includes(id)));
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    ${best
      .map((field) => {
        const value = (one) =>
          field.kind === 'money'
            ? `(${one}.${field.name}?.amount ?? 0)`
            : `(${one}.${field.name} ?? 0)`;
        return `${field.name}: [...this.compared()].sort((a, b) => ${value('b')} - ${value('a')})[0]?.id,`;
      })
      .join('\n    ')}
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(picked.includes(id) ? picked.filter((one) => one !== id) : [...picked, id]);
  }

  protected differs(field: keyof ${context.Type}): boolean {
    return new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1;
  }
  ${chosen.code}
  ${chosen.members ?? ''}`,
      core: ['signal'],
      uses: [title, context.Type, ...chosen.uses],
      styles: `${BASE}
${TABLE}
fieldset { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 3); max-block-size: 10rem; overflow: auto; border: 1px solid var(--color-border); border-radius: var(--radius); }
.differs { display: block; margin-block: calc(var(--space) * 3); }
.best { color: var(--color-success); font-weight: 600; }`,
    };
  },

  breakdown(context) {
    const { parts, manyName, entity, words, statusList } = context;
    const groups = [
      ...(parts.statuses
        ? [{ name: 'status', label: 'Status', options: statusList }]
        : []),
      ...parts.choices.map((field) => ({
        name: field.name,
        label: field.label,
        options: optionsName(entity, field),
      })),
    ].slice(0, 4);
    return {
      about: `How many ${words} there are of each kind${parts.amount ? ' and what they add up to' : ''}.`,
      inputs: context.itemsInput,
      template: `<div role="group" [attr.aria-label]="'Group by' | text">
  ${groups.map((group) => `<button type="button" [attr.aria-pressed]="by() === '${group.name}'" (click)="by.set('${group.name}')">{{ ${quote(group.label)} | text }}</button>`).join('\n  ')}
</div>
<div class="scroll">
  <table>
    <thead>
      <tr>
        <th scope="col">{{ 'Group' | text }}</th>
        <th scope="col">{{ 'Count' | text }}</th>
        <th scope="col">{{ 'Share' | text }}</th>
        ${parts.amount ? `<th scope="col">{{ ${quote(parts.amount.label)} | text }}</th>` : ''}
      </tr>
    </thead>
    <tbody>
      @for (row of rows(); track row.value) {
        <tr>
          <th scope="row">{{ row.label | text }}</th>
          <td>{{ row.count | number }}</td>
          <td><meter min="0" max="1" [value]="row.share" [attr.aria-label]="row.label | text"></meter> {{ row.share | number: { style: 'percent' } }}</td>
          ${parts.amount ? `<td>${sumText(context, 'row.sum')}</td>` : ''}
        </tr>
      }
    </tbody>
  </table>
</div>
<p class="muted">{{ ${manyName}().length | number }} {{ ${quote(words)} | text }}</p>`,
      code: `protected readonly by = signal<${groups.map(({ name }) => quote(name)).join(' | ')}>('${groups[0].name}');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] = ${groups
      .slice(0, -1)
      .map(({ name, options }) => `by === '${name}' ? ${options} : `)
      .join('')}${groups.at(-1).options};
    const all = this.${manyName}();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        ${parts.amount ? `sum: found.reduce((total, one) => total + ${amountOf(context)}, 0),` : ''}
      };
    });
  });
  ${parts.amount ? currencyCode(context) : ''}`,
      core: ['signal'],
      uses: groups.map(({ options }) => options),
      styles: `${BASE}
${TABLE}
[role='group'] { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2); margin-block-end: calc(var(--space) * 3); }
meter { inline-size: 8rem; }`,
    };
  },

  figures(context) {
    const { parts, manyName, words } = context;
    const fields = parts.numbers.slice(0, 6);
    const money = fields.some(({ kind }) => kind === 'money');
    const value = (field) =>
      field.kind === 'money'
        ? `one.${field.name}?.amount`
        : `one.${field.name}`;
    const written = (field, path) =>
      field.kind === 'money'
        ? `{{ { amount: ${path}, currency: figure.currency } | money }}`
        : `{{ ${path} | number: { maximumFractionDigits: 1 } }}${field.kind === 'percentage' ? ' %' : ''}`;
    return {
      about: `The numbers of all ${words} together: lowest, middle, highest and sum.`,
      inputs: context.itemsInput,
      template: `<div class="figures">
  ${fields
    .map(
      (field) => `@let ${field.name}Figure = ${field.name}();
  <section>
    <h3>{{ ${quote(field.label)} | text }}</h3>
    @if (${field.name}Figure; as figure) {
      <dl>
        <dt>{{ 'Lowest' | text }}</dt>
        <dd>${written(field, 'figure.lowest')}</dd>
        <dt>{{ 'Middle' | text }}</dt>
        <dd>${written(field, 'figure.middle')}</dd>
        <dt>{{ 'Highest' | text }}</dt>
        <dd>${written(field, 'figure.highest')}</dd>
        ${
          ['money', 'number'].includes(field.kind)
            ? `<dt>{{ 'Together' | text }}</dt>
        <dd>${written(field, 'figure.sum')}</dd>`
            : ''
        }
      </dl>
    } @else {
      <p class="muted">{{ 'Not filled in yet' | text }}</p>
    }
  </section>`,
    )
    .join('\n  ')}
</div>`,
      code: `${fields
        .map(
          (field) =>
            `protected readonly ${field.name} = computed(() => this.figure(this.${manyName}().map((one) => ${value(field)}), ${field.kind === 'money' ? `this.${manyName}().find((one) => one.${field.name})?.${field.name}?.currency` : 'undefined'}));`,
        )
        .join('\n  ')}

  private figure(values: readonly (number | undefined)[], currency: string | undefined) {
    const known = values.filter((value) => value !== undefined).sort((a, b) => a - b);
    if (!known.length) return undefined;
    return {
      lowest: known[0],
      highest: known[known.length - 1],
      middle: known[Math.floor(known.length / 2)],
      sum: known.reduce((total, value) => total + value, 0),
      ${money ? `currency: currency ?? 'EUR',` : 'currency,'}
    };
  }`,
      styles: `${BASE}
.figures { display: grid; grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); gap: calc(var(--space) * 3); }
section { border: 1px solid var(--color-border); border-radius: var(--radius-card, var(--radius)); padding: calc(var(--space) * 3); }
dl { display: grid; grid-template-columns: auto 1fr; gap: var(--space) calc(var(--space) * 3); margin: calc(var(--space) * 2) 0 0; }
dt { color: var(--color-text-muted); }
dd { margin: 0; text-align: end; font-variant-numeric: tabular-nums; }`,
    };
  },

  wall(context) {
    const { parts, manyName, title, entity, words } = context;
    const field = parts.picture;
    const path =
      field.kind === 'pictures' ? `${field.name}?.[0]` : `${field.name}`;
    return {
      about: `The ${words} by their ${field.label.toLowerCase()}, large enough to recognise.`,
      inputs: context.itemsInput,
      template: `<div role="group" [attr.aria-label]="'Size' | text">
  <button type="button" [attr.aria-pressed]="!isLarge()" (click)="isLarge.set(false)">{{ 'Small' | text }}</button>
  <button type="button" [attr.aria-pressed]="isLarge()" (click)="isLarge.set(true)">{{ 'Large' | text }}</button>
</div>
<ul [class.large]="isLarge()">
  @for (one of pictured(); track one.id) {
    <li>
      <figure>
        <img [src]="one.${path}?.src" [alt]="one.${path}?.alt ?? ''" loading="lazy" />
        <figcaption>${context.named('one.id', `{{ one | ${title} }}`)}</figcaption>
      </figure>
    </li>
  }
</ul>
@if (without(); as count) {
  <p class="muted">{{ count | number }} {{ ${quote(`${words} without a picture`)} | text }}</p>
}`,
      code: `protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() => this.${manyName}().filter((one) => one.${path}));
  protected readonly without = computed(() => this.${manyName}().length - this.pictured().length);`,
      core: ['signal'],
      uses: [title],
      styles: `${BASE}
ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr)); gap: calc(var(--space) * 3); margin-block-start: calc(var(--space) * 3); }
ul.large { grid-template-columns: repeat(auto-fill, minmax(18rem, 1fr)); }
figure { margin: 0; }
img { inline-size: 100%; aspect-ratio: 1; object-fit: cover; border-radius: var(--radius); background: var(--color-surface); }`,
    };
  },

  'list-sheet'(context) {
    const { manyName, title, entity, words, parts } = context;
    const fields = telling(context, 7);
    const chosen = choiceWords(context, fields);
    const summed = fields.filter(({ kind }) =>
      ['money', 'number'].includes(kind),
    );
    return {
      about: `All ${words} as one table for paper, with sums below.`,
      inputs: context.itemsInput,
      template: `<button type="button" (click)="print()">{{ 'Print' | text }}</button>
<div class="scroll">
  <table>
    <caption>{{ ${quote(entity.labelMany)} | text }} · {{ ${manyName}().length | number }}</caption>
    <thead>
      <tr>
        <th scope="col">{{ ${quote(entity.label)} | text }}</th>
        ${fields.map((field) => `<th scope="col">{{ ${quote(field.label)} | text }}</th>`).join('\n        ')}
      </tr>
    </thead>
    <tbody>
      @for (one of ${manyName}(); track one.id) {
        <tr>
          <th scope="row">{{ one | ${title} }}</th>
          ${fields.map((field) => `<td>${optionalValue(field, context, `one.${field.name}`, (v) => v)}</td>`).join('\n          ')}
        </tr>
      }
    </tbody>
    ${
      summed.length
        ? `<tfoot>
      <tr>
        <th scope="row">{{ 'Together' | text }}</th>
        ${fields.map((field) => (summed.includes(field) ? `<td>${field.kind === 'money' ? `{{ { amount: sums().${field.name}, currency: currency() } | money }}` : `{{ sums().${field.name} | number }}`}</td>` : '<td></td>')).join('\n        ')}
      </tr>
    </tfoot>`
        : ''
    }
  </table>
</div>`,
      code: `${
        summed.length
          ? `protected readonly sums = computed(() => {
    const all = this.${manyName}();
    return {
      ${summed.map((field) => `${field.name}: all.reduce((total, one) => total + (${field.kind === 'money' ? `one.${field.name}?.amount` : `one.${field.name}`} ?? 0), 0),`).join('\n      ')}
    };
  });`
          : ''
      }
  ${
    summed.some(({ kind }) => kind === 'money')
      ? `protected readonly currency = computed(() => this.${manyName}().find((one) => one.${summed.find(({ kind }) => kind === 'money').name})?.${summed.find(({ kind }) => kind === 'money').name}?.currency ?? 'EUR');`
      : ''
  }
  ${chosen.code}
  ${chosen.members ?? ''}

  protected print(): void {
    globalThis.print?.();
  }`,
      uses: [title, ...chosen.uses],
      styles: `${BASE}
${TABLE}
caption { padding: calc(var(--space) * 2); text-align: start; font: 600 1.125rem / 1.3 var(--font-heading); }
tfoot { font-weight: 600; }
${PRINT}`,
    };
  },

  bulk(context) {
    const { parts, manyName, title, Type, entity, words, statusList } = context;
    const columns = [parts.statuses && 'status', ...telling(context, 5)]
      .filter(Boolean)
      .map((one) => (one === 'status' ? 'status' : one.name))
      .filter((one, index, all) => all.indexOf(one) === index);
    const steps = parts.statuses;
    return {
      about: `Tick several ${words} to take them out as a table${steps ? ' or move them on together' : ''}.`,
      inputs: `${context.itemsInput}
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  ${steps ? `readonly moved = output<{ readonly ids: readonly string[]; readonly status: ${Type}['status'] }>();` : ''}`,
      template: `<div class="bar">
  <button type="button" (click)="all()">{{ 'Choose all' | text }}</button>
  <button type="button" [disabled]="!chosen().size" (click)="none()">{{ 'Choose none' | text }}</button>
  <strong aria-live="polite">{{ chosen().size | number }} {{ 'chosen' | text }}</strong>
  ${
    steps
      ? `@if (editable()) {
    @for (step of steps(); track step.value) {
      <button type="button" (click)="move(step.value)">{{ step.label | text }}</button>
    }
  }`
      : ''
  }
  <button type="button" [disabled]="!chosen().size" (click)="exportChosen()">{{ 'Take out as CSV' | text }}</button>
</div>
<ul>
  @for (one of ${manyName}(); track one.id) {
    <li>
      <label><input type="checkbox" [checked]="chosen().has(one.id)" (change)="tick(one.id)" /> {{ one | ${title} }}</label>
      ${steps ? `<entity-${entity.name}-label [${context.item}]="one" />` : ''}
    </li>
  }
</ul>
@if (csv(); as text) {
  <textarea readonly rows="6" [value]="text" [attr.aria-label]="'The table as text' | text"></textarea>
}`,
      own: steps ? ['label'] : [],
      code: `protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  ${
    steps
      ? `/** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.${manyName}().filter(({ id }) => this.chosen().has(id));
    return ${statusList}.filter(({ value }) =>
      picked.length > 0 && picked.every((one) => next${Type}Statuses(one).includes(value)),
    );
  });

  protected move(status: ${Type}['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }
`
      : ''
  }
  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.${manyName}().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = ['id', ${columns.map(quote).join(', ')}] as const;
    const cell = (value: unknown) =>
      \`"\${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"\`;
    const rows = this.${manyName}()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\\n'));
  }`,
      core: ['signal', 'booleanAttribute'],
      uses: [
        title,
        Type,
        ...(steps ? [statusList, `next${Type}Statuses`] : []),
      ],
      styles: `${BASE}
.bar { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); margin-block-end: calc(var(--space) * 3); }
li { display: flex; justify-content: space-between; gap: calc(var(--space) * 3); border-block-end: 1px solid var(--color-border); padding-block: calc(var(--space) * 2); }
textarea { inline-size: 100%; margin-block-start: calc(var(--space) * 3); }`,
    };
  },

  'detail-panel'(context) {
    const { entity, item, title, parts } = context;
    const all = withNames(entity.fields).filter(({ kind }) =>
      [...COMPARABLE, 'text', 'long-text', 'list'].includes(kind),
    );
    const groups = [
      [
        'About',
        all.filter(({ kind }) => ['text', 'long-text', 'list'].includes(kind)),
      ],
      [
        'Numbers',
        all.filter(({ kind }) =>
          ['number', 'money', 'rating', 'percentage', 'flag'].includes(kind),
        ),
      ],
      ['Kind and dates', all.filter(({ kind }) => ['choice', 'date'].includes(kind))],
    ].filter(([, fields]) => fields.length);
    const chosen = choiceWords(context, all);
    const row = (field) =>
      field.kind === 'list'
        ? `<dt>{{ ${quote(field.label)} | text }}</dt>
<dd>@for (word of ${item}().${field.name}${field.optional ? ' ?? []' : ''}; track $index) {<span class="chip">{{ word }}</span>}</dd>`
        : optionalValue(
            field,
            context,
            `${item}().${field.name}`,
            (v) =>
              `<dt>{{ ${quote(field.label)} | text }}</dt>\n<dd>${v}</dd>`,
          );
    return {
      about: `Everything about one ${context.word} beside a list, in groups that fold.`,
      template: `<h3>{{ ${item}() | ${title} }}</h3>
<p class="muted">{{ ${item}().id }} <button type="button" (click)="copy()">{{ (copied() ? 'Copied' : 'Copy the id') | text }}</button></p>
${groups
  .map(
    ([label, fields], index) => `<details${index === 0 ? ' open' : ''}>
  <summary>{{ ${quote(label)} | text }}</summary>
  <dl>
    ${fields.map(row).join('\n    ')}
  </dl>
</details>`,
  )
  .join('\n')}`,
      code: `protected readonly copied = signal(false);
  ${chosen.code}
  ${chosen.members ?? ''}

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.${item}().id);
    this.copied.set(true);
  }`,
      core: ['signal'],
      uses: [title, ...chosen.uses],
      styles: `${BASE}
details { border-block-end: 1px solid var(--color-border); padding-block: calc(var(--space) * 2); }
summary { cursor: pointer; font-weight: 600; }
dl { display: grid; grid-template-columns: minmax(8rem, 1fr) 2fr; gap: var(--space) calc(var(--space) * 3); margin: calc(var(--space) * 2) 0 0; }
dt { color: var(--color-text-muted); }
dd { margin: 0; overflow-wrap: anywhere; }
.chip { display: inline-block; margin-inline-end: var(--space); border: 1px solid var(--color-border); border-radius: var(--radius); padding-inline: var(--space); }`,
    };
  },

  'print-sheet'(context) {
    const { entity, item, title, parts } = context;
    const fields = entity.fields.filter(({ kind }) =>
      [...COMPARABLE, 'text', 'long-text'].includes(kind),
    );
    const chosen = choiceWords(context, fields);
    const short = fields.filter(({ kind }) => kind !== 'long-text');
    const long = fields.filter(({ kind }) => kind === 'long-text');
    return {
      about: `One ${context.word} on a sheet of paper, with room to sign.`,
      template: `<button type="button" (click)="print()">{{ 'Print' | text }}</button>
<article>
  <header>
    <p class="muted">{{ ${quote(entity.label)} | text }} · {{ ${item}().id }}</p>
    <h2>{{ ${item}() | ${title} }}</h2>
    ${parts.statuses ? `<entity-${entity.name}-label [${item}]="${item}()" />` : ''}
  </header>
  <table>
    <tbody>
      ${short
        .map((field) =>
          optionalValue(
            field,
            context,
            `${item}().${field.name}`,
            (v) =>
              `<tr>\n<th scope="row">{{ ${quote(field.label)} | text }}</th>\n<td>${v}</td>\n</tr>`,
          ),
        )
        .join('\n      ')}
    </tbody>
  </table>
  ${long
    .map((field) =>
      optionalValue(
        field,
        context,
        `${item}().${field.name}`,
        (v) =>
          `<section>\n<h3>{{ ${quote(field.label)} | text }}</h3>\n<p>${v}</p>\n</section>`,
      ),
    )
    .join('\n  ')}
  <footer>
    <span>{{ 'Date' | text }}</span>
    <span>{{ 'Signature' | text }}</span>
  </footer>
</article>`,
      own: parts.statuses ? ['label'] : [],
      code: `${chosen.code}
  ${chosen.members ?? ''}

  protected print(): void {
    globalThis.print?.();
  }`,
      uses: [title, ...chosen.uses],
      styles: `${BASE}
${TABLE}
article { max-inline-size: 48rem; margin-block-start: calc(var(--space) * 3); border: 1px solid var(--color-border); padding: calc(var(--space) * 6); }
h2 { margin: 0; font-family: var(--font-heading); }
p { white-space: pre-line; }
footer { display: flex; justify-content: space-between; gap: calc(var(--space) * 8); margin-block-start: calc(var(--space) * 16); }
footer span { flex: 1; border-block-start: 1px solid var(--color-text); padding-block-start: var(--space); }
${PRINT}
@media print { article { border: 0; padding: 0; } }`,
    };
  },

  'quick-edit'(context) {
    const { parts, item, Type, entity } = context;
    const fields = parts.editable.slice(0, 8);
    const chosen = choiceWords(context, fields);
    const value = (field) => `${item}().${field.name}`;
    const initial = (field) => {
      switch (field.kind) {
        case 'money':
          return `${value(field)}?.amount ?? null`;
        case 'number':
        case 'percentage':
          return `${value(field)} ?? null`;
        case 'date':
          return `(${value(field)} ?? '').slice(0, 10)`;
        case 'flag':
          return `${value(field)} ?? false`;
        default:
          return `${value(field)} ?? ''`;
      }
    };
    const control = (field) => {
      const bind = `[value]="draft()['${field.name}']" (input)="set('${field.name}', $any($event.target).value)"`;
      switch (field.kind) {
        case 'long-text':
          return `<textarea rows="3" ${bind}></textarea>`;
        case 'flag':
          return `<input type="checkbox" [checked]="draft()['${field.name}']" (change)="set('${field.name}', $any($event.target).checked)" />`;
        case 'choice':
          return `<select (change)="set('${field.name}', $any($event.target).value)">
  @for (option of ${optionsName(entity, field)}; track option.value) {
    <option [value]="option.value" [selected]="option.value === draft()['${field.name}']">{{ option.label | text }}</option>
  }
</select>`;
        case 'date':
          return `<input type="date" ${bind} />`;
        case 'money':
        case 'number':
        case 'percentage':
          return `<input type="number" [value]="draft()['${field.name}']" (input)="set('${field.name}', $any($event.target).valueAsNumber)" />`;
        default:
          return `<input type="text" ${bind} />`;
      }
    };
    const out = (field) => {
      const v = `draft['${field.name}']`;
      switch (field.kind) {
        case 'money':
          return `{ amount: Number(${v}), currency: this.${item}().${field.name}?.currency ?? 'EUR' }`;
        case 'number':
        case 'percentage':
          return `Number(${v})`;
        case 'choice':
          return `${v} as ${Type}['${field.name}']`;
        case 'flag':
          return `Boolean(${v})`;
        default:
          return `String(${v})`;
      }
    };
    return {
      about: `The few things about ${context.word === 'user' ? 'somebody' : `one ${context.word}`} that change often, without its whole form.`,
      inputs: `readonly ${item} = input.required<${Type}>();
  /** Only what was changed. */
  readonly saved = output<Partial<${Type}>>();`,
      template: `<form (submit)="save($event)">
  ${fields
    .map(
      (field) => `<label>
    <span>{{ ${quote(field.label)} | text }}</span>
    ${control(field)}
  </label>`,
    )
    .join('\n  ')}
  <div class="actions">
    <button type="submit" [disabled]="!changed().length">{{ 'Save changes' | text }}</button>
    <button type="button" [disabled]="!changed().length" (click)="reset()">{{ 'Undo' | text }}</button>
    <span class="muted" aria-live="polite">{{ changed().length | number }} {{ 'changed' | text }}</span>
  </div>
</form>`,
      code: `private readonly start = computed(() => ({
    ${fields.map((field) => `${field.name}: ${initial(field).replaceAll(`${item}()`, `this.${item}()`)},`).join('\n    ')}
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({ ...this.start() }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  ${chosen.members ?? ''}

  protected set(field: string, value: unknown): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected reset(): void {
    this.draft.set({ ...this.start() });
  }

  protected save(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    const all = {
      ${fields.map((field) => `${field.name}: ${out(field)},`).join('\n      ')}
    };
    const changed = this.changed();
    this.saved.emit(Object.fromEntries(Object.entries(all).filter(([key]) => changed.includes(key))));
  }`,
      core: ['linkedSignal'],
      extra: '',
      uses: [Type, ...chosen.uses],
      styles: `${BASE}
form { display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: calc(var(--space) * 3); }
label { display: grid; align-content: start; gap: var(--space); }
input[type='checkbox'] { justify-self: start; }
.actions { display: flex; flex-wrap: wrap; align-items: center; grid-column: 1 / -1; gap: calc(var(--space) * 2); }`,
    };
  },

  activity(context) {
    const { parts, item, title } = context;
    const dates = parts.dates;
    return {
      about: `What happened to one ${context.word} and what is still ahead, from its dates.`,
      template: `<h3>{{ 'Activity' | text }} · {{ ${item}() | ${title} }}</h3>
<div role="group" [attr.aria-label]="'Show' | text">
  <button type="button" [attr.aria-pressed]="!pastOnly()" (click)="pastOnly.set(false)">{{ 'Everything' | text }}</button>
  <button type="button" [attr.aria-pressed]="pastOnly()" (click)="pastOnly.set(true)">{{ 'Only the past' | text }}</button>
</div>
<ol>
  @for (moment of moments(); track moment.label) {
    <li [class.ahead]="moment.isAhead">
      <time [attr.datetime]="moment.at">{{ moment.at | date }}</time>
      <span>{{ moment.label | text }}</span>
      @if (moment.days !== undefined) {
        <span class="muted">{{ moment.days | number }} {{ 'days after the one before' | text }}</span>
      }
    </li>
  } @empty {
    <li class="muted">{{ 'Nothing has a date yet' | text }}</li>
  }
</ol>`,
      code: `protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      ${dates.map((field) => `{ label: ${quote(field.label)}, at: this.${item}().${field.name} },`).join('\n      ')}
    ]
      .flatMap(({ label, at }) => (at ? [{ label, at, isAhead: at > now }] : []))
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index ? Math.round((Date.parse(moment.at) - Date.parse(all[index - 1].at)) / 86_400_000) : undefined,
    }));
  });`,
      core: ['signal'],
      uses: [title],
      styles: `${BASE}
[role='group'] { display: flex; gap: calc(var(--space) * 2); margin-block: calc(var(--space) * 2); }
ol { display: grid; gap: calc(var(--space) * 3); border-inline-start: 2px solid var(--color-primary); padding-inline-start: calc(var(--space) * 4); }
li { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 3); }
.ahead { color: var(--color-text-muted); font-style: italic; }`,
    };
  },

  flow(context) {
    const { item, Type, statusList, parts } = context;
    return {
      about: `Every status ${context.word === 'user' ? 'somebody' : `one ${context.word}`} can have, where it is now and what may come next.`,
      template: `<ol>
  @for (step of steps(); track step.value) {
    <li [class.current]="step.isCurrent" [class.possible]="step.isNext" [attr.aria-current]="step.isCurrent ? 'step' : null">
      <button type="button" [attr.aria-pressed]="looking() === step.value" (click)="looking.set(step.value)">{{ step.label | text }}</button>
      @if (step.isCurrent) {
        <span>{{ 'Here now' | text }}</span>
      } @else if (step.isNext) {
        <span>{{ 'Possible next' | text }}</span>
      }
    </li>
  }
</ol>
@if (after().length) {
  <p class="muted">{{ 'From there:' | text }}
    @for (step of after(); track step.value) {
      <span>{{ step.label | text }} </span>
    }
  </p>
} @else {
  <p class="muted">{{ 'Nothing comes after it' | text }}</p>
}`,
      inputs: `readonly ${item} = input.required<${Type}>();`,
      code: `protected readonly looking = linkedSignal(() => this.${item}().status);
  protected readonly steps = computed(() => {
    const next = next${Type}Statuses(this.${item}());
    return ${statusList}.map((status) => ({
      ...status,
      isCurrent: status.value === this.${item}().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = next${Type}Statuses({ ...this.${item}(), status: this.looking() });
    return ${statusList}.filter(({ value }) => next.includes(value));
  });`,
      core: ['linkedSignal'],
      uses: [statusList, `next${Type}Statuses`, Type],
      styles: `${BASE}
ol { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 3); }
li { display: grid; justify-items: center; gap: var(--space); font-size: 0.8125rem; }
.current button { background: var(--color-primary); color: var(--color-on-primary); }
.possible button { border-color: var(--color-primary); border-style: dashed; }`,
    };
  },
};

const SWITCH_STYLES = `:host { display: block; }
[role='tablist'] { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2); margin-block-end: calc(var(--space) * 4); }
button { cursor: pointer; border: 1px solid var(--color-border); border-radius: var(--radius-button, var(--radius)); background: var(--color-surface); color: var(--color-text); font: 500 0.875rem / 1.4 var(--font-body); padding: calc(var(--space) * 1.5) calc(var(--space) * 3); }
button[aria-selected='true'] { border-color: var(--color-primary); background: color-mix(in srgb, var(--color-primary) 12%, transparent); color: var(--color-primary); }
button:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
@media print { [role='tablist'] { display: none; } }`;

const tab = (view, label) =>
  `<button type="button" role="tab" [attr.aria-selected]="way() === '${view}'" (click)="way.set('${view}')">{{ ${quote(label)} | text }}</button>`;

function switcher(context, views) {
  const { entity, manyName, Type, item } = context;
  const steps = context.parts.statuses;
  return {
    about: `The ${context.words} of a page, seen the way somebody picks. What is put inside is the usual list.`,
    inputs: `${context.itemsInput}
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  ${steps ? `readonly moved = output<{ readonly ids: readonly string[]; readonly status: ${Type}['status'] }>();` : ''}`,
    template: `<div role="tablist" [attr.aria-label]="'Way of looking' | text">
  ${tab('list', 'List')}
  ${views.map((view) => tab(view, LABELS[view])).join('\n  ')}
</div>
@switch (way()) {
  ${views
    .map((view) => {
      const bulk =
        view === 'bulk'
          ? ` [editable]="editable()"${steps ? ' (moved)="moved.emit($event)"' : ''}`
          : '';
      return `@case ('${view}') {
    <entity-${entity.name}-${view} [${manyName}]="${manyName}()" [link]="link()"${bulk} />
  }`;
    })
    .join('\n  ')}
  @default {
    <ng-content />
  }
}`,
    own: views,
    code: `protected readonly way = signal('list');`,
    core: ['signal', 'booleanAttribute'],
    uses: [Type],
    styles: SWITCH_STYLES,
  };
}

function inspector(context, views) {
  const { entity, item, Type } = context;
  const edits = views.includes('quick-edit');
  return {
    about: `More ways to look at one ${context.word}. Nothing is open until somebody asks.`,
    inputs: `readonly ${item} = input.required<${Type}>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  ${edits ? `readonly saved = output<Partial<${Type}>>();` : ''}`,
    template: `<div role="tablist" [attr.aria-label]="'More about it' | text">
  ${views
    .map((view) =>
      view === 'quick-edit'
        ? `@if (editable()) {\n    ${tab(view, LABELS[view])}\n  }`
        : tab(view, LABELS[view]),
    )
    .join('\n  ')}
  @if (way()) {
    <button type="button" (click)="way.set('')">{{ 'Close' | text }}</button>
  }
</div>
@switch (way()) {
  ${views
    .map(
      (view) => `@case ('${view}') {
    <entity-${entity.name}-${view} [${item}]="${item}()"${view === 'quick-edit' ? ' (saved)="saved.emit($event)"' : ''} />
  }`,
    )
    .join('\n  ')}
}`,
    own: views,
    code: `protected readonly way = signal('');`,
    core: ['signal', 'booleanAttribute'],
    uses: [Type],
    styles: SWITCH_STYLES,
  };
}
