/** Turns parts into files: finds the imports, and splits off long templates and styles. */
import { importPathOf } from '../../libraries/config-files.mjs';
import { pascal, slug } from '../names.mjs';
import { withoutUnused } from './styles.mjs';
import { declarationsIn, symbolsOf } from './symbols.mjs';

const OUTSIDE = {
  '@angular/common': ['NgTemplateOutlet', 'isPlatformBrowser'],
  '@angular/core': [
    'ApplicationRef',
    'Component',
    'DOCUMENT',
    'DestroyRef',
    'Directive',
    'ElementRef',
    'EnvironmentProviders',
    'InjectionToken',
    'PLATFORM_ID',
    'Resource',
    'ResourceRef',
    'Service',
    'Signal',
    'TemplateRef',
    'Type',
    'WritableSignal',
    'afterNextRender',
    'booleanAttribute',
    'computed',
    'effect',
    'inject',
    'input',
    'inputBinding',
    'linkedSignal',
    'makeEnvironmentProviders',
    'model',
    'output',
    'outputBinding',
    'provideEnvironmentInitializer',
    'resource',
    'signal',
    'twoWayBinding',
    'untracked',
    'viewChild',
  ],
  '@angular/core/testing': ['TestBed'],
  '@angular/router': [
    'ActivatedRoute',
    'Params',
    'Router',
    'RouterLink',
    'Routes',
    'convertToParamMap',
    'provideRouter',
    'withComponentInputBinding',
  ],
  '@angular/core/rxjs-interop': ['toSignal'],
  '@angular/router/testing': ['RouterTestingHarness'],
  rxjs: ['of'],
  '@testing-library/dom': ['fireEvent', 'screen', 'within'],
  '@testing-library/user-event': ['userEvent'],
};
/** Names that also are ordinary words, so they only count when they are called. */
const isWord = (name) =>
  /^[a-z]+$/.test(name) && !/^(screen|routes)$/.test(name);

/** Where the pipes of templates come from, besides the titles of entities. */
const PIPES = 'core/localization/ui';

/**
 * One component, with its template and styles.
 *
 * @param part.name class name; its file is named after it
 * @param part.before types and constants above the class
 * @param part.members the body of the class
 */
export function component(part) {
  return { kind: 'component', folder: true, ...part };
}

/** Functions, types or a service: `code` as it is, without its imports. */
export function plain(name, code, options = {}) {
  return { kind: 'plain', name, code, ...options };
}

/** The tests of the part with the same name. */
export function spec(name, code, options = {}) {
  return { kind: 'spec', name, code, ...options };
}

