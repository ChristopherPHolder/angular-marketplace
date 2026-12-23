/** `blocks/text`: what a market writes itself. Nothing here is loaded. */
import { block, words } from '../families/block.mjs';
import { items, lines, text } from '../options.mjs';
import { plain, spec } from '../code.mjs';

/** Titles that lead to each other: the contents list links to the other two. */
const STEPS = 'How it works here';
const QUESTIONS = 'Questions people ask';
const MORE = 'Good to know';

const richText = block((at, { heading }) => ({
  doc: 'Text of the market’s own, with headings, lists, quotes and links.',
  options: [
    ...words({ title: MORE }),
    lines('lines', 'The text', [
      'Everything here is offered by people and shops. Each of them has a page with what they sell and what others say about them.',
      '## Before you decide',
      '- Look at all the pictures',
      '- Read what the seller writes about it',
      '- Ask what you want to know',
      '> If you aren’t sure, save it and come back tomorrow.',
    ]),
  ],
  parts: [
    plain(
      'read-rich-text',
      `const KINDS: readonly [RegExp, LineKind][] = [
  [/^## /, 'heading'],
  [/^### /, 'subheading'],
  [/^- /, 'bullet'],
  [/^\\d+\\. /, 'number'],
  [/^> /, 'quote'],
];

/**
 * Text the way people write it in a form: \`## Heading\`, \`- point\`, \`1. step\`,
 * \`> quote\`, \`**bold**\` and \`[words](link)\`. Everything else is a paragraph.
 */
export function readRichText(lines: readonly string[]): RichText {
  return {
    lines: lines.map((line) => {
      const [mark, kind] = KINDS.find(([mark]) => mark.test(line)) ?? [/^/, 'paragraph'];
      return { kind, text: spansOf(line.replace(mark, '')) };
    }),
  };
}

function spansOf(line: string): readonly RichSpan[] {
  return line
    .split(/(\\*\\*.+?\\*\\*|\\[[^\\]]+\\]\\([^)]+\\))/)
    .filter(Boolean)
    .map((part) => {
      const [, bold] = /^\\*\\*(.+)\\*\\*$/.exec(part) ?? [];
      const [, words, link] = /^\\[(.+)\\]\\((.+)\\)$/.exec(part) ?? [];
      if (bold) return { text: bold, bold: true };
      return words ? { text: words, link } : { text: part };
    });
}`,
      { isPrivate: true },
    ),
    spec(
      'read-rich-text',
      `describe(readRichText, () => {
  it('knows headings, lists and quotes by how a line starts', () => {
    const { lines } = readRichText(['## Before', '- Look', '1. Ask', '> Wait', 'Then decide']);

    expect(lines.map(({ kind }) => kind)).toEqual(['heading', 'bullet', 'number', 'quote', 'paragraph']);
    expect(lines[0].text).toEqual([{ text: 'Before' }]);
  });

  it('finds what is bold and what leads somewhere', () => {
    const { lines } = readRichText(['Read **all** of [our rules](https://example.com/rules)']);

    expect(lines[0].text).toEqual([
      { text: 'Read ' },
      { text: 'all', bold: true },
      { text: ' of ' },
      { text: 'our rules', link: 'https://example.com/rules' },
    ]);
  });
});
`,
    ),
  ],
  skeleton: 'text',
  proof: "'Look at all the pictures'",
  designs: {
    one: {
      template: `<div class="page">
  ${heading()}
  <core-rich-text [value]="written()" />
</div>`,
      styles: `.page { display: grid; gap: s(4) s(10); color: var(--color-text); }
core-rich-text { max-inline-size: 65ch; font: 400 1.0625rem / 1.65 var(--font-body); }
@container (width >= 56rem) { .page:has(blocks-block-heading h2) { grid-template-columns: 1fr 2fr; } }`,
      members: `  private readonly texts = inject(Texts);

  protected readonly written = computed(() =>
    readRichText(this.options.lines.map((line) => this.texts.text(line))),
  );`,
    },
  },
}));

