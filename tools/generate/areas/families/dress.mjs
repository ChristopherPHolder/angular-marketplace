/** What every family adds to its designs: a heading, the rows, options and tests. */
import { slug } from '../../names.mjs';
import { text } from '../options.mjs';

export const WITH_HEADING = `:host { display: block; container-type: inline-size; }
h2 { margin: 0 0 calc(var(--space) * 4); font: 600 1.375rem / 1.3 var(--font-heading); text-wrap: balance; }
.intro { max-inline-size: 60ch; margin: 0 0 calc(var(--space) * 4); color: var(--color-text-muted); }`;

/** Lists without bullets, and texts without their usual space. */
export const PLAIN_LIST = `ul, ol { margin: 0; padding: 0; list-style: none; }`;
export const BOX = `padding: calc(var(--space) * 5); border: 1px solid var(--color-border); border-radius: var(--radius); background: var(--color-surface);`;
export const boxes = (least = '15rem') =>
  `display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, ${least}), 1fr)); gap: calc(var(--space) * 4);`;
export const MUTED = 'color: var(--color-text-muted);';
export const SMALL_HEADING = `h3 { margin: 0 0 calc(var(--space) * 2); font: 600 1.0625rem / 1.3 var(--font-heading); }`;

/**
 * A family: how it is written, and what the catalog has to ask about for it.
 * Every content may say `whenEmpty`, see `widgetLibrary()`.
 */
export const family =
  (write, attributesOf = () => []) =>
  (say) =>
    Object.assign((at) => ({ whenEmpty: say.whenEmpty, ...write(at, say) }), {
      attributes: attributesOf(say),
    });

/**
 * @param say what the content says: { title, intro, doc }
 * @param feed from `rowsFrom()`, or the part of it a family has
 * @param more.isEmpty when there is nothing to show, instead of what the feed says
 * @param more.headless designs without room for a heading
 */
export function dress(at, say, feed, more) {
  const {
    headless = [],
    options = [],
    inputs = [],
    members,
    isEmpty,
    ...rest
  } = more;
  const names = headless.map(slug);
  const heading = `<h2>{{ options.title | text }}</h2>${
    say.intro ? `\n<p class="intro">{{ '${say.intro}' | text }}</p>` : ''
  }`;
  const base = feed.base ?? {};
  return {
    ...base,
    resources: (base.resources ?? []).map((one, index) =>
      index === 0 && isEmpty ? { ...one, isEmpty } : one,
    ),
    doc: say.doc,
    options: [
      text('title', 'Heading', say.title),
      ...(feed.options ?? []),
      ...options,
    ],
    parts: feed.parts ?? [],
    above: names.length
      ? `@if (${names.map((name) => `design !== '${name}'`).join(' && ')}) {
  ${heading}
}`
      : heading,
    styles: WITH_HEADING,
    inputs: [...(base.inputs ?? []), ...(feed.inputs ?? []), ...inputs],
    members: [feed.members, members].filter(Boolean).join('\n'),
    proof: feed.proof,
    ...rest,
    testing: [...(base.testing ?? []), ...(more.testing ?? [])],
  };
}
