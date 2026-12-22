/** Rows of words: records, steps, explanations, tags, checklists and facts. */
import {
  BOX,
  MUTED,
  PLAIN_LIST,
  SMALL_HEADING,
  boxes,
  dress,
  family,
} from './dress.mjs';
import { attributesOf, rowsFrom } from './rows.mjs';

const label = (table, name) => `{{ '${table.label(name)}' | text }}`;

/** What happened to a thing, or what comes with it, row by row. */
export const records = family((at, say) => {
  const feed = rowsFrom(at, { rowsLabel: 'Rows', ...say }, 'rows', 'Record');
  const { table } = feed;
  const { names } = table;
  const isDated = table.columns[0].kind === 'day';
  const [when, title] = isDated ? names : [undefined, names[0]];
  const rest = names.filter((name) => name !== when && name !== title);
  const small = rest
    .map((name) => `<span>${table.show(name)}</span>`)
    .join('\n          ');
  const muted = [when && `<span>${table.show(when)}</span>`, small]
    .filter(Boolean)
    .join('\n          ');
  const count = say.rows.length;
  return dress(at, say, feed, {
    skeleton: 'table',
    designs: {
      full: {
        doc: 'The first one large, because it says the most, and the others below it.',
        template: `<ol>
  @for (row of rows(); track $index) {
    <li [class.first]="$first">
      <strong>${table.show(title)}</strong>
      <p>
          ${muted}
      </p>
    </li>
  }
</ol>`,
        styles: `${PLAIN_LIST}
li { display: flex; flex-wrap: wrap; justify-content: space-between; gap: calc(var(--space) * 1) calc(var(--space) * 5); padding-block: calc(var(--space) * 3); border-block-end: 1px solid var(--color-border); }
.first { display: block; ${BOX} }
.first strong { font: 600 1.25rem var(--font-heading); }
p { display: flex; flex-wrap: wrap; column-gap: calc(var(--space) * 4); margin: 0; ${MUTED} }`,
      },
      compact: {
        doc: 'The first two, and the others when somebody asks.',
        template: `<ul>
  @for (row of shown(); track $index) {
    <li>
      <strong>${table.show(title)}</strong>
      ${when ? table.show(when) : rest[0] ? `<span>${table.show(rest[0])}</span>` : ''}
    </li>
  }
</ul>
@if (rows().length > FEW) {
  <button type="button" dsButton variant="ghost" size="small" [attr.aria-expanded]="isOpen()" (click)="isOpen.set(!isOpen())">
    {{ (isOpen() ? 'Show less' : 'Show all {count}') | text: { count: rows().length } }}
  </button>
}`,
        styles: `${PLAIN_LIST}
li { display: flex; flex-wrap: wrap; justify-content: space-between; column-gap: calc(var(--space) * 4); padding-block: var(--space); }`,
        members: `  protected readonly FEW = 2;
  protected readonly isOpen = signal(false);
  protected readonly shown = computed(() => (this.isOpen() ? this.rows() : this.rows().slice(0, this.FEW)));`,
      },
      timeline: {
        doc: 'Along a line, in the order it happened.',
        template: `<ds-timeline [label]="options().title | text">
  @for (row of rows(); track $index) {
    <ds-timeline-item [heading]="row.${title}"${when ? ` [time]="row.${when} | date" [dateTime]="row.${when}"` : ''}>
      ${rest.length ? `<p>${small}</p>` : ''}
    </ds-timeline-item>
  }
</ds-timeline>`,
        styles: `p { display: flex; flex-wrap: wrap; column-gap: calc(var(--space) * 4); margin: 0; ${MUTED} }`,
      },
      table: {
        doc: 'A table, whose rows become blocks where there is little room.',
        template: `<ds-table-container [label]="options().title | text">
  <table dsTable stacked>
    <thead>
      <tr>
        ${names.map((name) => `<th scope="col">${label(table, name)}</th>`).join('\n        ')}
      </tr>
    </thead>
    <tbody>
      @for (row of rows(); track $index) {
        <tr>
          ${names.map((name) => `<td [attr.data-label]="'${table.label(name)}' | text">${table.show(name)}</td>`).join('\n          ')}
        </tr>
      }
    </tbody>
  </table>
</ds-table-container>`,
      },
      cards: {
        doc: 'A box for each, beside each other where they fit.',
        template: `<ul>
  @for (row of rows(); track $index) {
    <li>
      <h3>${table.show(title)}</h3>
      <dl>
        ${names
          .filter((name) => name !== title)
          .map(
            (name) => `<div>
          <dt>${label(table, name)}</dt>
          <dd>${table.show(name)}</dd>
        </div>`,
          )
          .join('\n        ')}
      </dl>
    </li>
  }
</ul>`,
        styles: `${PLAIN_LIST}
ul { ${boxes()} }
li { ${BOX} }
${SMALL_HEADING}
dl { display: grid; gap: calc(var(--space) * 2); margin: 0; }
dl div { display: flex; justify-content: space-between; gap: calc(var(--space) * 3); }
dt { ${MUTED} }
dd { margin: 0; text-align: end; }`,
      },
    },
    tests: [
      count > 2
        ? `  it('shows the rest when somebody asks for it', async () => {
    mount${at.name}({ design: 'compact' });
    const all = await screen.findByRole('button', { name: 'Show all ${count}' });
    expect(screen.getAllByRole('listitem')).toHaveLength(2);

    await userEvent.click(all);

    await expect.poll(() => screen.getAllByRole('listitem').length).toBe(${count});
  });`
        : undefined,
    ].filter(Boolean),
  });
}, attributesOf);