const BY = `@if (options().author) {
    <figcaption>
      <b>{{ options().author }}</b>
      @if (options().about) {
        <span>{{ options().about | text }}</span>
      }
    </figcaption>
  }`;
const BY_STYLES = `figcaption { display: grid; gap: s(0.5); font: 400 1rem / 1.4 var(--font-body); }
figcaption b { font-weight: 600; }
figcaption span { color: var(--color-text-muted); }`;

const quote = block(() => ({
  doc: 'One sentence worth remembering, and who said it.',
  options: [
    text('quote', 'The sentence', 'Good things deserve a second look.'),
    text('author', 'Who said it, if somebody did', ''),
    text('about', 'What they do', ''),
    text('picture', 'Address of their picture', ''),
  ],
  skeleton: 'text',
  proof: "'Good things deserve a second look.'",
  tests: [
    `  it.each(['large', 'with-portrait'])('says who said it as “%s”', async (design) => {
    mountQuote({ design, options: { quote: 'It still runs.', author: 'Ida Fenwick', about: 'Repairs clocks', picture: 'data:,' } });

    expect(await screen.findByText('Ida Fenwick')).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Repairs clocks')).toBeInstanceOf(HTMLElement);
  });`,
  ],
  designs: {
    large: {
      doc: 'Nothing but the words, as large as there is room.',
      template: `<figure>
  <blockquote>{{ options().quote | text }}</blockquote>
  ${BY}
</figure>`,
      styles: `figure { display: grid; justify-items: center; gap: s(5); margin: 0; padding: clamp(calc(var(--space) * 8), 8cqi, calc(var(--space) * 24)) s(4); color: var(--color-text); text-align: center; }
figure::before { inline-size: s(16); block-size: 3px; background: var(--color-primary); content: ''; }
blockquote { max-inline-size: 18ch; margin: 0; font: 600 clamp(2rem, 1rem + 6cqi, 5rem) / 1.08 var(--font-heading); letter-spacing: -0.02em; text-wrap: balance; }
${BY_STYLES}
figcaption { justify-items: center; }`,
    },
    'with portrait': {
      doc: 'Who said it beside their words, for the voice of a founder or an expert.',
      template: `<figure [class.alone]="!options().picture">
  @if (options().picture) {
    <img [src]="options().picture" alt="" width="640" height="800" loading="lazy" />
  } @else {
    <span class="mark" aria-hidden="true">“</span>
  }
  <div class="words">
    <blockquote>{{ options().quote | text }}</blockquote>
    ${BY}
  </div>
</figure>`,
      styles: `figure { display: grid; overflow: hidden; margin: 0; border-radius: calc(var(--radius) * 1.5); background: var(--color-surface); color: var(--color-text); }
img { inline-size: 100%; block-size: 100%; max-block-size: 22rem; object-fit: cover; object-position: 50% 25%; }
.mark { block-size: 0.62em; padding: s(5) s(6) 0; color: var(--color-primary); font: 700 9rem / 1 var(--font-heading); }
.words { display: grid; align-content: center; gap: s(6); padding: s(6) s(6) s(8); }
blockquote { margin: 0; font: 500 clamp(1.375rem, 1rem + 2cqi, 2.25rem) / 1.3 var(--font-heading); text-wrap: pretty; }
${BY_STYLES}
@wide {
  figure { grid-template-columns: minmax(12rem, 2fr) 5fr; }
  figure.alone { grid-template-columns: auto 1fr; }
  img { max-block-size: none; min-block-size: 22rem; }
  .words { padding: s(10); }
}`,
    },
  },
}));

