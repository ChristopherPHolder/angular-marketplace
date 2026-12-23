/** `entities/<entity>/ui`: one component per view in the plan. */
import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pascal } from '../names.mjs';
import {
  constant,
  everyField,
  optionsName,
  quote,
  withNames,
} from './kinds.mjs';
import { LISTING_CARDS, listingViews } from './listing-views.mjs';
import { LOOKS } from './looks.mjs';
import { wayParts, waysOf } from './ways.mjs';

const DS = {
  Avatar: 'avatar',
  Badge: 'badge',
  Card: 'card',
  CardLink: 'card',
  Countdown: 'countdown',
  Icon: 'icon',
  Image: 'image',
  Meter: 'meter',
  Progress: 'progress',
  Rating: 'rating',
};
const TAGS = [
  [/<ds-avatar/, 'Avatar'],
  [/<ds-badge/, 'Badge'],
  [/<ds-card/, 'Card'],
  [/dsCardLink/, 'CardLink'],
  [/<ds-countdown/, 'Countdown'],
  [/<ds-icon/, 'Icon'],
  [/<ds-image/, 'Image'],
  [/<ds-meter/, 'Meter'],
  [/<ds-progress/, 'Progress'],
  [/<ds-rating/, 'Rating'],
];
const PIPES = [
  [/\| text\b/, 'TextPipe'],
  [/\| money\b/, 'MoneyPipe'],
  [/\| date\b/, 'DatePipe'],
  [/\| number\b/, 'NumberPipe'],
];

/** Parts of these libraries that somebody wrote. They stay as they are. */
const BY_HAND = {
  order: ['order-choice'],
  guide: ['guide-facts', 'guide-story'],
  listing: [
    'listing-collection',
    'listing-facts',
    'listing-pictures',
    'listing-story',
  ],
};

const writtenByHand = ({ name }) =>
  Object.fromEntries(
    (BY_HAND[name] ?? []).flatMap((part) => {
      const src = fileURLToPath(
        new URL(`../../../libs/entities/${name}/ui/src`, import.meta.url),
      );
      return globSync(`lib/${part}/*`, { cwd: src })
        .sort()
        .map((file) => [file, readFileSync(join(src, file), 'utf8')]);
    }),
  );

export function uiFiles(entity, { views }) {
  const look = lookOf(entity);
  const all = {
    highlight: highlight(entity, look),
    ...Object.fromEntries(
      Object.entries(COMMON).map(([view, write]) => [
        view,
        write(entity, look),
      ]),
    ),
    ...(entity.name === 'listing'
      ? listingViews({ titleLink: titleLink(entity) })
      : {}),
    ...(look.all.length && !entity.labelOnly ? wayParts(entity) : {}),
  };
  const missing = views.filter((view) => !all[view]);
  if (missing.length) throw new Error(`${entity.name} has no view ${missing}`);
  // The plan names what pages show. What those are made of comes along.
  const shown = new Set(views);
  for (const view of shown) all[view].own?.forEach((one) => shown.add(one));
  const parts = Object.fromEntries(
    Object.entries(all).filter(([view]) => shown.has(view)),
  );

  const files = {};
  for (const [view, part] of Object.entries(parts)) {
    const slug = `${entity.name}-${view.replaceAll(' ', '-')}`;
    const folder = `lib/${slug}/${slug}`;
    files[`${folder}.ts`] = componentFile(entity, view, part, slug);
    files[`${folder}.html`] = part.template.replaceAll(
      '$$',
      `${entity.propertyName}()`,
    );
    files[`${folder}.scss`] = part.styles;
  }
  files[`lib/${entity.name}-title-pipe.ts`] = titlePipeFile(entity);
  files[`lib/${entity.name}-ui.spec.ts`] = specFile(
    entity,
    look,
    views.filter((view) => !waysOf(entity).all.includes(view)),
  );
  if (parts.ways)
    files[`lib/${entity.name}-ways.spec.ts`] = waysSpec(entity, parts);
  Object.assign(files, writtenByHand(entity));
  files['index.ts'] = Object.keys(files)
    .filter((name) => /^lib.*\.ts$/.test(name) && !/\.spec\./.test(name))
    .map((name) => `export * from './${name.replace(/\.ts$/, '')}';`)
    .sort()
    .join('\n');
  return files;
}

const titlePipeFile = ({
  typeName,
  name,
  propertyName: item,
  variable,
}) => `import { Pipe, PipeTransform } from '@angular/core';
import { ${typeName}, ${item}Title } from '@marketplace/entities/${name}/model';

/** What it is called: \`{{ ${item} | ${item}Title }}\`. Nothing while there is none. */
@Pipe({ name: '${item}Title' })
export class ${typeName}TitlePipe implements PipeTransform {
  transform(${variable}: ${typeName} | null | undefined): string {
    return ${variable} ? ${item}Title(${variable}) : '';
  }
}
`;