/** What happens after what. Columns: title | text, and maybe when. */
export const steps = family(
  (at, given) => {
    const say = { columns: 'title:Step|text:What happens', ...given };
    const feed = rowsFrom(at, say, 'steps', 'Step');
    const { table } = feed;
    const when = table.has('when')
      ? `<small>${table.show('when', 'step')}</small>`
      : '';
    const count = say.rows.length;
    return dress(at, say, feed, {
      skeleton: 'list',
      designs: {
        full: {
          doc: 'Beside each other with large numbers, so it looks as easy as it is.',
          template: `<ol>
  @for (step of steps(); track $index) {
    <li>
      <span aria-hidden="true">{{ $index + 1 }}</span>
      <h3>${table.show('title', 'step')}</h3>
      <p>${table.show('text', 'step')}</p>
      ${when}
    </li>
  }
</ol>`,
          styles: `${PLAIN_LIST}
ol { ${boxes('13rem')} }
span { font: 700 2.5rem / 1 var(--font-heading); color: var(--color-primary); }
h3 { margin: calc(var(--space) * 2) 0; font: 600 1.0625rem var(--font-heading); }
p { margin: 0; ${MUTED} }
small { display: block; margin-block-start: calc(var(--space) * 2); font-weight: 600; }`,
        },
        compact: {
          doc: 'One step at a time, for while somebody is doing it.',
          template: `<p class="count">{{ 'Step {number} of {count}' | text: { number: index() + 1, count: steps().length } }}</p>
@let step = steps()[index()];
<div aria-live="polite">
  <h3>${table.show('title', 'step')}</h3>
  <p>${table.show('text', 'step')}</p>
</div>
<div class="buttons">
  <button type="button" dsButton size="small" variant="secondary" [disabled]="index() === 0" (click)="index.set(index() - 1)">
    {{ 'Back' | text }}
  </button>
  <button type="button" dsButton size="small" [disabled]="index() === steps().length - 1" (click)="index.set(index() + 1)">
    {{ 'Next' | text }}
  </button>
</div>`,
          styles: `:host { display: block; ${BOX} }
.count { margin: 0 0 var(--space); ${MUTED} font-size: 0.875rem; }
${SMALL_HEADING}
p { margin: 0; }
.buttons { display: flex; gap: calc(var(--space) * 2); margin-block-start: calc(var(--space) * 4); }`,
          members: '  protected readonly index = signal(0);',
        },
        numbered: {
          doc: 'Below each other, each with its number at the side.',
          template: `<ol>
  @for (step of steps(); track $index) {
    <li>
      <h3>${table.show('title', 'step')}</h3>
      <p>${table.show('text', 'step')}</p>
      ${when}
    </li>
  }
</ol>`,
          styles: `ol { display: grid; gap: calc(var(--space) * 5); max-inline-size: 46rem; margin: 0; padding: 0; list-style: none; counter-reset: step; }
li { position: relative; padding-inline-start: calc(var(--space) * 12); counter-increment: step; }
li::before { content: counter(step); position: absolute; inset-inline-start: 0; display: grid; place-items: center; inline-size: calc(var(--space) * 8); aspect-ratio: 1; border-radius: 50%; background: var(--color-primary); color: var(--color-on-primary); font-weight: 600; }
${SMALL_HEADING}
p { margin: 0; ${MUTED} }
small { font-weight: 600; }`,
        },
        timeline: {
          doc: 'Along a line, for what takes days or weeks.',
          template: `<ds-timeline [label]="options().title | text">
  @for (step of steps(); track $index) {
    <ds-timeline-item [heading]="step.title${say.attribute ? '' : ' | text'}" [state]="$first ? 'current' : 'upcoming'"${table.has('when') ? ` [time]="step.when${say.attribute ? '' : ' | text'}"` : ''}>
      ${table.show('text', 'step')}
    </ds-timeline-item>
  }
</ds-timeline>`,
        },
        tabs: {
          doc: 'A tab for each step, to jump back to one.',
          template: `<ds-tabs look="pills" [label]="options().title | text">
  @for (step of steps(); track $index) {
    <ds-tab [value]="'step-' + $index" [label]="$index + 1 + '. ' + (step.title${say.attribute ? '' : ' | text'})">
      <p>${table.show('text', 'step')}</p>
      ${when}
    </ds-tab>
  }
</ds-tabs>`,
          styles: `p { max-inline-size: 60ch; margin: calc(var(--space) * 4) 0 calc(var(--space) * 2); font-size: 1.0625rem; }
small { ${MUTED} }`,
        },
      },
      // A tab has the number in front.
      proof: `${feed.proof}, { exact: false }`,
      tests: [
        `  it('goes through the steps one by one', async () => {
    mount${at.name}({ design: 'compact' });
    await screen.findByText('Step 1 of ${count}');

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(await screen.findByText('Step 2 of ${count}')).toBeInstanceOf(HTMLElement);
  });`,
      ],
    });
  },
  (say) => attributesOf({ columns: 'title:Step|text:What happens', ...say }),
);