const questions = block((at, { heading }) => ({
  doc: 'What people ask a market again and again, with the answers.',
  options: [
    ...words({ title: QUESTIONS }),
    items(
      'questions',
      'Questions and answers',
      'QuestionAndAnswer',
      { question: 'text', answer: 'text' },
      [
        [
          'Can I ask something before I decide?',
          'Yes. The page of everything here has a way to write to the seller.',
        ],
        [
          'How do I find something again?',
          'Press the heart. What you saved waits for you in one place.',
        ],
        [
          'Who am I dealing with?',
          'Every seller has a page. It says how long they have been here and what others say about them.',
        ],
        [
          'What if I don’t find it?',
          'Save your search, and we tell you when something new fits.',
        ],
      ],
      { about: 'One question, and its answer.' },
    ),
  ],
  skeleton: 'text',
  proof: "'How do I find something again?'",
  tests: [
    `  it('opens the answer to a question', async () => {
    mount${at.name}({ options: { questions: [{ question: 'Is it open on Sunday?', answer: 'Until noon.' }] } });

    await userEvent.click(await screen.findByText('Is it open on Sunday?'));

    await expect.poll(() => screen.getByText('Until noon.').closest('details')?.open ?? true).toBe(true);
  });`,
  ],
  designs: {
    accordion: {
      doc: 'Questions below each other. An answer opens with a press.',
      template: `<section class="page">
  ${heading()}
  <ds-accordion>
    @for (one of options().questions; track $index) {
      <ds-accordion-item [heading]="one.question | text"><p>{{ one.answer | text }}</p></ds-accordion-item>
    }
  </ds-accordion>
</section>`,
      styles: `.page { display: grid; gap: s(4) s(10); color: var(--color-text); }
p { max-inline-size: 65ch; margin: 0; font: 400 1rem / 1.6 var(--font-body); }
@container (width >= 56rem) { .page:has(h2) { grid-template-columns: 1fr 2fr; } }`,
    },
    'two columns': {
      doc: 'Every answer open below its question, for a few short ones.',
      template: `${heading()}
<dl>
  @for (one of options().questions; track $index) {
    <div>
      <dt>{{ one.question | text }}</dt>
      <dd>{{ one.answer | text }}</dd>
    </div>
  }
</dl>`,
      styles: `blocks-block-heading { margin-block-end: s(6); color: var(--color-text); }
dl { display: grid; gap: s(8) s(12); margin: 0; color: var(--color-text); }
div { padding-block-start: s(4); border-block-start: 2px solid var(--color-text); }
dt { margin-block-end: s(2); font: 600 1.1875rem / 1.3 var(--font-heading); text-wrap: balance; }
dd { margin: 0; color: var(--color-text-muted); font: 400 1rem / 1.6 var(--font-body); }
@wide { dl { grid-template-columns: 1fr 1fr; } }`,
    },
  },
}));