/**
 * A view is `{ about, template, styles, code?, core?, uses?, own?, extra?, declares?, link? }`.
 * In templates `$$` is the entity. `own` are other views of the same entity.
 */
function componentFile(entity, view, part, slug) {
  const { typeName, name, propertyName } = entity;
  const { about, template, code = '', uses = [], own = [], extra = '' } = part;
  const declares = [...(part.declares ?? [])];
  const ds = TAGS.filter(([tag]) => tag.test(template)).map(([, one]) => one);
  const pipes = PIPES.filter(([pipe]) => pipe.test(template)).map(
    ([, one]) => one,
  );
  const ownNames = own.map((one) => `${typeName}${pascal(one)}`);
  const inputs =
    part.inputs ?? `readonly ${propertyName} = input.required<${typeName}>();`;
  const usesTitle = new RegExp(`\\| ${propertyName}Title\\b`).test(template);
  if (usesTitle) declares.push(`${typeName}TitlePipe`);
  const hasLink = /\blink\(\)/.test(template);
  const opens = /interactionOpening/.test(template);
  const link = hasLink && !/readonly link\b/.test(inputs)
    ? '\n  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */\n  readonly link = input<string>();'
    : '';
  const opening = opens
    ? `
  /** Set it when \`opened\` is handled. Without it, a click always goes to the page. */
  readonly openHere = input(false, { transform: booleanAttribute });
  /** Somebody wants to see it here, the way the market chose. */
  readonly opened = output<OpenedHere>();`
    : '';
  if (opens) declares.push('Opening');
  if (/coreMarketLink/.test(template)) declares.push('MarketLink');
  const imports = [
    ...new Set([...ds, ...pipes, ...ownNames, ...declares]),
  ].sort();
  const body = `${inputs}${link}${opening}\n\n${code}`;
  const core = [
    ...new Set([
      'Component',
      'booleanAttribute',
      'computed',
      'input',
      'output',
      ...(part.core ?? []),
    ]),
  ].filter(
    (one) => one === 'Component' || new RegExp(`\\b${one}\\b`).test(body),
  );
  const model = [
    ...new Set([
      ...(new RegExp(`\\b${typeName}\\b`).test(body) ? [typeName] : []),
      ...uses.filter((one) => new RegExp(`\\b${one}\\b`).test(body)),
    ]),
  ];
  const groups = Map.groupBy(ds, (one) => DS[one]);
  return `import { ${core.sort().join(', ')} } from '@angular/core';
${pipes.length ? `import { ${pipes.sort().join(', ')} } from '@marketplace/core/localization/ui';` : ''}
${[...groups].map(([from, names]) => `import { ${names.join(', ')} } from '@marketplace/design-system/${from}';`).join('\n')}
${model.length ? `import { ${model.sort().join(', ')} } from '@marketplace/entities/${name}/model';` : ''}
${/coreMarketLink/.test(template) ? `import { MarketLink } from '@marketplace/core/navigation/ui';` : ''}
${opens ? `import { OpenedHere, Opening } from '@marketplace/interactions/opening-a-listing';` : ''}
${extra}
${own.map((one) => `import { ${typeName}${pascal(one)} } from '../${name}-${one.replaceAll(' ', '-')}/${name}-${one.replaceAll(' ', '-')}';`).join('\n')}
${usesTitle ? `import { ${typeName}TitlePipe } from '../${name}-title-pipe';` : ''}

/** ${about} */
@Component({
  selector: 'entity-${slug}',
  ${imports.length ? `imports: [${imports.join(', ')}],` : ''}
  templateUrl: './${slug}.html',
  styleUrl: './${slug}.scss',
  ${part.host ? `host: ${part.host},` : ''}
})
export class ${typeName}${pascal(view)}${part.implements ? ` implements ${part.implements}` : ''} {
  ${body}
}
`;
}

/** Fills in what `looks.mjs` leaves out, and finds the fields behind the names. */
function lookOf(entity) {
  const look = LOOKS[entity.name] ?? {};
  const all = withNames(entity.fields);
  const find = (name) => name && all.find((one) => one.name === name);
  return {
    image: find(look.image),
    avatar: find(look.avatar),
    subtitle: find(look.subtitle),
    amount: find(look.amount),
    facts: look.facts.map(find).filter(Boolean),
    // Some of them are about something else: an event has a date, not a time to read it.
    special: look.special && {
      when: look.special.when,
      // The one they depend on is there, so nobody has to ask again.
      facts: look.special.facts
        .map(find)
        .map((one) =>
          one.name === look.special.when
            ? { ...one, optional: false, path: one.name }
            : one,
        ),
    },
    text: find(look.text),
    moment: find(look.moment),
    highlight: look.highlight,
    usual: look.usual,
    all,
  };
}