/** Something to read, in short pieces. Columns: title | text. */
const TOPICS = 'title:Heading|text:Text';
export const explainer = family(
  (at, given) => {
    const say = { columns: TOPICS, ...given };
    const feed = rowsFrom(at, say, 'topics', 'Topic');
    const { table } = feed;
    const translate = say.attribute ? '' : ' | text';
    const [title, body] = [
      table.show('title', 'topic'),
      table.show('text', 'topic'),
    ];
    const last = say.rows.at(-1).split('|')[0].trim();
    return dress(at, say, feed, {
      skeleton: 'text',
      designs: {
        full: {
          doc: 'Headings with their texts, in two columns where there is room.',
          template: `<div class="topics">
  @for (topic of topics(); track $index) {
    <section>
      <h3>${title}</h3>
      <p>${body}</p>
    </section>
  }
</div>`,
          styles: `${SMALL_HEADING}
p { margin: 0; text-wrap: pretty; }
section { break-inside: avoid; padding-block-end: calc(var(--space) * 5); }
@container (width >= 44rem) { .topics { columns: 2; column-gap: calc(var(--space) * 10); } }`,
        },
        compact: {
          doc: 'The first text, and the others when somebody wants to read on.',
          template: `@for (topic of isOpen() ? topics() : topics().slice(0, 1); track $index) {
  <p><strong>${title}</strong> ${body}</p>
}
<button type="button" dsButton variant="ghost" size="small" [attr.aria-expanded]="isOpen()" (click)="isOpen.set(!isOpen())">
  {{ (isOpen() ? 'Read less' : 'Read more') | text }}
</button>`,
          styles: `p { margin: 0 0 calc(var(--space) * 2); }
button { margin-inline-start: calc(var(--space) * -3); }`,
          members: '  protected readonly isOpen = signal(false);',
        },
        accordion: {
          doc: 'Only the headings, which open one by one.',
          template: `<ds-accordion single>
  @for (topic of topics(); track $index) {
    <ds-accordion-item [heading]="topic.title${translate}" [open]="$first">
      <p>${body}</p>
    </ds-accordion-item>
  }
</ds-accordion>`,
          styles: 'p { margin: 0; text-wrap: pretty; }',
        },
        boxes: {
          doc: 'A box for each, for texts of about the same length.',
          template: `<ul>
  @for (topic of topics(); track $index) {
    <li>
      <h3>${title}</h3>
      <p>${body}</p>
    </li>
  }
</ul>`,
          styles: `${PLAIN_LIST}
ul { ${boxes()} }
li { ${BOX} border-block-start: 4px solid var(--color-primary); }
${SMALL_HEADING}
p { margin: 0; ${MUTED} }`,
        },
        tabs: {
          doc: 'One text at a time, with the headings beside each other.',
          template: `<ds-tabs [label]="options().title | text">
  @for (topic of topics(); track $index) {
    <ds-tab [value]="'topic-' + $index" [label]="topic.title${translate}">
      <p>${body}</p>
    </ds-tab>
  }
</ds-tabs>`,
          styles:
            'p { max-inline-size: 65ch; margin: calc(var(--space) * 4) 0 0; }',
        },
      },
      tests: [
        `  it('keeps the rest for who wants to read on', async () => {
    mount${at.name}({ design: 'compact' });
    const more = await screen.findByRole('button', { name: 'Read more' });
    expect(screen.queryByText(${JSON.stringify(last)})).toBeNull();

    await userEvent.click(more);

    expect(await screen.findByText(${JSON.stringify(last)})).toBeInstanceOf(HTMLElement);
  });`,
      ],
    });
  },
  (say) => attributesOf({ columns: TOPICS, ...say }),
);

