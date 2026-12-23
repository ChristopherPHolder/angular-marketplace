/** What a library exports, so generated code never lists its imports by hand. */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const libs = fileURLToPath(new URL('../../../libs', import.meta.url));
const known = new Map();
let generated = () => undefined;

/** Area libraries are read from what was just written, not from the disk. */
export function readGeneratedWith(read) {
  generated = read;
}

/**
 * @returns names of classes, functions, constants and types, and what its
 * components, directives and pipes react to in a template
 */
export function symbolsOf(path) {
  if (!known.has(path)) known.set(path, readLibrary(path));
  return known.get(path);
}

function readLibrary(path) {
  const files = generated(path);
  const read = (file) => {
    if (files) return files[file];
    const full = join(libs, path, 'src', file);
    return existsSync(full) ? readFileSync(full, 'utf8') : undefined;
  };
  const symbols = {
    names: new Set(),
    selectors: [],
    pipes: new Map(),
    code: '',
  };
  const follow = (file, only) => {
    const code = read(file);
    if (code === undefined) return;
    symbols.code += code;
    for (const [, name] of code.matchAll(
      /^export (?:abstract )?(?:default )?(?:async )?(?:class|function|const|interface|type|enum) (\w+)/gm,
    )) {
      if (!only || only.includes(name)) symbols.names.add(name);
    }
    for (const [name, selector] of declarationsIn(code)) {
      if (only && !only.includes(name)) continue;
      if (selector.pipe) symbols.pipes.set(selector.pipe, name);
      else symbols.selectors.push({ name, selector: selector.selector });
    }
    for (const [, target] of code.matchAll(/^export \* from '(\.[^']+)'/gm)) {
      follow(resolve(file, target));
    }
    for (const [, list, target] of code.matchAll(
      /^export (?:type )?\{([^}]+)\} from '(\.[^']+)'/gm,
    )) {
      follow(
        resolve(file, target),
        list.split(',').map((one) => one.replace(/^\s*(type )?/, '').trim()),
      );
    }
  };
  follow('index.ts');
  return symbols;
}

const resolve = (file, target) =>
  `${normalize(join(dirname(file), target)).replaceAll('\\', '/')}.ts`;

/** The components, directives and pipes written in a file. */
export function declarationsIn(code) {
  return [
    ...code.matchAll(
      /@(?:Component|Directive|Pipe)\(\{([\s\S]*?)\}\)\s*export (?:abstract )?class (\w+)/g,
    ),
  ].flatMap(([, options, name]) => {
    const pipe = /^\s*name: '(\w+)'/m.exec(options)?.[1];
    if (pipe) return [[name, { pipe }]];
    const selector = /selector:\s*(['"`])([\s\S]*?)\1/.exec(options)?.[2];
    return selector ? [[name, { selector }]] : [];
  });
}