const percent = `number: { style: 'percent', maximumFractionDigits: 1 }`;

/** How each type of field is written, on its own or as part of a line. */
export function present(
  entity,
  field,
  path = `$$.${field.name}`,
  compact = false,
) {
  switch (field.kind) {
    case 'number':
      return `{{ ${path} | number${field.unit ? `: { style: 'unit', unit: '${field.unit}', unitDisplay: '${compact ? 'short' : 'long'}' }` : ''} }}`;
    case 'percentage':
      return `{{ ${path} / 100 | ${percent} }}`;
    case 'rating':
      return `<ds-rating [value]="${path}" [label]="'{rating} out of 5 stars' | text: { rating: ${path} }" [valueText]="${path} | number" />`;
    case 'money':
      return `{{ ${path} | money }}`;
    case 'date':
      return `<time [attr.datetime]="${path}">{{ ${path} | date }}</time>`;
    case 'flag':
      return `<ds-icon [name]="${path} ? 'check' : 'minus'" [size]="18" [label]="(${path} ? 'Yes' : 'No') | text" />`;
    case 'choice':
      return `<ds-badge size="small" [tone]="${optionOf(field)}().tone">{{ ${optionOf(field)}().label | text }}</ds-badge>`;
    case 'list':
      return field.entity
        ? `{{ ${path}.length | number }}`
        : `<span class="chips">@for (one of ${path}; track one) {<ds-badge size="small" variant="outline">{{ one }}</ds-badge>}</span>`;
    case 'picture':
      return `<ds-image class="small" ratio="4 / 3" [src]="${path}.src" [alt]="${path}.alt" />`;
    case 'pictures':
      return `<span class="chips">@for (one of ${path}; track $index) {<ds-image class="small" ratio="4 / 3" [src]="one.src" [alt]="one.alt" />}</span>`;
    case 'coordinates':
      return `{{ ${path}.latitude | number: { maximumFractionDigits: 3 } }}, {{ ${path}.longitude | number: { maximumFractionDigits: 3 } }}`;
    case 'object':
      return field.fields
        .filter(({ kind }) => kind === 'text')
        .map((one) => `{{ ${path}.${one.name} }}`)
        .join(', ');
    case 'items':
      return `<ul>@for (one of ${path}; track $index) {<li>${withNames(
        field.fields,
      )
        .filter(
          (one) =>
            !['picture', 'reference', 'format'].includes(one.kind) &&
            one.name !== 'id',
        )
        .map((one) => {
          const text = present(entity, one, `one.${one.name}`, true);
          return one.optional ? `@if (one.${one.name}) {${text}}` : text;
        })
        .join(' · ')}</li>}</ul>`;
    case 'attributes':
    case 'format':
      return '';
    default:
      return `{{ ${path} }}`;
  }
}

const optionOf = (field) => `${field.name}Option`;

/** The computed values the presentations of choices read. */
function optionCode(entity, fields) {
  const { propertyName: item } = entity;
  const chosen = fields.filter(({ kind }) => kind === 'choice');
  return {
    code: chosen
      .map(
        (field) =>
          `protected readonly ${optionOf(field)} = computed(() => ${item}Option(${optionsName(entity, field)}, this.${item}().${field.name}${field.optional ? ` ?? ${optionsName(entity, field)}[0].value` : ''}));`,
      )
      .join('\n'),
    uses: chosen.length
      ? [`${item}Option`, ...chosen.map((field) => optionsName(entity, field))]
      : [],
  };
}

/** Its name, for a template. */
const titleOf = ({ propertyName: item }) => `$$ | ${item}Title`;

/** Where it stands. The label is the only view that knows the words and the colors. */
const statusOf = ({ statuses, propertyName: item, name }) =>
  statuses ? `<entity-${name}-label [${item}]="$$" />` : '';
/** Where people choose, a status only says something when it isn't the usual one. */
const unusual = ({ usual }, code) =>
  usual ? `@if ($$.status !== '${usual}') {\n${code}\n}` : code;
const ownLabel = ({ statuses }) => (statuses ? ['label'] : []);

/**
 * Wraps something optional, so nothing is written around a gap. `write` gets
 * the path to read it from: TypeScript can't narrow what a signal returns twice.
 */
