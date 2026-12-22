import { format } from 'prettier';
import { importsFor, partsIn, slugOf, withHelpers } from './code.mjs';

/** With more lines, a template or its styles get a file of their own. */
const LONG = 24;

/** What `value` holds where it isn't the value of the attribute. */
const READS = {
  range: ['RangeFilter', '{}', 'readRange'],
  chosen: ['readonly string[]', '[]', 'readChosen'],
  chosenOrFlag: ['readonly string[] | true', '[]', 'readChosenOrFlag'],
  flag: ['boolean', 'false', '(value) => value === true'],
  answer: [
    'boolean | undefined',
    'undefined',
    "(value) => (typeof value === 'boolean' ? value : undefined)",
  ],
  draft: ['Partial<AttributeDefinition>', '{}', 'readDraft'],
};

const DOCS = {
  display: 'on the page of a listing',
  'card-label': 'on a card, where there is room for a few letters',
  filter: 'beside the search results',
  'form-input': 'in the sell form',
  'comparison-cell': 'next to other listings',
  'table-cell': 'in a table, one line high',
  settings: 'in the studio, where a market sets up its catalog',
};

/** The files of one component: `{ path: code }`. */
export async function writeComponent(field, surface) {
  const folder = `lib/${field.slug}-${surface.slug}`;
  const file = `${field.slug}-${surface.slug}`;
  const {
    template,
    styles = '',
    members,
    host,
    helpers = '',
  } = parts(field, surface);
  const files = {};
  const metadata = [`selector: 'field-${file}'`];
  const pipes = pipesIn(field, template);
  const own = Object.entries(field.parts)
    .filter(([tag]) => new RegExp(`<${tag}[\\s>/]`).test(template))
    .map(([, part]) => part);
  const imports = [
    ...partsIn(template),
    ...pipes.map(pipeClass),
    ...own.map(([name]) => name),
  ].sort();
  if (imports.length) metadata.push(`imports: [${imports.join(', ')}]`);
  if (await isLong(template, 'angular')) {
    files[`${folder}/${file}.html`] = template;
    metadata.push(`templateUrl: './${file}.html'`);
  } else {
    metadata.push(`template: \`\n${template.trim()}\n\``);
  }
  if (await isLong(styles, 'scss')) {
    files[`${folder}/${file}.scss`] = styles;
    metadata.push(`styleUrl: './${file}.scss'`);
  } else if (styles.trim()) {
    metadata.push(`styles: \`${styles}\``);
  }
  if (host) metadata.push(`host: ${host}`);

  const doc = surface.doc ?? `${field.label} ${DOCS[surface.slug]}.`;
  const code = withHelpers(`/** ${doc} */
@Component({ ${metadata.join(', ')} })
export class ${field.pascal}${surface.pascal} {
${members}
}
${helpers}`);
  const neighbors = {
    [`../${field.slug}`]: field.exports,
    ...Object.fromEntries(
      pipes.map((pipe) => [`../${slugOf(pipe)}-pipe`, [pipeClass(pipe)]]),
    ),
    ...Object.fromEntries(own.map(([name, file]) => [file, [name]])),
  };
  if (/\bFilterValue\b/.test(code)) {
    neighbors['@marketplace/core/catalog/util'] = ['FilterValue'];
  }
  files[`${folder}/${file}.ts`] =
    `${importsFor(code, neighbors, partsIn(template))}\n\n${code}`;
  return files;
}

async function isLong(code, parser) {
  if (!code.trim()) return false;
  const tidy = await format(code, { parser, singleQuote: true });
  return tidy.trim().split('\n').length > LONG;
}

const pipeClass = (name) => `${name[0].toUpperCase()}${name.slice(1)}Pipe`;

function pipesIn({ pipes }, template) {
  return Object.keys(pipes).filter((name) =>
    new RegExp(`\\|\\s*${name}\\b`).test(template),
  );
}

/** Writes a value as text. Like the pipes in `core/localization`, it follows the market. */
export function pipeOf(field, name) {
  const {
    takes = '',
    code,
    doc,
    from = `${field.type} | undefined`,
    helpers = '',
  } = field.pipes[name];
  const body =
    withHelpers(`/** ${doc ?? `\`{{ value() | ${name} }}\`, and nothing without a value.`} */
@Pipe({ name: '${name}', pure: false })
export class ${pipeClass(name)} implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: ${from}${takes && `, ${takes}`}): string {
    if (value === undefined) return '';
    ${code}
  }
}
${helpers}`);
  return `${importsFor(body, { [`./${field.slug}`]: field.exports })}\n\n${body}`;
}

function parts(field, surface) {
  let { template, members = '', styles = '' } = surface;
  if (surface.slug === 'table-cell' && field.numeric) {
    styles += `
      :host { display: block; text-align: end; white-space: nowrap; font-variant-numeric: tabular-nums; }`;
  } else if (surface.slug === 'comparison-cell' && field.numeric) {
    styles += `
      :host { font-variant-numeric: tabular-nums; }`;
  }

  const [type, start, transform] = READS[surface.reads] ?? [
    `${field.type} | undefined`,
    'undefined',
    field.read,
  ];
  const lines = [
    'readonly attribute = input.required<AttributeDefinition>();',
    `readonly value = input<${type}, unknown>(${start}, { transform: ${transform} });`,
  ];
  if (surface.slug === 'settings') {
    lines.push('readonly valueChange = output<AttributeDefinition>();');
  } else if (surface.slug === 'filter') {
    lines.push('readonly valueChange = output<FilterValue | undefined>();');
  } else if (surface.slug === 'form-input') {
    lines.push(`readonly valueChange = output<${type}>();`);
  }
  lines.push('');
  if (/this\.texts\b/.test(members)) {
    lines.push('private readonly texts = inject(Texts);');
  }
  if (/this\.market\b/.test(members)) {
    lines.push('private readonly market = inject(MarketStore);');
  }
  return {
    ...surface,
    template,
    styles,
    members: `${lines.join('\n')}\n${members}`,
  };
}
