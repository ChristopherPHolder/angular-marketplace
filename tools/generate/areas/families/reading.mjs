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
import { quote } from '../options.mjs';
import { attributesOf, rowsFrom } from './rows.mjs';

const cells = (row) => row.split('|').map((cell) => cell.trim());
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
  const count = say.rows.length;
  return dress(at, say, feed, {
    skeleton: 'table',
    usual: isDated ? 'timeline' : 'table',
    designs: {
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
    },
    tests: [
      `  it('has a point on the line for each, in the order of the seller', async () => {
    mount${at.name}({ design: 'timeline' });

    const points = await screen.findAllByRole('listitem');
    expect(points).toHaveLength(${count});
    expect(points[${count - 1}].textContent).toContain(${quote(cells(say.rows.at(-1))[names.indexOf(title)])});
  });`,
      `  it('has a row for each, below one that names the columns', async () => {
    mount${at.name}({ design: 'table' });

    expect(await screen.findAllByRole('columnheader')).toHaveLength(${names.length});
    await expect.poll(() => screen.getAllByRole('row').length).toBe(${count + 1});
  });`,
    ],
  });
}, attributesOf);

/** What happens after what. Columns: title | text, and maybe when. */
export const steps = family(
  (at, given) => {
    const say = { columns: 'title:Step|text:What happens', ...given };
    const feed = rowsFrom(at, say, 'steps', 'Step');
    const { table } = feed;
    const translate = say.attribute ? '' : ' | text';
    const count = say.rows.length;
    return dress(at, say, feed, {
      skeleton: 'list',
      designs: {
        one: {
          doc: 'Along a line, each with its number. Side by side where there is room.',
          template: `<ds-timeline [label]="options().title | text" orientation="horizontal">
  @for (step of steps(); track $index) {
    <ds-timeline-item state="upcoming" [heading]="step.title${translate}"${table.has('when') ? ` [time]="step.when${translate}"` : ''}>
      <b slot="icon">{{ $index + 1 }}</b>
      ${table.show('text', 'step')}
    </ds-timeline-item>
  }
</ds-timeline>`,
          styles: 'b { color: var(--color-primary); font-size: 0.875rem; }',
        },
      },
      tests: [
        `  it('numbers the steps in their order', async () => {
    mount${at.name}();

    const steps = await screen.findAllByRole('listitem');
    expect(steps).toHaveLength(${count});
    expect(steps[1].textContent).toMatch(/^\\s*2\\s*${cells(say.rows[1])[0].replace(/[()+.?]/g, '\\$&')}/);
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
    const [, second] = say.rows.map(cells);
    return dress(at, say, feed, {
      skeleton: 'text',
      designs: {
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
      },
      tests: [
        `  it('opens what somebody wants to read', async () => {
    mount${at.name}({ design: 'accordion' });
    const heading = await screen.findByText(${quote(second[0])});
    expect(heading.closest('details')?.open).toBe(false);

    await userEvent.click(heading);

    await expect.poll(() => heading.closest('details')?.open).toBe(true);
  });`,
        `  it('has a heading for each text', async () => {
    mount${at.name}({ design: 'boxes' });

    expect(await screen.findByRole('heading', { name: ${quote(second[0])}, level: 3 })).toBeInstanceOf(HTMLElement);
    expect(screen.getByText(${quote(second[1])})).toBeInstanceOf(HTMLElement);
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
    const count = say.rows.length;
    return dress(at, say, feed, {
      skeleton: 'bar',
      designs: {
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
      },
      tests: [
        `  it('names them all', async () => {
    mount${at.name}({ design: 'chips' });

    const all = await screen.findByRole('group', { name: ${quote(say.title)} });
    expect(all.querySelectorAll('ds-chip')).toHaveLength(${count});
  });`,
        `  it('is a list where a market wants columns', async () => {
    mount${at.name}({ design: 'columns' });

    expect(await screen.findAllByRole('listitem')).toHaveLength(${count});
  });`,
      ],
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
        one: {
          doc: 'How many are there, and all of them with a mark in front.',
          template: `<div class="count">
  <ds-progress [label]="options().title | text" [value]="done()" [max]="things().length" />
  <span>{{ '{done} of {total}' | text: { done: done(), total: things().length } }}</span>
</div>
<ul>
  @for (thing of things(); track thing.name) {
    <li [class.there]="thing.there">${mark}${note}</li>
  }
</ul>`,
          styles: `.count { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: calc(var(--space) * 3); max-inline-size: 26rem; margin-block-end: calc(var(--space) * 3); }
ul { margin: 0; padding: 0; columns: 16rem; column-gap: calc(var(--space) * 8); list-style: none; }
li { display: flex; flex-wrap: wrap; align-items: center; gap: 0 calc(var(--space) * 2); break-inside: avoid; padding-block: calc(var(--space) * 1.5); }
small { flex-basis: 100%; padding-inline-start: calc(var(--space) * 6); ${MUTED} }
ds-icon { flex: none; color: var(--color-text-muted); }
.there ds-icon { color: var(--color-success); }`,
          members: `  protected readonly done = computed(() => this.things().filter(({ there }) => there).length);`,
        },
      },
      tests: [
        ticks
          ? `  it('counts what somebody ticks off', async () => {
    mount${at.name}();
    await screen.findByText('0 of ${total}');

    await userEvent.click(screen.getByRole('checkbox', { name: ${feed.proof} }));

    expect(await screen.findByText('1 of ${total}')).toBeInstanceOf(HTMLElement);
  });`
          : `  it('counts what is there', async () => {
    mount${at.name}();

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
    /** A cell without the braces around it. */
    const bare = (cell) =>
      table.show(cell, 'fact').replace(/^\{\{ | \}\}$/g, '');
    return dress(at, say, feed, {
      skeleton: 'table',
      designs: {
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
          template: `<ds-stat-group>
  @for (fact of facts(); track fact.name) {
    <ds-stat [label]="${bare('name')}" [value]="${bare('value')}"${table.has('note') ? ` [changeNote]="${bare('note')}"` : ''} />
  }
</ds-stat-group>`,
        },
      },
      tests: [
        `  it('names every fact', async () => {
    mount${at.name}({ design: 'table' });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(${say.rows.length});
  });`,
        `  it('puts each value below its name', async () => {
    mount${at.name}({ design: 'tiles' });

    expect((await screen.findByText(${feed.proof})).closest('ds-stat')?.textContent).toContain(${quote(table.values(say.rows[0])[1])});
  });`,
      ],
    });
  },
  (say) => attributesOf({ columns: FACTS, ...say }),
);