/** Words that say enough. */
const TAGS = 'name:Name';
export const tags = family(
  (at, given) => {
    const say = { columns: TAGS, ...given };
    const feed = rowsFrom(
      at,
      { rowsLabel: 'What to name', ...say },
      'tags',
      'Tag',
    );
    const { table } = feed;
    const name = table.show('name', 'tag');
    const icon = say.icon ?? 'check';
    const count = say.rows.length;
    return dress(at, say, feed, {
      skeleton: 'bar',
      designs: {
        full: {
          doc: 'Every word with a mark in front, spread over the width.',
          template: `<ul>
  @for (tag of tags(); track tag.name) {
    <li><ds-icon name="${icon}" /> ${name}</li>
  }
</ul>`,
          styles: `${PLAIN_LIST}
ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 12rem), 1fr)); gap: calc(var(--space) * 3); }
li { display: flex; align-items: center; gap: calc(var(--space) * 2); }
ds-icon { flex: none; color: var(--color-primary); }`,
        },
        compact: {
          doc: 'The first few, and how many more there are.',
          template: `<ds-chip-group [label]="options().title | text">
  @for (tag of isOpen() ? tags() : tags().slice(0, FEW); track tag.name) {
    <ds-chip>${name}</ds-chip>
  }
</ds-chip-group>
@if (!isOpen() && tags().length > FEW) {
  <button type="button" dsButton variant="ghost" size="small" (click)="isOpen.set(true)">
    {{ '{count} more' | text: { count: tags().length - FEW } }}
  </button>
}`,
          members: `  protected readonly FEW = 3;
  protected readonly isOpen = signal(false);`,
        },
        chips: {
          doc: 'All of them, one chip each.',
          template: `<ds-chip-group [label]="options().title | text">
  @for (tag of tags(); track tag.name) {
    <ds-chip>${name}</ds-chip>
  }
</ds-chip-group>`,
        },
        columns: {
          doc: 'Plain words in narrow columns, for long lists.',
          template: `<ul>
  @for (tag of tags(); track tag.name) {
    <li>${name}</li>
  }
</ul>`,
          styles: `ul { margin: 0; padding-inline-start: calc(var(--space) * 5); columns: 10rem; }
li { break-inside: avoid; padding-block: calc(var(--space) / 2); }
li::marker { color: var(--color-primary); }`,
        },
        sentence: {
          doc: 'Written out, for a quiet page.',
          template: `<p>
  @for (tag of tags(); track tag.name) {
    <span>${name}</span>
  }
</p>`,
          styles: `p { margin: 0; line-height: 1.7; }
span:not(:last-child)::after { content: ' ·'; ${MUTED} }`,
        },
      },
      tests: [
        count > 3
          ? `  it('names the rest when somebody asks for it', async () => {
    mount${at.name}({ design: 'compact' });

    await userEvent.click(await screen.findByRole('button', { name: '${count - 3} more' }));

    expect(await screen.findByText(${JSON.stringify(say.rows.at(-1).split('|')[0].trim())})).toBeInstanceOf(HTMLElement);
  });`
          : undefined,
      ].filter(Boolean),
    });
  },
  (say) => attributesOf({ columns: TAGS, ...say }),
);

