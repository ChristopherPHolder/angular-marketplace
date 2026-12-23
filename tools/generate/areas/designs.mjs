/** How a widget looks: drawn in place when there is one way, or by a component for each when a market can choose. */
import { pascal, slug } from '../names.mjs';
import { component, kebab } from './code.mjs';

/** More designs than this load one by one, when they are drawn. */
const TOGETHER = 3;

const codeOf = ({ template = '', members = '', host = '' }) =>
  `${template}${members}${host}`;
const mentions = (code, name) => new RegExp(`\\b${name}\\b`).test(code);
const joined = (...parts) => parts.filter(Boolean).join('\n');
const membersIn = (code = '') =>
  [
    ...code.matchAll(
      /^ {2}(?:(?:private|protected|readonly|async|override) )*(\w+)(?= = |: |\(|<|;)/gm,
    ),
  ].map(([, name]) => name);

/**
 * @param at { prefix, name, designs }
 * @param make the widget, with `designs`, `inputs`, `outputs`, `members` and `styles`
 * @returns what the widget draws in its `template`, and more `members`, `styles`, `before`
 *   and `parts` for it
 */
export function drawDesigns(
  at,
  make,
  { inputs, outputs, optionsName, skeletonTag },
) {
  const [only, ...others] = at.designs;
  const drawnIn = (design) => {
    const drawn = make.designs[design];
    if (!drawn) throw new Error(`${at.path}: no design "${design}"`);
    return drawn;
  };
  if (!others.length) {
    const inPlace = drawInPlace(drawnIn(only), make, { inputs, outputs });
    if (inPlace) return { ...inPlace, parts: [] };
  }
  const arranged = drawOnce(at.designs, drawnIn);
  if (arranged) {
    const { template } = drawInPlace({ template: arranged.template }, make, {
      inputs,
      outputs,
    });
    return { ...arranged, template, parts: [] };
  }
  // What only arranges things needs no component for it.
  const parts = at.designs.map((design) =>
    drawnIn(design).isArrangement
      ? {
          design,
          tag: drawInPlace(drawnIn(design), make, { inputs, outputs }).template,
        }
      : designPart(at, drawnIn(design), others.length ? design : 'view', {
          inputs,
          outputs,
          optionsName,
        }),
  );
  const isSplit = parts.filter(({ part }) => part).length > TOGETHER;
  const draw = ({ tag }) =>
    isSplit
      ? `@defer (on immediate; hydrate on viewport) {
        ${tag}
      } @placeholder {
        ${skeletonTag}
      }`
      : tag;
  const [first, ...rest] = parts;
  return {
    template: rest.length
      ? `@switch (design) {
    ${rest.map((one) => `@case ('${slug(one.design)}') { ${draw(one)} }`).join('\n    ')}
    @default { ${draw(first)} }
  }`
      : first.tag,
    parts: parts.map(({ part }) => part).filter(Boolean),
  };
}

const LIKE = / like="([\w-]+)"/;

/** Designs that only differ in their arrangement are one tag that is told which. */
function drawOnce(designs, drawnIn) {
  const all = designs.map((design) => ({ design, ...drawnIn(design) }));
  const [{ template }] = all;
  if (!all.every(({ isArrangement }) => isArrangement)) return undefined;
  // Being even only means something to a grid, so it can always say so.
  const rest = (code) => code.replace(LIKE, '').replace(' even ', ' ');
  const isEven = all.some(({ template }) => template.includes(' even '));
  if (all.some((one) => rest(one.template) !== rest(template)))
    return undefined;
  const likes = all.map((one) => ({
    design: slug(one.design),
    like: LIKE.exec(one.template)?.[1] ?? 'grid',
  }));
  const [first, second, third] = likes;
  return {
    template: rest(template).replace(
      /^<[\w-]+/,
      (tag) => `${tag} [like]="like"${isEven ? ' even' : ''}`,
    ),
    before: third
      ? `/** The arrangement of each design. */
const LIKE: Readonly<Record<string, ArrangementName>> = { ${likes.map(({ design, like }) => `'${design}': '${like}'`).join(', ')} };`
      : undefined,
    members: `  protected readonly like = ${
      third
        ? 'LIKE[this.design]'
        : `this.design === '${second.design}' ? '${second.like}' : '${first.like}'`
    };`,
  };
}

/** A component that only draws: everything it knows, the widget tells it. */
function designPart(at, drawn, design, { inputs, outputs, optionsName }) {
  const code = codeOf(drawn);
  const usesOptions = /\boptions\(\)/.test(code);
  const ownInputs = inputs.filter(({ name }) => mentions(code, name));
  const ownOutputs = outputs.filter(({ name }) => mentions(code, name));
  const own = [
    usesOptions && `  readonly options = input.required<${optionsName}>();`,
    ...ownInputs.map(
      ({ name, type }) => `  readonly ${name} = input.required<${type}>();`,
    ),
    ...ownOutputs.map(
      ({ name, type = 'void' }) => `  readonly ${name} = output<${type}>();`,
    ),
  ];
  const name = `${at.name}${pascal(design)}`;
  const attributes = [
    usesOptions && '[options]="options"',
    ...ownInputs.map(({ name, value }) => `[${name}]="${value}"`),
    ...ownOutputs.map(({ name, call }) => `(${name})="${call}"`),
  ];
  return {
    design,
    tag: `<${[`${at.prefix}-${kebab(name)}`, ...attributes].filter(Boolean).join(' ')} />`,
    part: component({
      ...drawn,
      name,
      members: [joined(...own), drawn.members].filter(Boolean).join('\n\n'),
      isPrivate: true,
    }),
  };
}

/**
 * The only design as a part of the widget itself. Not when it calculates with
 * something that is only there once it is loaded: that is what inputs are for.
 */
function drawInPlace(drawn, make, { inputs, outputs }) {
  const code = codeOf(drawn);
  const known = membersIn(make.members);
  if (drawn.host || membersIn(drawn.members).some((one) => known.includes(one)))
    return undefined;
  if (outputs.some(({ name }) => mentions(drawn.members ?? '', name)))
    return undefined;

  const values = inputs
    .filter(({ name }) => mentions(code, name))
    .map(({ name, value }) => ({
      name,
      value,
      isOwn: /^(options|metric)\.[\w.]+$|^\w+$/.test(value) && value !== 'at',
      isCall: /^\w+\(\)$/.test(value),
    }));
  let { members = '' } = drawn;
  const more = [];
  for (const { name, value, isOwn, isCall } of values) {
    const asked = new RegExp(`\\bthis\\.${name}\\(\\)`, 'g');
    if (!asked.test(members)) continue;
    const list = /^(\w+)\.value\(\)\.items$/.exec(value);
    if (list) {
      const found = pluralOf(list[1], known);
      more.push(
        `  protected readonly ${found} = computed(() => (this.${list[1]}.hasValue() ? (this.${list[1]}.value()?.items ?? []) : []));`,
      );
      members = members.replace(asked, `this.${found}()`);
    } else if (isOwn || isCall) {
      members = members.replace(asked, `this.${value}`);
    } else return undefined;
  }
  members = members.replaceAll('this.options()', 'this.options');

  let { template } = drawn;
  // All at once, or a value would be taken for the name of another one.
  const names = values.map(({ name }) => name).join('|');
  if (names) {
    template = template.replace(
      new RegExp(`(?<![.\\w-])(${names})\\(\\)`, 'g'),
      (_, asked) => {
        const { value } = values.find(({ name }) => name === asked);
        return /[ ?]/.test(value) ? `(${value})` : value;
      },
    );
  }
  template = template.replace(/(?<![.\w-])options\(\)/g, 'options');
  for (const { name, call } of outputs) {
    template = withoutEmitter(template, name, call);
  }
  return placed({ ...drawn, template, members: joined(...more, members) });
}

const pluralOf = (resource, known) =>
  known.includes('shown') ? `${resource}Shown` : 'shown';

/** `picked.emit(one.id)` with the call `pick($event)` is `pick(one.id)`. */
function withoutEmitter(template, name, call) {
  const start = `${name}.emit(`;
  let from = template.indexOf(start);
  while (from >= 0) {
    let end = from + start.length;
    for (let depth = 1; depth; end++) {
      if (template[end] === '(') depth++;
      if (template[end] === ')') depth--;
    }
    const value = template.slice(from + start.length, end - 1);
    template =
      template.slice(0, from) +
      call.replaceAll('$event', () => value) +
      template.slice(end);
    from = template.indexOf(start, from + 1);
  }
  return template;
}

/** What a design says about `:host` is about the box it is drawn in: the widget has more than that. */
function placed({ template, styles = '', ...drawn }) {
  const isPlain = (rules) => /^\s*display: block;\s*$/.test(rules);
  const own = styles.replace(/^:host \{([^}]*)\}\n?/m, (all, rules) =>
    isPlain(rules) ? '' : all,
  );
  if (!own.includes(':host')) return { ...drawn, template, styles: own };
  const tag = /(^|[\s,}])div\b/m.test(own) ? 'section' : 'div';
  return {
    ...drawn,
    template: `<${tag} class="view">
  ${template}
</${tag}>`,
    styles: own
      .replace(/:host\(([^)]*)\)/g, '.view$1')
      .replaceAll(':host', '.view'),
  };
}