const when = (field, write) =>
  field.optional
    ? `@let ${field.name}Value = $$.${field.name};\n@if (${field.name}Value !== undefined) {\n${write(`${field.name}Value`)}\n}`
    : write(field.path ?? `$$.${field.name}`);

/** Its name. With a link, that covers the whole card. */
const titleLink = (entity) => `@if (link(); as path) {
  <a dsCardLink [coreMarketLink]="path"${
    entity.name === 'listing'
      ? ` [interactionOpening]="openHere() ? '' : 'go-to-the-page'" (opened)="opened.emit($event)"`
      : ''
  }>{{ ${titleOf(entity)} }}</a>
} @else {
  <span>{{ ${titleOf(entity)} }}</span>
}`;

/** The first picture, whether there is one or several. */
const imagePath = (field) =>
  field.kind === 'pictures' ? `$$.${field.name}[0]` : `$$.${field.name}`;

const mark = (entity, { avatar, image }, size) =>
  avatar
    ? `<ds-avatar class="mark" [name]="${titleOf(entity)}" [image]="$$.${avatar.name}?.src ?? ''" size="${size}"${entity.name === 'user' ? '' : ' shape="square"'} />`
    : image
      ? `<ds-image class="mark" ratio="1" alt="" [src]="${imagePath(image)}?.src" />`
      : `<span class="mark icon"><ds-icon name="${entity.icon}" [size]="${size === 'small' ? 18 : 24}" /></span>`;

/** Its name in a line of text, with room for a small picture. */
const nameLine = (entity, look) => `<span class="name">
  ${look.avatar ? mark(entity, look, 'small') : `<ds-icon name="${entity.icon}" [size]="16" />`}
  @if (link(); as path) {
    <a [coreMarketLink]="path">{{ ${titleOf(entity)} }}</a>
  } @else {
    <span>{{ ${titleOf(entity)} }}</span>
  }
</span>`;
const NAME_LINE_STYLES = `.name { display: inline-flex; align-items: center; gap: calc(var(--space) * 1.5); max-inline-size: 100%; }
.name > a, .name > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
a { border-radius: 2px; color: var(--color-primary); }
a:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
.name > ds-icon { flex: none; color: var(--color-text-muted); }`;

const factList = (entity, facts, compact) =>
  facts
    .map((field) =>
      when(
        field,
        (path) => `<div>
  <dt>{{ ${quote(field.label)} | text }}</dt>
  <dd>${present(entity, field, path, compact)}</dd>
</div>`,
      ),
    )
    .join('\n');

/** `write` for the usual facts, or for the others where one has them. */
const withSpecial = ({ special }, facts, write) =>
  special
    ? `@if ($$.${special.when}; as ${special.when}) {\n${write(special.facts)}\n} @else {\n${write(facts)}\n}`
    : write(facts);

/** The one of them that says most in a small place: a number or a date, not what kind it is. */
const mainFact = (entity, facts) => {
  const one = facts.find(({ kind }) => kind !== 'choice') ?? facts[0];
  return when(
    one,
    (path) => `<span class="main">${present(entity, one, path, true)}</span>`,
  );
};

const ACTIONS = `<ng-content select="[slot=actions]" />`;
const a = (word) =>
  `${/^[aeiou]/i.test(word) ? 'an' : 'a'} ${word.toLowerCase()}`;

const MARK_STYLES = `.mark { flex: none; }
.mark.icon { display: grid; place-items: center; inline-size: 40px; block-size: 40px; border-radius: var(--radius); background: color-mix(in srgb, var(--color-primary) 12%, transparent); color: var(--color-primary); }`;
const FACT_STYLES = `dl { margin: 0; }
dt { color: var(--color-text-muted); font-size: 0.8125rem; }
dd { margin: 0; }`;
const LINE_STYLES = `.line { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); }
.muted { color: var(--color-text-muted); }
.good { color: var(--color-success); }
.warn { color: var(--color-warning); }
.figure { font: 700 1.25rem / 1.2 var(--font-heading); }`;