/** What is there and what is missing, or things to tick off with `ticks`. */
const THINGS = 'name:What|there:There:yes';
const TO_TICK = 'name:What|text:Note';
export const checklist = family(
  (at, given) => {
    const say = { columns: given.ticks ? TO_TICK : THINGS, ...given };
    const feed = rowsFrom(
      at,
      { rowsLabel: 'What is on the list', ...say },
      'rows',
      'Thing',
    );
    const { table } = feed;
    const { ticks, there = 'Included', missing = 'Missing' } = say;
    const name = table.show('name', 'thing');
    const total = say.rows.length;
    const present = ticks
      ? 0
      : say.rows.filter((row) => row.split('|')[1].trim() === 'yes').length;
    const mark = ticks
      ? `<ds-checkbox [checked]="thing.there" (checkedChange)="toggled.emit(thing.name)">${name}</ds-checkbox>`
      : `<ds-icon [name]="thing.there ? 'check' : 'close'" [label]="(thing.there ? '${there}' : '${missing}') | text" /> ${name}`;
    const note = table.has('text')
      ? `<small>${table.show('text', 'thing')}</small>`
      : '';
    const COUNT = `{{ '{done} of {total}' | text: { done: done().length, total: things().length } }}`;
    const done = `  protected readonly done = computed(() => this.things().filter(({ there }) => there));`;
    const MARK = `ds-icon { color: var(--color-text-muted); }
.there ds-icon { color: var(--color-success); }`;
    return dress(at, say, feed, {
      skeleton: 'list',
      parts: feed.parts,
      inputs: [
        {
          name: 'things',
          type: `readonly (${table.type}${ticks ? ' & { readonly there: boolean }' : ''})[]`,
          value: ticks ? 'things()' : feed.inputs[0].value,
        },
      ],
      outputs: ticks
        ? [{ name: 'toggled', type: 'string', call: 'toggle($event)' }]
        : [],
      members: ticks
        ? `  private readonly ticked = signal<ReadonlySet<string>>(new Set());
  protected readonly things = computed(() =>
    ${feed.value}.map((row) => ({ ...row, there: this.ticked().has(row.name) })),
  );

  protected toggle(name: string): void {
    this.ticked.update((ticked) => {
      const next = new Set(ticked);
      if (!next.delete(name)) next.add(name);
      return next;
    });
  }`
        : '',
      designs: {
        full: {
          doc: 'What is there first, then what isn’t, so nobody has to look for it.',
          template: `@for (part of parts(); track part.title) {
  @if (part.things.length) {
    <section>
      <h3>{{ part.title | text }} <small>{{ part.things.length }}</small></h3>
      <ul>
        @for (thing of part.things; track thing.name) {
          <li [class.there]="thing.there">${mark}${note}</li>
        }
      </ul>
    </section>
  }
}`,
          styles: `${PLAIN_LIST}
:host { ${boxes('18rem')} }
${SMALL_HEADING}
h3 small { ${MUTED} }
li { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); padding-block: calc(var(--space) * 2); border-block-end: 1px solid var(--color-border); }
li small { flex-basis: 100%; ${MUTED} }
${MARK}`,
          members: `  protected readonly parts = computed(() => [
    { title: '${ticks ? 'Still to do' : there}', things: this.things().filter(({ there }) => ${ticks ? '!there' : 'there'}) },
    { title: '${ticks ? 'Done' : missing}', things: this.things().filter(({ there }) => ${ticks ? 'there' : '!there'}) },
  ]);`,
        },
        compact: {
          doc: 'How many are there, and the names of what isn’t.',
          template: `<p class="count"><strong>${COUNT}</strong> {{ '${ticks ? 'done' : there.toLowerCase()}' | text }}</p>
<ul>
  @for (thing of open(); track thing.name) {
    <li>${mark}</li>
  }
</ul>`,
          styles: `${PLAIN_LIST}
.count { margin: 0 0 calc(var(--space) * 2); }
strong { font: 600 1.5rem var(--font-heading); }
ul { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 1) calc(var(--space) * 4); }
li { display: flex; align-items: center; gap: var(--space); }
${MARK}`,
          members: `${done}
  protected readonly open = computed(() => this.things().filter(({ there }) => !there));`,
        },
        columns: {
          doc: 'Everything in columns, with a mark in front.',
          template: `<ul>
  @for (thing of things(); track thing.name) {
    <li [class.there]="thing.there">${mark}</li>
  }
</ul>`,
          styles: `ul { margin: 0; padding: 0; columns: 13rem; list-style: none; }
li { display: flex; align-items: center; gap: calc(var(--space) * 2); break-inside: avoid; padding-block: var(--space); }
${MARK}`,
        },
        progress: {
          doc: 'A bar that fills up, with the list below it.',
          template: `<ds-progress [label]="options().title | text" [value]="done().length" [max]="things().length" [valueText]="'{done} of {total}' | text: { done: done().length, total: things().length }" />
<p>${COUNT}</p>
<ul>
  @for (thing of things(); track thing.name) {
    <li [class.there]="thing.there">${mark}</li>
  }
</ul>`,
          styles: `${PLAIN_LIST}
p { margin: calc(var(--space) * 2) 0; ${MUTED} }
li { display: flex; align-items: center; gap: calc(var(--space) * 2); padding-block: var(--space); }
${MARK}`,
          members: done,
        },
        'one by one': {
          doc: 'One thing at a time, to go through it in the hallway.',
          template: `<p>{{ '{number} of {count}' | text: { number: index() + 1, count: things().length } }}</p>
@let thing = things()[index()];
<div class="one" aria-live="polite" [class.there]="thing.there">${mark}${note}</div>
<div class="buttons">
  <button type="button" dsButton size="small" variant="secondary" [disabled]="index() === 0" (click)="index.set(index() - 1)">{{ 'Back' | text }}</button>
  <button type="button" dsButton size="small" [disabled]="index() === things().length - 1" (click)="index.set(index() + 1)">{{ 'Next' | text }}</button>
</div>`,
          styles: `:host { display: block; ${BOX} text-align: center; }
p { margin: 0; ${MUTED} }
.one { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: calc(var(--space) * 2); min-block-size: 5rem; font-size: 1.25rem; }
small { flex-basis: 100%; ${MUTED} font-size: 0.875rem; }
.buttons { display: flex; justify-content: center; gap: calc(var(--space) * 2); }
${MARK}`,
          members: '  protected readonly index = signal(0);',
        },
      },
      tests: [
        ticks
          ? `  it('counts what somebody ticks off', async () => {
    mount${at.name}({ design: 'compact' });
    await screen.findByText('0 of ${total}');

    await userEvent.click(screen.getByRole('checkbox', { name: ${feed.proof} }));

    expect(await screen.findByText('1 of ${total}')).toBeInstanceOf(HTMLElement);
  });`
          : `  it('counts what is there', async () => {
    mount${at.name}({ design: 'compact' });

    expect(await screen.findByText('${present} of ${total}')).toBeInstanceOf(HTMLElement);
  });`,
      ],
      proof: ticks
        ? feed.proof
        : JSON.stringify(
            (
              say.rows.find((row) => row.split('|')[1].trim() !== 'yes') ??
              say.rows[0]
            )
              .split('|')[0]
              .trim(),
          ),
    });
  },
  (say) => attributesOf({ columns: say.ticks ? TO_TICK : THINGS, ...say }),
);

