/** Leaves out the rules that fit nothing in the template of a component. */

/** @returns the styles without selectors whose elements, classes or attributes aren't there */
export function withoutUnused(styles, template) {
  return blocksOf(styles)
    .map((block) => {
      if (block.body === undefined) return block.text;
      const { body } = block;
      const [, note, head] = /^((?:\/\*[\s\S]*?\*\/\s*)*)([\s\S]*)$/.exec(
        block.head,
      );
      if (head.startsWith('@keyframes') || head.startsWith('@font-face')) {
        return `${head} {${body}}`;
      }
      if (head.startsWith('@')) {
        const inside = withoutUnused(body, template);
        return inside.trim() ? `${head} {\n${inside}\n}` : '';
      }
      const kept = splitSelectors(head).filter((one) => fits(one, template));
      if (!kept.length) return '';
      const inside = body.includes('{') ? withoutUnused(body, template) : body;
      return `${note}${kept.join(', ')} {${inside}}`;
    })
    .filter(Boolean)
    .join('\n');
}

/** Rules with their body, and what stands between them. */
function blocksOf(styles) {
  const blocks = [];
  let start = 0;
  let index = 0;
  while (index < styles.length) {
    if (styles.startsWith('/*', index)) {
      index = styles.indexOf('*/', index) + 2;
      continue;
    }
    if (styles[index] === ';') {
      blocks.push({ text: styles.slice(start, index + 1).trim() });
      start = ++index;
      continue;
    }
    if (styles[index] !== '{') {
      index++;
      continue;
    }
    const open = index;
    let depth = 0;
    do {
      if (styles[index] === '{') depth++;
      if (styles[index] === '}') depth--;
      index++;
    } while (depth && index < styles.length);
    blocks.push({
      head: styles.slice(start, open).trim(),
      body: styles.slice(open + 1, index - 1),
    });
    start = index;
  }
  const rest = styles.slice(start).trim();
  return rest ? [...blocks, { text: rest }] : blocks;
}

function splitSelectors(head) {
  const parts = [''];
  let depth = 0;
  for (const char of head) {
    if (char === '(' || char === '[') depth++;
    if (char === ')' || char === ']') depth--;
    if (char === ',' && !depth) parts.push('');
    else parts[parts.length - 1] += char;
  }
  return parts.map((part) => part.trim());
}

function fits(selector, template) {
  // What a component says about itself is in its host bindings.
  const own = selector
    .replace(/:host(-context)?(\([^)]*\))?/g, '')
    .replace(/::?[\w-]+(\((?:[^()]|\([^()]*\))*\))?/g, '');
  const attributes = [...own.matchAll(/\[([\w-]+)/g)].map(([, name]) => name);
  const bare = own.replace(/\[[^\]]*\]/g, '');
  const classes = [...bare.matchAll(/\.([\w-]+)/g)].map(([, name]) => name);
  const tags = [...bare.replace(/\.[\w-]+/g, '').matchAll(/[a-z][\w-]*/g)].map(
    ([name]) => name,
  );
  return (
    attributes.every(
      (name) => template.includes(name) || isFromDirective(name, template),
    ) &&
    tags.every((name) => new RegExp(`<${name}[\\s/>]`).test(template)) &&
    (/\[class\]=|\[ngClass\]/.test(template) ||
      classes.every((name) =>
        new RegExp(
          `class="[^"]*\\b${name}(?![\\w-])[^"]*"|\\[class\\.${name}\\]|animate\\.\\w+="[^"]*${name}`,
        ).test(template),
      ))
  );
}

/** Directives say on their element what is chosen or going on: `aria-pressed`, `data-state`. */
const isFromDirective = (name, template) =>
  /^(aria|data)-/.test(name) &&
  /[\s[](interaction|core|ds)[A-Z]\w*/.test(template);