function highlight(entity, look) {
  const {
    template,
    styles = '',
    code = '',
    uses = [],
    extra,
    declares,
  } = look.highlight;
  return {
    about: `What people look for in ${a(entity.label)}. Every larger view has it in it.`,
    template: `<div class="highlight">\n${template.replace(/\$(?=\.)/g, '$$$$')}\n</div>`,
    code,
    uses,
    extra,
    declares,
    styles: `:host { display: block; }
.highlight { display: grid; gap: calc(var(--space) * 2); }${/<ds-badge/.test(template) ? '\nds-badge { justify-self: start; }' : ''}
${[...LINE_STYLES.split('\n')].filter((line) => new RegExp(`["' ]${line.slice(1, line.indexOf(' '))}["' ]`).test(template)).join('\n')}
${styles}`,
  };
}

const COMMON = {
  card(entity, look) {
    const { image, subtitle, text, moment } = look;
    return {
      about: `${entity.label} for a grid or a page. The slot \`actions\` is for buttons.`,
      own: ['highlight', ...ownLabel(entity)],
      template: `<ds-card>
  ${image ? `<ds-image slot="media" ratio="4 / 3" [src]="${imagePath(image)}?.src" [alt]="${imagePath(image)}?.alt ?? ''" />` : ''}
  <div slot="header" class="head">
    ${image ? '' : mark(entity, look, 'medium')}
    <div class="names">
      ${titleLink(entity)}
      ${subtitle ? when(subtitle, (path) => `<span class="subtitle">${present(entity, subtitle, path).replace(/<ds-badge[^>]*>|<\/ds-badge>/g, '')}</span>`) : ''}
    </div>
    ${unusual(look, statusOf(entity))}
  </div>
  <entity-${entity.name}-highlight [${entity.propertyName}]="$$" />
  ${text ? when(text, (path) => `<p class="text">{{ ${path} }}</p>`) : ''}
  <div slot="footer" class="foot">
    ${moment ? when(moment, (path) => `<span class="moment">{{ ${quote(moment.label)} | text }} ${present(entity, moment, path)}</span>`) : ''}
    ${ACTIONS}
  </div>
</ds-card>`,
      ...(subtitle?.kind === 'choice' ? optionCode(entity, [subtitle]) : {}),
      styles: `:host { display: block; }
ds-card { block-size: 100%; }
.head { display: flex; flex-wrap: wrap; align-items: start; gap: calc(var(--space) * 2) calc(var(--space) * 3); }
.names { display: grid; flex: 1 1 8rem; min-inline-size: 0; overflow-wrap: anywhere; }
.subtitle, .moment { color: var(--color-text-muted); font: 400 0.875rem / 1.4 var(--font-body); }
${image ? '' : MARK_STYLES}
.text { display: -webkit-box; overflow: hidden; margin: calc(var(--space) * 3) 0 0; -webkit-box-orient: vertical; -webkit-line-clamp: 3; }
.foot { display: flex; flex: 1; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: calc(var(--space) * 2); }`,
    };
  },

  row(entity, look) {
    const facts = look.facts.filter((one) => one !== look.amount).slice(0, 3);
    return {
      ...optionCode(entity, facts),
      about: `One line in a list. Facts leave from the right when there is less room.`,
      own: ownLabel(entity),
      template: `${mark(entity, look, 'medium')}
<div class="names">
  ${titleLink(entity)}
  ${look.subtitle && look.subtitle.kind !== 'choice' ? when(look.subtitle, (path) => `<span class="subtitle">${present(entity, look.subtitle, path)}</span>`) : ''}
</div>
<dl>
  ${withSpecial(look, facts, (some) => factList(entity, some, true))}
</dl>
<div class="end">
  ${look.amount ? when(look.amount, (path) => `<strong>${present(entity, look.amount, path)}</strong>`) : ''}
  ${unusual(look, statusOf(entity))}
</div>
${ACTIONS}`,
      styles: `:host { position: relative; display: flex; align-items: center; gap: calc(var(--space) * 3); min-block-size: 56px; padding: calc(var(--space) * 2) 0; border-block-end: 1px solid var(--color-border); container-type: inline-size; color: var(--color-text); font-family: var(--font-body); }
.mark { inline-size: 40px; }
${MARK_STYLES}
.names { display: grid; flex: 2 1 0; min-inline-size: 0; font-weight: 600; }
.names > * { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.subtitle { color: var(--color-text-muted); font-size: 0.875rem; font-weight: 400; }
${FACT_STYLES}
dl { display: none; flex: 3 1 0; grid-auto-columns: minmax(0, 1fr); grid-auto-flow: column; gap: calc(var(--space) * 4); }
.end { display: grid; justify-items: end; gap: var(--space); font-variant-numeric: tabular-nums; }
@container (width > 40rem) {
  dl { display: grid; }
}
@container (width < 56rem) {
  dl > :nth-child(n + 3) { display: none; }
}`,
    };
  },

  tile(entity, look) {
    const main =
      look.amount ??
      look.facts.find((one) =>
        ['number', 'rating', 'percentage'].includes(one.kind),
      ) ??
      look.facts[0];
    return {
      ...optionCode(entity, [main]),
      about: `A small square for a shelf or a dashboard: ${look.image ? 'the picture with its name on it' : 'what it is and one number'}.`,
      template: look.image
        ? `<ds-image ratio="1" [src]="${imagePath(look.image)}?.src" [alt]="${imagePath(look.image)}?.alt ?? ''" />
<div class="caption">
  ${titleLink(entity)}
  ${withSpecial(look, [main], (some) => mainFact(entity, some))}
</div>`
        : `${mark(entity, look, 'large')}
${titleLink(entity)}
${withSpecial(look, [main], (some) => mainFact(entity, some))}`,
      styles: `:host { position: relative; display: grid; overflow: clip; border: 1px solid var(--color-border); border-radius: var(--radius); background: var(--color-surface); aspect-ratio: 1; color: var(--color-text); font: 600 0.9375rem / 1.3 var(--font-body); ${
        look.image
          ? ''
          : 'place-content: center; place-items: center; gap: calc(var(--space) * 2); padding: calc(var(--space) * 3); text-align: center; '
      }}
${
  look.image
    ? `:host > * { grid-area: 1 / 1; }
.caption { z-index: 1; align-self: end; display: grid; gap: var(--space); padding: calc(var(--space) * 8) calc(var(--space) * 3) calc(var(--space) * 3); background: linear-gradient(transparent, var(--color-surface) 45%); }`
    : MARK_STYLES
}
.main { color: var(--color-text-muted); font-weight: 400; }
a, a + *, span { overflow-wrap: anywhere; }`,
    };
  },

  label(entity, look) {
    const special = entity.name === 'price';
    if (special) {
      return {
        about:
          'A price in a line of text: what it costs, what it cost before and what for.',
        code: `protected readonly discount = computed(() => discountOf(this.price()));
  protected readonly per = computed(() => priceOption(PRICE_PER_OPTIONS, this.price().per));`,
        uses: ['discountOf', 'priceOption', 'PRICE_PER_OPTIONS'],
        template: `<strong>{{ $$.amount | money }}</strong>
@if ($$.per !== 'once') {
  <span class="per">/ {{ per().label | text }}</span>
}
@if (discount()) {
  <del>{{ $$.before | money }}</del>
}
@if ($$.negotiable) {
  <span class="per">{{ 'or best offer' | text }}</span>
}`,
        styles: `:host { display: inline-flex; flex-wrap: wrap; align-items: baseline; gap: 0 calc(var(--space) * 1.5); color: var(--color-text); font-variant-numeric: tabular-nums; }
strong { font-weight: inherit; }
.per, del { color: var(--color-text-muted); font-size: max(0.75em, 0.8125rem); font-weight: 400; }`,
      };
    }
    if (!entity.statuses) {
      return {
        about: `Its name in a line of text, with a small ${look.avatar ? 'picture' : 'icon'}.`,
        template: nameLine(entity, look),
        styles: `:host { display: inline-block; max-inline-size: 100%; color: var(--color-text); font: inherit; vertical-align: middle; }
${NAME_LINE_STYLES}`,
      };
    }
    const { propertyName: item, name, statuses } = entity;
    return {
      about: `Where it stands, in a word and a color: ${statuses.map(({ label }) => label.toLowerCase()).join(', ')}.`,
      code: `protected readonly status = computed(() => ${item}Option(${constant(name)}_STATUSES, this.${item}().status));`,
      uses: [`${item}Option`, `${constant(name)}_STATUSES`],
      template: `<ds-badge dot [tone]="status().tone">{{ status().label | text }}</ds-badge>`,
      styles: `:host { display: inline-flex; vertical-align: middle; }`,
    };
  },

  header(entity, look) {
    const facts = look.facts;
    return {
      ...optionCode(entity, facts),
      about: `The top of a page about one ${entity.label.toLowerCase()}. The slot \`actions\` is for buttons.`,
      own: ['highlight', ...ownLabel(entity)],
      template: `<header>
  ${look.image ? `<ds-image class="cover" ratio="16 / 9" [priority]="true" [src]="${imagePath(look.image)}?.src" [alt]="${imagePath(look.image)}?.alt ?? ''" />` : mark(entity, look, 'huge')}
  <div class="main">
    <div class="names">
      <h1>{{ ${titleOf(entity)} }}</h1>
      ${statusOf(entity)}
    </div>
    ${look.text ? when(look.text, (path) => `<p>{{ ${path} }}</p>`) : ''}
    <entity-${entity.name}-highlight [${entity.propertyName}]="$$" />
    <div class="actions">${ACTIONS}</div>
  </div>
  <dl>
    ${withSpecial(look, facts, (some) => factList(entity, some))}
  </dl>
</header>`,
      styles: `:host { display: block; container-type: inline-size; color: var(--color-text); font-family: var(--font-body); }
header { display: grid; gap: calc(var(--space) * 5); }
h1 { margin: 0; font: 700 clamp(1.5rem, 5cqi, 2.25rem) / 1.2 var(--font-heading); overflow-wrap: anywhere; }
p { max-inline-size: 65ch; margin: 0; }
.main { display: grid; align-content: start; gap: calc(var(--space) * 3); }
.names, .actions { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 3); }
.actions:empty { display: none; }
${look.image ? `.cover { border-radius: var(--radius); }` : MARK_STYLES}
${FACT_STYLES}
dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(8rem, 1fr)); gap: calc(var(--space) * 4); padding-block: calc(var(--space) * 4); border-block: 1px solid var(--color-border); }
@container (width > 48rem) {
  header { grid-template-columns: ${look.image ? 'minmax(0, 2fr) minmax(0, 3fr)' : 'auto minmax(0, 1fr)'}; }
  dl { grid-column: 1 / -1; }
}`,
    };
  },

  summary(entity, look) {
    const fields = withNames(entity.fields).filter(
      (one) =>
        !['attributes', 'format'].includes(one.kind) &&
        !(one.kind === 'reference') &&
        !one.name.match(/^(cover|logo)$/),
    );
    const wide = (one) =>
      ['long-text', 'items', 'pictures', 'object'].includes(one.kind) &&
      one.kind !== 'object';
    return {
      ...optionCode(entity, fields),
      own: ownLabel(entity),
      about: `Everything known about it, for a details page or a print. Leaves out what isn't filled in.`,
      template: `<dl>
  ${entity.statuses ? unusual(look, `<div><dt>{{ 'Status' | text }}</dt><dd>${statusOf(entity)}</dd></div>`) : ''}
  ${fields
    .map((field) =>
      when(
        field,
        (path) => `<div${wide(field) ? ' class="wide"' : ''}>
  <dt>{{ ${quote(field.label)} | text }}</dt>
  <dd>${present(entity, field, path)}</dd>
</div>`,
      ),
    )
    .join('\n')}
</dl>`,
      styles: `:host { display: block; container-type: inline-size; color: var(--color-text); font-family: var(--font-body); }
${FACT_STYLES}
dl { display: grid; gap: calc(var(--space) * 4) calc(var(--space) * 6); }
dl > div { min-inline-size: 0; overflow-wrap: anywhere; }
@container (width > 32rem) {
  dl { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .wide { grid-column: 1 / -1; }
}
@container (width > 56rem) {
  dl { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}${
        everyField(entity.fields).some(({ kind }) =>
          ['list', 'pictures'].includes(kind),
        )
          ? `\n.chips { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2); }`
          : ''
      }${
        everyField(entity.fields).some(({ kind }) =>
          ['picture', 'pictures'].includes(kind),
        )
          ? `\n.small { inline-size: 96px; border-radius: var(--radius); }`
          : ''
      }${
        entity.fields.some(({ kind }) => kind === 'items')
          ? `\nul { display: grid; gap: calc(var(--space) * 2); margin: 0; padding: 0; list-style: none; }`
          : ''
      }`,
    };
  },
};