/** Every file of a library, from its parts. */
export function library({ plan, path, prefix, parts, testing = [] }) {
  const planned = plan.get(path);
  const folders = new Set(
    parts.filter(({ folder }) => folder).map(({ name }) => slug(kebab(name))),
  );
  const local = new Map();
  const localSelectors = [];
  const localPipes = [];
  const files = {};
  const fileOf = (part) => {
    const base = kebab(part.name);
    const folder = folders.has(base) ? `${base}/` : '';
    return `lib/${folder}${base}${part.kind === 'spec' ? '.spec' : ''}`;
  };
  for (const part of parts) {
    if (part.kind === 'spec') continue;
    const code = part.kind === 'component' ? (part.before ?? '') : part.code;
    for (const name of declaredIn(code, true)) local.set(name, fileOf(part));
    if (part.kind === 'component') {
      local.set(part.name, fileOf(part));
      localSelectors.push({
        name: part.name,
        selector: selectorOf(part, prefix),
      });
    } else {
      for (const [name, { selector, pipe }] of declarationsIn(code)) {
        if (selector) localSelectors.push({ name, selector });
        if (pipe) localPipes.push([pipe, name]);
      }
    }
  }
  const allowed = [
    ...planned.imports,
    ...[...plan.keys()].filter((one) => /^(toolkit|design-system)\//.test(one)),
  ];
  const context = {
    local,
    localSelectors,
    localPipes,
    allowed,
    prefix,
    path,
    fileOf,
  };

  for (const part of parts) {
    const file = fileOf(part);
    if (files[`${file}.ts`]) throw new Error(`${path}: two parts are ${file}`);
    if (part.kind === 'component') writeComponent(part, file, context, files);
    else {
      // A kind of thing wins over the platform: `marketMother` is in both.
      const extra =
        part.kind === 'spec'
          ? [...testing].sort(
              (a, b) =>
                b.startsWith('entities/') - a.startsWith('entities/'),
            )
          : [];
      files[`${file}.ts`] = withImports(
        part.code,
        file,
        { ...context, allowed: [...allowed, ...extra] },
        part.from,
      );
    }
  }
  // Only what others need: helpers stay inside.
  files['index.ts'] =
    parts
      .filter(
        ({ kind, isPrivate, types }) =>
          kind !== 'spec' && (!isPrivate || types),
      )
      .map((part) =>
        part.types
          ? `export type { ${part.types.join(', ')} } from './${fileOf(part)}';`
          : `export * from './${fileOf(part)}';`,
      )
      .join('\n') + '\n';
  return files;
}

export const kebab = (name) =>
  /^[A-Z]/.test(name)
    ? name
        .replace(/([a-z\d])([A-Z])/g, '$1-$2')
        .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
        .toLowerCase()
    : name;

export const selectorOf = ({ name, selector }, prefix) =>
  selector ?? `${prefix}-${kebab(name)}`;

function writeComponent(part, file, context, files) {
  const { name, doc, template, before = '', members = '' } = part;
  const styles = withoutUnused(part.styles ?? '', template);
  const base = file.slice(file.lastIndexOf('/') + 1);
  const { used, homes } = usedInTemplate(template, context);
  const isShort =
    template.trim().split('\n').length <= 14 && !template.includes('`');
  const isPlain = styles.trim().split('\n').length <= 12;
  if (!isShort) files[`${file}.html`] = template;
  if (styles.trim() && !isPlain) files[`${file}.scss`] = styles;
  const options = [
    `selector: '${selectorOf(part, context.prefix)}'`,
    used.length && `imports: [${used.sort().join(', ')}]`,
    part.providers && `providers: [${part.providers}]`,
    isShort ? `template: \`${template}\`` : `templateUrl: './${base}.html'`,
    styles.trim() &&
      (isPlain ? `styles: \`${styles}\`` : `styleUrl: './${base}.scss'`),
    part.host && `host: ${part.host}`,
  ].filter(Boolean);
  const body = `${doc ? comment(doc) : ''}@Component({ ${options.join(', ')} })
export class ${name} {
${members}
}`;
  files[`${file}.ts`] = withImports(
    `${before}\n\n${body}`,
    file,
    context,
    { ...homes, ...part.from },
    used,
    name,
  );
}

export function comment(text) {
  if (text.length <= 72 && !text.includes('\n')) return `/** ${text} */\n`;
  const lines = text.split('\n').flatMap((line) => wrap(line, 76));
  return `/**\n${lines.map((line) => ` * ${line}`.trimEnd()).join('\n')}\n */\n`;
}

function wrap(text, width) {
  const lines = [''];
  for (const word of text.split(' ')) {
    const last = lines[lines.length - 1];
    if (last && last.length + word.length >= width) lines.push(word);
    else lines[lines.length - 1] = last ? `${last} ${word}` : word;
  }
  return lines;
}

/** Everything in a template that somebody has to declare, and where it lives: two libraries may use a name. */
function usedInTemplate(template, { localSelectors, localPipes, allowed }) {
  const tags = new Map();
  for (const [, tag, attributes] of template.matchAll(
    /<([a-z][\w-]*)((?:\s+[^\s=>]+(?:="[^"]*")?)*)\s*\/?>/g,
  )) {
    const names = [...attributes.matchAll(/(?:^|\s)[[(*]*([\w-]+)/g)].map(
      ([, name]) => name,
    );
    tags.set(tag, new Set([...(tags.get(tag) ?? []), ...names]));
  }
  const matches = (selector) =>
    selector.split(',').some((one) => {
      const [, tag] = /^\s*([\w-]*)/.exec(one);
      const attributes = [...one.matchAll(/\[(\w+)\]/g)].map(
        ([, name]) => name,
      );
      const candidates = tag ? [tags.get(tag)] : [...tags.values()];
      return candidates.some(
        (all) => all && attributes.every((name) => all.has(name)),
      );
    });
  const used = new Set();
  const homes = {};
  for (const { name, selector } of localSelectors) {
    if (matches(selector)) used.add(name);
  }
  const libraries = allowed.filter((path) =>
    /\/ui$|^(design-system|interactions)\//.test(path),
  );
  for (const path of libraries) {
    for (const { name, selector } of symbolsOf(path).selectors) {
      if (!matches(selector) || used.has(name)) continue;
      used.add(name);
      homes[name] = path;
    }
  }
  const pipes = new Map(
    allowed
      .filter(
        (path) => path === PIPES || /^(?!core|design-system).*\/ui$/.test(path),
      )
      .flatMap((path) => [...symbolsOf(path).pipes])
      .concat(localPipes),
  );
  for (const [, name] of template.matchAll(/[^|]\|\s*(\w+)/g)) {
    if (pipes.has(name)) used.add(pipes.get(name));
  }
  if (/\[?routerLink\b/.test(template)) used.add('RouterLink');
  if (/ngTemplateOutlet/.test(template)) used.add('NgTemplateOutlet');
  return { used: [...used], homes };
}

/** Writes the import statements above code. */
function withImports(code, file, context, from = {}, declared = [], own) {
  const bare = withoutTexts(code);
  const mine = new Set([...declaredIn(bare), own]);
  const wanted = new Map();
  const add = (module, name) => {
    if (!wanted.has(module)) wanted.set(module, new Set());
    wanted.get(module).add(name);
  };
  const names = new Set(declared);
  // Not what comes after a dot, unless it is spread, and no names of properties.
  for (const [name] of bare.matchAll(
    /(?<![\w$])(?<!(?<!\.\.)\.)[A-Za-z_]\w*\b(?!:)/g,
  ))
    names.add(name);
  const isMeant = (name) =>
    declared.includes(name) ||
    /^[A-Z]/.test(name) ||
    (!isWord(name) &&
      !new RegExp(
        `\\b(?:const|let|readonly|protected|private) ${name}\\b`,
      ).test(bare)) ||
    // A method of the same name is no call.
    new RegExp(
      `(?<![\\w$])(?<!(?<!\\.\\.)\\.)(?<!\\b(?:protected|private|async|override) )${name}(?:<(?:\\{[^{}()]*\\}|[^;(){}])*>)?(?:\\(|\\.required)`,
    ).test(bare);

  for (const name of names) {
    if (mine.has(name) && !declared.includes(name)) continue;
    if (Object.hasOwn(from, name)) {
      add(
        from[name].startsWith('@') ? from[name] : importPathOf(from[name]),
        name,
      );
      continue;
    }
    if (context.local.has(name)) {
      const target = context.local.get(name);
      if (target !== file) add(relative(file, target), name);
      continue;
    }
    const outside = Object.keys(OUTSIDE).find((one) =>
      OUTSIDE[one].includes(name),
    );
    if (outside) {
      if (isMeant(name)) add(outside, name);
      continue;
    }
    const at = context.allowed.find((path) => symbolsOf(path).names.has(name));
    if (at && isMeant(name)) add(importPathOf(at), name);
  }
  const order = (module) =>
    module.startsWith('.') ? 2 : module.startsWith('@marketplace') ? 1 : 0;
  const statements = [...wanted]
    .sort(([a], [b]) => order(a) - order(b) || (a < b ? -1 : 1))
    .map(
      ([module, names]) =>
        `import { ${[...names].sort(byName).join(', ')} } from '${module}';`,
    );
  // A line with only spaces is where something was left out.
  return `${statements.join('\n')}\n\n${code.trim()}\n`.replace(
    /^[ \t]+\n/gm,
    '',
  );
}

const byName = (a, b) => (a < b ? -1 : 1);

function relative(from, to) {
  const up = from.split('/').length - 2;
  return `${up ? '../'.repeat(up) : './'}${to.slice('lib/'.length)}`;
}

function declaredIn(code, exportedOnly = false) {
  const start = exportedOnly ? 'export ' : '(?:export )?';
  return [
    ...code.matchAll(
      new RegExp(
        `^${start}(?:abstract )?(?:async )?(?:class|function|const|interface|type) (\\w+)`,
        'gm',
      ),
    ),
  ].map(([, name]) => name);
}

/** Without comments and texts, but with what is inside `\${}`. */
function withoutTexts(code) {
  let result = '';
  let index = 0;
  const skipText = (quote) => {
    index++;
    while (index < code.length && code[index] !== quote) {
      if (code[index] === '\\') index++;
      else if (quote === '`' && code.startsWith('${', index)) {
        index += 2;
        result += ' (';
        walk('}');
        result += ') ';
      }
      index++;
    }
  };
  const walk = (until) => {
    let depth = 0;
    for (; index < code.length; index++) {
      const char = code[index];
      if (until && char === '{') depth++;
      if (until && char === until && depth-- === 0) return;
      if (code.startsWith('//', index)) {
        index = code.indexOf('\n', index);
        if (index < 0) return;
        result += '\n';
      } else if (code.startsWith('/*', index)) {
        index = code.indexOf('*/', index) + 1;
      } else if (char === "'" || char === '"' || char === '`') {
        result += ' ';
        skipText(char);
        result += "''";
      } else result += char;
    }
  };
  walk();
  return result;
}

export { declarationsIn, pascal };