/** Tests are written for all designs of a family. These are left for the ones there are. */
export function testsFor(tests, designs) {
  const known = designs.map(slug);
  const isSingle = known.length === 1;
  return tests.flatMap((test) => {
    const each = /it\.each\((\[[^\]]*\])\)\(/.exec(test);
    const isAboutDesigns = each && /async \((?:design)\)/.test(test);
    let code = test;
    if (isAboutDesigns) {
      const left = [...each[1].matchAll(/['"]([\w-]+)['"]/g)]
        .map(([, name]) => name)
        .filter((name) => known.includes(name));
      if (!left.length) return [];
      if (isSingle) {
        code = code
          .replace(each[0], 'it(')
          .replace(/ as “%s”/, '')
          .replace('async (design)', 'async ()')
          .replace(/\{ design \}/g, '')
          .replace(/\{ design, /g, '{ ');
      } else {
        code = code.replace(
          each[1],
          `[${left.map((name) => `'${name}'`).join(', ')}]`,
        );
      }
    }
    const asked = [...code.matchAll(/design: '([\w-]+)'/g)].map(
      ([, name]) => name,
    );
    if (asked.some((name) => !known.includes(name))) return [];
    if (isSingle) {
      code = code
        .replace(/\{ design: '[\w-]+' \}/g, '')
        .replace(/design: '[\w-]+', /g, '');
    }
    return [code];
  });
}