/** Each way of looking opens, and shows the one that is there. */
function waysSpec(entity) {
  const { typeName, name, propertyName: item, plural } = entity;
  const manyName = plural.replace(/-(\w)/g, (_, c) => c.toUpperCase());
  const { many, one } = waysOf(entity);
  return `import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ${item}Mother } from '@marketplace/entities/${name}/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { ${typeName}Inspector } from './${name}-inspector/${name}-inspector';
import { ${typeName}Ways } from './${name}-ways/${name}-ways';

describe('ways of looking at ${entity.labelMany.toLowerCase().replaceAll("'", '')}', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideMarket({ market: 'orbit' })] });
  });

  it('opens each view of many', async () => {
    const all = ${item}Mother.list(3);
    const fixture = TestBed.createComponent(${typeName}Ways, {
      bindings: [inputBinding('${manyName}', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(${many.length + 1});
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(${typeName}Inspector, {
      bindings: [inputBinding('${item}', () => ${item}Mother.build()), inputBinding('editable', () => true)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(${one.length});
  });
});
`;
}

function specFile(entity, look, planned) {
  const {
    typeName,
    name,
    propertyName: item,
    statuses,
    title,
    variable,
  } = entity;
  const isListing = name === 'listing';

  const main = title.match(/\w+/)[0];
  // One that every view shows.
  const status = statuses?.find(({ value }) => value !== look.usual);
  const usual = statuses?.find(({ value }) => value === look.usual);
  const label = (n) =>
    title.includes('{')
      ? title.replace(/\{(\w+)\}/g, (_, one) => (one === main ? n : 'Eastmere'))
      : n;
  const rest = [...title.matchAll(/\{(\w+)\}/g)]
    .map(([, one]) => one)
    .filter((one) => one !== main);
  const changes = (n, id) =>
    `{ id: 'demo:${id}', ${main}: '${n}'${rest.map((one) => `, ${one}: 'Eastmere'`).join('')}${status ? `, status: '${status.value}'` : ''} }`;
  const shown = look.amount && !look.amount.optional ? look.amount : undefined;
  const has = (view) => planned.includes(view);
  const cards = isListing ? LISTING_CARDS.filter(([view]) => has(view)) : [];
  const views = [...planned].sort();
  const small = ['row', 'tile'].filter(has);
  const text = look.all.find((one) => !one.optional && one.kind === 'date');
  return `import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ${item}Mother } from '@marketplace/entities/${name}/testing';
import { screen } from '@testing-library/dom';
${views.map((view) => `import { ${typeName}${pascal(view)} } from './${name}-${view.replaceAll(' ', '-')}/${name}-${view.replaceAll(' ', '-')}';`).join('\n')}
import { provideRouter } from '@angular/router';

describe('the views of ${a(entity.label)}', () => {
${
  has('card')
    ? `  it('shows a card with a link to it', async () => {
    mount(${typeName}Card, 'somewhere');

    const link = await screen.findByRole('link', { name: '${label('Comet')}' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    ${statuses ? `expect(screen.getAllByText('${status.label}').length).toBeGreaterThan(0);` : ''}
  });

`
    : ''
}${
    small.length
      ? `  it.each<[string, Type<unknown>]>([
    ${small.map((view) => `['${view}', ${typeName}${pascal(view)}]`).join(',\n')},
  ])('shows ${shown ? 'the amount' : 'its name'} in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('${label('Comet')}')).length).toBeGreaterThan(0);
    ${shown ? `expect(screen.getAllByText('€120').length).toBeGreaterThan(0);` : ''}
    expect(screen.queryByRole('link')).toBeNull();
  });

`
      : ''
  }${
    has('header')
      ? `  it('is the heading of its page', async () => {
    mount(${typeName}Header);

    expect(await screen.findByRole('heading', { level: 1, name: '${label('Comet')}' })).toBeTruthy();
  });

`
      : ''
  }${
    statuses
      ? `  it('says where it stands', async () => {
    mount(${typeName}Label);

    expect(await screen.findByText('${status.label}')).toBeTruthy();
  });

`
      : has('label')
        ? `  it('says what it is in a line of text', async () => {
    mount(${typeName}Label, ${name === 'price' ? 'undefined' : "'somewhere'"});

    expect(await screen.findByText(${name === 'price' ? "'€120'" : `'${label('Comet')}'`})).toBeTruthy();
  });

`
        : ''
  }${
    usual && has('card')
      ? `  it('says nothing about it while everything is as usual', async () => {
    mount(${typeName}Card, 'somewhere', { isUsual: true });

    await screen.findByRole('link', { name: '${label('Comet')}' });

    // Not by its word: a date can be called "Published" as well.
    expect(document.querySelector('entity-${name}-label')).toBeNull();
  });

`
      : ''
  }${
    has('summary')
      ? `  it('lists everything known, and leaves out the rest', async () => {
    mount(${typeName}Summary);

    ${text ? `expect((await screen.findAllByText('${text.label}')).length).toBeGreaterThan(0);\n    expect(screen.getAllByText('Mar 9, 2026').length).toBeGreaterThan(0);` : `expect(await screen.findAllByText('Comet')).toBeTruthy();`}
    expect(screen.queryByText('undefined')).toBeNull();
  });

`
      : ''
  }${
    cards.length
      ? `
  it.each<[string, Type<unknown>, string]>([
    ${cards.map(([view, shows]) => `['${view}', Listing${pascal(view)}, '${shows}']`).join(',\n')}
  ])('has a %s that shows and links to it', async (_, card, shows) => {
    mount(card, 'somewhere');

    expect(await screen.findByRole('link', { name: /Comet/ })).toHaveProperty('pathname', '/orbit/somewhere');
    expect(document.body.textContent).toContain(shows);
  });
`
      : ''
  }});

function mount(view: Type<unknown>, link?: string${usual ? ', { isUsual = false } = {}' : ''}) {
  const ${variable} = ${item}Mother.build({
    ...${changes('Comet', 1)},
    ${usual ? `...(isUsual && { status: '${usual.value}' }),` : ''}
    ${shown ? `${shown.name}: { amount: 120, currency: 'EUR' },` : ''}
    ${text ? `${text.name}: '2026-03-09T12:00:00Z',` : ''}
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('${item}', () => ${variable})];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
`;
}