/** A few things to know. Columns: name | value, and maybe a note. */
const FACTS = 'name:What|value:Value';
export const facts = family(
  (at, given) => {
    const say = { columns: FACTS, ...given };
    const feed = rowsFrom(at, { rowsLabel: 'Facts', ...say }, 'facts', 'Fact');
    const { table } = feed;
    const name = table.show('name', 'fact');
    const value = table.show('value', 'fact');
    const note = table.has('note')
      ? `<small>${table.show('note', 'fact')}</small>`
      : '';
    return dress(at, say, feed, {
      skeleton: 'table',
      designs: {
        full: {
          doc: 'Name and value on one line, in two columns where there is room.',
          template: `<dl>
  @for (fact of facts(); track fact.name) {
    <div>
      <dt>${name}</dt>
      <dd>${value}${note}</dd>
    </div>
  }
</dl>`,
          styles: `dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr)); column-gap: calc(var(--space) * 10); margin: 0; }
div { display: flex; justify-content: space-between; gap: calc(var(--space) * 4); padding-block: calc(var(--space) * 2); border-block-end: 1px solid var(--color-border); }
dt { ${MUTED} }
dd { margin: 0; text-align: end; font-weight: 600; }
small { display: block; ${MUTED} font-weight: 400; }`,
        },
        compact: {
          doc: 'The three that matter most, close together.',
          template: `<dl>
  @for (fact of facts().slice(0, 3); track fact.name) {
    <div>
      <dt>${name}</dt>
      <dd>${value}</dd>
    </div>
  }
</dl>`,
          styles: `dl { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2) calc(var(--space) * 6); margin: 0; }
dt { ${MUTED} font-size: 0.8125rem; }
dd { margin: 0; font-weight: 600; }`,
        },
        table: {
          doc: 'A table with lines, like the back of a brochure.',
          template: `<ds-table-container [label]="options().title | text">
  <table dsTable striped>
    <tbody>
      @for (fact of facts(); track fact.name) {
        <tr>
          <th scope="row">${name}</th>
          <td>${value}${note}</td>
        </tr>
      }
    </tbody>
  </table>
</ds-table-container>`,
          styles: `th { font-weight: 400; text-align: start; }
small { display: block; ${MUTED} }`,
        },
        tiles: {
          doc: 'Large values in boxes, for what people compare.',
          template: `<dl>
  @for (fact of facts(); track fact.name) {
    <div>
      <dt>${name}</dt>
      <dd>${value}</dd>
      ${note}
    </div>
  }
</dl>`,
          styles: `dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr)); gap: calc(var(--space) * 3); margin: 0; }
div { display: grid; align-content: start; padding: calc(var(--space) * 4); border-radius: var(--radius); background: var(--color-surface); box-shadow: var(--shadow); }
dd { order: -1; margin: 0; font: 600 1.375rem / 1.3 var(--font-heading); }
dt, small { ${MUTED} font-size: 0.8125rem; }`,
        },
        sentence: {
          doc: 'On one line, like people say it.',
          template: `<p>
  @for (fact of facts(); track fact.name) {
    <span>${name} <strong>${value}</strong></span>
  }
</p>`,
          styles: `p { margin: 0; line-height: 1.8; }
span:not(:last-child)::after { content: ' ·'; ${MUTED} }`,
        },
      },
      tests: [
        `  it('has room for three in a corner', async () => {
    mount${at.name}({ design: 'compact' });

    await screen.findByText(${feed.proof});
    expect(screen.getAllByRole('definition')).toHaveLength(${Math.min(3, say.rows.length)});
  });`,
      ],
    });
  },
  (say) => attributesOf({ columns: FACTS, ...say }),
);
