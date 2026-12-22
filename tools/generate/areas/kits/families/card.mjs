/** Somebody or something behind a listing, introduced in a few words of their own. */
import { BOX, MUTED, dress, family } from '../../families/dress.mjs';
import { attributesOf, rowsFrom } from '../../families/rows.mjs';
import { quote } from '../../options.mjs';

const cells = (row) => row.split('|').map((cell) => cell.trim());

/**
 * @param say.columns has a `name`, a `role` and a `text`, and what they mean here
 * @param say.icon stands where a portrait would be
 * @param say.rows usually one. Several stand below each other
 */
export const card = family(
  (at, say) => {
    const feed = rowsFrom(at, say, 'people', 'Introduction');
    const { table } = feed;
    const [name, role, text] = ['name', 'role', 'text'].map((column) =>
      table.show(column, 'one'),
    );
    const [first] = say.rows.map(cells);
    const each = (inside) => `@for (one of people(); track one.name) {
  ${inside}
}`;
    const mark = (size) =>
      `<span class="mark"><ds-icon name="${say.icon}" [size]="${size}" /></span>`;
    const MARK = `.mark { display: grid; place-content: center; border-radius: 50%; background: color-mix(in srgb, var(--color-primary) 12%, transparent); color: var(--color-primary); aspect-ratio: 1; }`;
    const ROLE = `.role { margin: 0; ${MUTED} }`;
    return dress(at, say, feed, {
      headless: ['one line'],
      skeleton: 'row',
      designs: {
        full: {
          doc: 'Name and words with a lot of room, like the start of an article.',
          template: each(`<article>
    ${mark(32)}
    <div>
      <h3>${name}</h3>
      <p class="role">${role}</p>
      <p class="text">${text}</p>
    </div>
  </article>`),
          styles: `article { display: grid; gap: calc(var(--space) * 4); }
article + article { margin-block-start: calc(var(--space) * 6); }
@container (width >= 36rem) { article { grid-template-columns: auto 1fr; gap: calc(var(--space) * 6); } }
${MARK}
.mark { inline-size: 5rem; }
h3 { margin: 0; font: 600 1.25rem / 1.3 var(--font-heading); }
${ROLE}
.text { max-inline-size: 60ch; margin: calc(var(--space) * 3) 0 0; line-height: 1.6; }`,
        },
        compact: {
          doc: 'Name and what they do. The rest opens.',
          template: each(`<details>
    <summary>${mark(20)} <span><strong>${name}</strong> <small>${role}</small></span></summary>
    <p>${text}</p>
  </details>`),
          styles: `summary { display: grid; grid-template-columns: 2.75rem 1fr; gap: calc(var(--space) * 3); align-items: center; min-block-size: 44px; cursor: pointer; list-style: none; }
summary::-webkit-details-marker { display: none; }
summary:focus-visible { outline: 3px solid var(--color-focus); outline-offset: 2px; border-radius: var(--radius); }
${MARK}
small { display: block; ${MUTED} }
p { max-inline-size: 60ch; margin: calc(var(--space) * 2) 0 0; }`,
        },
        card: {
          doc: 'In a card, below each other in a column beside the listing.',
          template: each(`<article>
    <header>${mark(24)} <div><h3>${name}</h3> <p class="role">${role}</p></div></header>
    <p class="text">${text}</p>
  </article>`),
          styles: `article { max-inline-size: 28rem; ${BOX} }
article + article { margin-block-start: calc(var(--space) * 4); }
header { display: grid; grid-template-columns: 3.5rem 1fr; gap: calc(var(--space) * 3); align-items: center; }
${MARK}
h3 { margin: 0; font: 600 1.0625rem / 1.3 var(--font-heading); }
${ROLE}
.text { margin: calc(var(--space) * 4) 0 0; }`,
        },
        banner: {
          doc: 'Their words as large as a quote, across the whole width.',
          template: each(`<figure>
    <blockquote>${text}</blockquote>
    <figcaption><strong>${name}</strong> <span>${role}</span></figcaption>
  </figure>`),
          styles: `figure { margin: 0; padding: calc(var(--space) * 6); border-radius: var(--radius); background: color-mix(in srgb, var(--color-primary) 10%, transparent); }
figure + figure { margin-block-start: calc(var(--space) * 4); }
blockquote { max-inline-size: 50ch; margin: 0; font: 500 clamp(1.125rem, 4cqi, 1.5rem) / 1.5 var(--font-heading); text-wrap: pretty; }
figcaption { display: flex; flex-wrap: wrap; gap: 0 calc(var(--space) * 2); margin-block-start: calc(var(--space) * 4); }
span { ${MUTED} }`,
        },
        'one line': {
          doc: 'Name and what they do, between two paragraphs.',
          template: each(
            `<p>${mark(16)} <strong>${name}</strong> <span>${role}</span></p>`,
          ),
          styles: `p { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space) calc(var(--space) * 2); margin: 0; }
${MARK}
.mark { inline-size: 1.75rem; }
span { ${MUTED} }`,
        },
      },
      tests: [
        `  it('introduces them in their own words', async () => {
    mount${at.name}();

    expect(await screen.findByRole('heading', { name: ${quote(first[0])} })).toBeInstanceOf(HTMLElement);
    expect(screen.getByText(${quote(first[2])})).toBeInstanceOf(HTMLElement);
  });`,
      ],
    });
  },
  (say) => attributesOf(say),
);