const steps = block((at, { heading }) => ({
  doc: 'How something works, one step after the other.',
  options: [
    ...words({ title: STEPS }),
    items(
      'steps',
      'Steps',
      'StepOfText',
      { title: 'text', text: 'text', picture: 'text?', shows: 'text?' },
      [
        ['Find it', 'Search, or look through the categories.'],
        [
          'Ask about it',
          'Write to the seller about anything you want to know.',
        ],
        ['Decide', 'Take your time. What you save is easy to find again.'],
      ],
      {
        about:
          'One step. `picture` is the address of a picture, `shows` what one sees on it.',
      },
    ),
  ],
  skeleton: 'row',
  proof: "'Ask about it'",
  tests: [
    `  it('shows the picture of a step that has one', async () => {
    mount${at.name}({ design: 'with-images', options: { steps: [{ title: 'Pack', text: 'In a box.', picture: 'data:,', shows: 'A box' }, { title: 'Send', text: 'Today.' }] } });

    expect(await screen.findByAltText('A box')).toBeInstanceOf(HTMLElement);
    expect(screen.getAllByRole('img')).toHaveLength(1);
  });`,
  ],
  designs: {
    numbered: {
      doc: 'Large numbers with a line from one to the next.',
      template: `${heading()}
<ol>
  @for (step of options().steps; track $index) {
    <li>
      <h3>{{ step.title | text }}</h3>
      <p>{{ step.text | text }}</p>
    </li>
  }
</ol>`,
      styles: `blocks-block-heading { margin-block-end: s(6); color: var(--color-text); }
ol { display: grid; margin: 0; padding: 0; color: var(--color-text); list-style: none; counter-reset: step; }
li { position: relative; padding: 0 0 s(8); padding-inline-start: s(16); counter-increment: step; }
li:last-child { padding-block-end: 0; }
li::before { position: absolute; inset: 0 auto auto 0; display: grid; place-items: center; inline-size: 2.75rem; block-size: 2.75rem; border-radius: 50%; background: var(--color-primary); color: var(--color-on-primary); font: 700 1.125rem / 1 var(--font-heading); content: counter(step); }
li:not(:last-child)::after { position: absolute; inset: 3.25rem auto s(2) calc(1.375rem - 1px); border-inline-start: 2px solid var(--color-border); content: ''; }
h3 { margin: 0 0 s(1); padding-block-start: s(2); font: 600 1.1875rem / 1.3 var(--font-heading); }
p { max-inline-size: 45ch; margin: 0; color: var(--color-text-muted); font: 400 1rem / 1.55 var(--font-body); }
@wide {
  ol { grid-auto-columns: 1fr; grid-auto-flow: column; }
  li, li:last-child { padding: 4rem s(8) 0 0; padding-inline: 0 s(8); }
  li:not(:last-child)::after { inset: calc(1.375rem - 1px) s(2) auto 3.25rem; border-block-start: 2px solid var(--color-border); border-inline-start: 0; }
}`,
    },
    'with images': {
      doc: 'A picture for each step, once on the left and once on the right.',
      template: `${heading(' centred')}
<ol>
  @for (step of options().steps; track $index) {
    <li>
      <div class="picture">
        @if (step.picture) {
          <img [src]="step.picture" [alt]="step.shows ?? ''" width="800" height="600" loading="lazy" />
        } @else {
          <span aria-hidden="true">{{ $index + 1 }}</span>
        }
      </div>
      <div class="words">
        <h3>{{ step.title | text }}</h3>
        <p>{{ step.text | text }}</p>
      </div>
    </li>
  }
</ol>`,
      styles: `blocks-block-heading { margin-block-end: s(8); color: var(--color-text); }
ol { display: grid; gap: s(10); margin: 0; padding: 0; color: var(--color-text); list-style: none; }
li { display: grid; gap: s(4); }
.picture { display: grid; place-items: center; aspect-ratio: 4 / 3; overflow: hidden; border-radius: calc(var(--radius) * 1.5); background: color-mix(in srgb, var(--color-primary) 12%, var(--color-surface)); }
img { inline-size: 100%; block-size: 100%; object-fit: cover; }
.picture span { color: var(--color-primary); font: 800 clamp(7rem, 20cqi, 15rem) / 1 var(--font-heading); }
h3 { margin: 0 0 s(2); font: 700 clamp(1.375rem, 1rem + 2cqi, 2.25rem) / 1.15 var(--font-heading); text-wrap: balance; }
p { max-inline-size: 45ch; margin: 0; color: var(--color-text-muted); font: 400 1.0625rem / 1.55 var(--font-body); }
@wide {
  li { grid-template-columns: 1fr 1fr; align-items: center; gap: s(12); }
  li:nth-child(even) .picture { order: 1; }
  li:nth-child(even) .words { justify-self: end; }
  .picture { aspect-ratio: 16 / 10; }
}`,
    },
  },
}));

const textTable = block((at, { heading }) => ({
  doc: 'Rows and columns of words, such as sizes, opening hours or what is included.',
  options: [
    ...words({ title: 'Where to find what' }),
    lines('columns', 'Names of the columns', [
      'You want to know',
      'You find it',
    ]),
    lines('rows', 'Rows, with | between the columns', [
      'What it costs | On its page, below the name',
      'Who offers it | On its page, with what others say about them',
      'What you saved | Behind the heart in the menu',
    ]),
  ],
  skeleton: 'table',
  proof: "'Behind the heart in the menu'",
  tests: [
    `  it('names the columns of every row', async () => {
    mount${at.name}({ options: { columns: ['Size', 'Chest', 'Length'], rows: ['S | 90 cm | 68 cm'] } });

    expect(await screen.findByRole('rowheader', { name: 'S' })).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('cell', { name: '68 cm' }).dataset['label']).toBe('Length');
  });`,
  ],
  designs: {
    one: {
      template: `${heading()}
<ds-table-container [label]="(options().title || 'Table') | text">
  <table dsTable stacked striped>
    <thead>
      <tr>
        @for (column of options().columns; track $index) {
          <th scope="col">{{ column | text }}</th>
        }
      </tr>
    </thead>
    <tbody>
      @for (row of rows(); track $index) {
        <tr>
          @for (cell of row; track $index) {
            @if ($first) {
              <th scope="row">{{ cell }}</th>
            } @else {
              <td [attr.data-label]="options().columns[$index] ?? '' | text">{{ cell }}</td>
            }
          }
        </tr>
      }
    </tbody>
  </table>
</ds-table-container>`,
      styles: `blocks-block-heading { margin-block-end: s(4); color: var(--color-text); }`,
      members: `  private readonly texts = inject(Texts);

  /** A row is one text, so a translation can move words between its cells. */
  protected readonly rows = computed(() =>
    this.options.rows.map((row) => this.texts.text(row).split('|').map((cell) => cell.trim())),
  );`,
    },
  },
}));

const contentsList = block((at, { heading }) => ({
  doc: 'What is on a long page. Each line leads to the block with that heading.',
  options: [
    ...words({ title: 'On this page' }),
    lines('headings', 'Headings of the blocks it leads to', [
      STEPS,
      MORE,
      QUESTIONS,
    ]),
  ],
  skeleton: 'text',
  proof: `'${MORE}'`,
  tests: [
    `  it('leads to the block with that heading', async () => {
    mount${at.name}({ options: { headings: ['Sizes & fit'] } });

    expect(await screen.findByRole('link', { name: 'Sizes & fit' })).toHaveProperty('hash', '#sizes-fit');
  });`,
  ],
  designs: {
    one: {
      template: `<nav [attr.aria-label]="(options().title || 'On this page') | text">
  ${heading()}
  <ol>
    @for (one of options().headings; track $index) {
      <li><a [routerLink]="[]" [fragment]="partOf(one)" queryParamsHandling="preserve">{{ one | text }}</a></li>
    }
  </ol>
</nav>`,
      styles: `nav { display: grid; gap: s(3); padding: s(5) s(6); border-inline-start: 4px solid var(--color-primary); background: var(--color-surface); color: var(--color-text); --heading-size: 1.125rem; }
ol { margin: 0; padding: 0; list-style: none; counter-reset: line; }
li { counter-increment: line; }
li + li { border-block-start: 1px solid var(--color-border); }
a { display: flex; gap: s(3); padding-block: s(2.5); color: inherit; font: 500 1rem / 1.4 var(--font-body); text-decoration: none; }
a::before { min-inline-size: 1.5ch; color: var(--color-text-muted); font-variant-numeric: tabular-nums; content: counter(line); }
@media (hover: hover) { a:hover { color: var(--color-primary); } }
a:focus-visible { outline: 2px solid var(--color-focus); outline-offset: -2px; }
@media (pointer: coarse) { a { min-block-size: 44px; align-items: center; } }`,
      members: `  protected partOf(heading: string): string {
    return anchorOf(heading);
  }`,
    },
  },
}));

export const TEXT = {
  'rich-text': richText,
  quote,
  'questions-and-answers-block': questions,
  steps,
  'text-table': textTable,
  'contents-list': contentsList,
};
