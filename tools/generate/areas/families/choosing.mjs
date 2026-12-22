/** Widgets with something to play with or to pick: calculators, advice, sets, plans, times and days. */
import { plain, spec } from '../code.mjs';
import { items, literal, number, quote, text } from '../options.mjs';
import { entityOf } from '../about.mjs';
import { about, injectStore, namesOf, seedOf, several } from './about.mjs';
import {
  BOX,
  MUTED,
  PLAIN_LIST,
  WITH_HEADING,
  boxes,
  dress,
  family,
} from './dress.mjs';
import { attributesOf, rowsFrom } from './rows.mjs';
import { shown } from './values.mjs';

const cells = (row) => row.split('|').map((cell) => cell.trim());
const constant = (name) =>
  name.replace(/([a-z\d])([A-Z])/g, '$1_$2').toUpperCase();
const alone = (at, say) => ({
  injects: [say.needsStore ? injectStore(at) : '', say.injects]
    .filter(Boolean)
    .join('\n'),
  mount: { seed: seedOf(at, '{}') },
  testing: [`${at.domain}/testing`],
});

/**
 * Numbers to play with, and what they come to.
 *
 * @param say.fields `name:Label:unit:start:min:max:step`, unit may be `money`
 * @param say.results `name:Label:unit`, the most important first
 * @param say.body code that works the results out from the fields
 * @param say.from `{ field, value }`: which field starts with something of the
 *   listing the page is about, as code: `listing.price.amount`
 * @param say.hint what people should know about the result
 * @param say.other `{ field: value }` a second example for the tests
 */
export const calculator = family((at, say) => {
  const fields = say.fields.map((told) => {
    const [name, label, unit, value, min, max, step = '1'] = told.split(':');
    return {
      name,
      label,
      unit,
      value: Number(value),
      min: Number(min),
      max: Number(max),
      step: Number(step),
    };
  });
  const results = say.results.map((told) => {
    const [name, label, unit] = told.split(':');
    return { name, label, unit };
  });
  const [main, ...others] = results;
  const fieldNames = fields.map(({ name }) => name);
  const workOut = `workOut${at.name}`;
  const run = (numbers) =>
    new Function(
      ...fieldNames,
      `${say.body}\nreturn { ${results.map(({ name }) => name).join(', ')} };`,
    )(...fieldNames.map((name) => numbers[name]));
  const start = Object.fromEntries(
    fields.map(({ name, value }) => [name, value]),
  );
  const round = (result) =>
    Object.fromEntries(
      Object.entries(result).map(([name, value]) => [
        name,
        Math.round(value * 100) / 100,
      ]),
    );
  const near = (result) =>
    `{ ${Object.entries(round(result))
      .map(([name, value]) => `${name}: expect.closeTo(${value}, 1)`)
      .join(', ')} }`;
  const other = { ...start, ...say.other };
  /** A number that changes the result when somebody moves it. */
  const moved = fields.find(({ name, value, min, max }) => {
    const end = value < max ? max : min;
    return run({ ...start, [name]: end })[main.name] !== run(start)[main.name];
  });
  const { from } = say;
  const base = from
    ? about(at, 'listing', { with: from.with })
    : alone(at, say);
  const amount = (value, unit) => `{{ ${shown(value, unit)} }}`;
  const FIELDS = `${constant(at.name)}_FIELDS`;
  const rest = others.length
    ? `<dl>
    ${others
      .map(
        ({ name, label, unit }) => `<div>
      <dt>{{ '${label}' | text }}</dt>
      <dd>${amount(`result().${name}`, unit)}</dd>
    </div>`,
      )
      .join('\n    ')}
  </dl>`
    : '';
  const REST = `dl { margin: 0; }
dl div { display: flex; justify-content: space-between; gap: calc(var(--space) * 3); padding-block: var(--space); }
dt { ${MUTED} }
dd { margin: 0; font-weight: 600; }`;
  const hint = say.hint ? `<p class="hint">{{ '${say.hint}' | text }}</p>` : '';
  return dress(
    at,
    say,
    { base: { ...base, inputs: [] } },
    {
      skeleton: 'form',
      options: fields.map((field) =>
        number(
          field.name,
          `${field.label} at first`,
          field.value,
          field.min,
          field.max,
        ),
      ),
      parts: [
        plain(
          `${at.name}Numbers`,
          `export interface ${at.name}Numbers {
${fields.map(({ name }) => `  readonly ${name}: number;`).join('\n')}
}

export interface ${at.name}Result {
${results.map(({ name, label }) => `  /** ${label}. */\n  readonly ${name}: number;`).join('\n')}
}

/** What people can change, and how far. */
export const ${FIELDS}: readonly PlayedNumber<keyof ${at.name}Numbers>[] = [
  ${fields.map(({ name, label, unit, min, max, step }) => `{ name: '${name}', label: ${quote(label)}, unit: '${unit}', min: ${min}, max: ${max}, step: ${step} }`).join(',\n  ')},
];

/** ${say.how ?? 'Works out what the numbers come to.'} */
export function ${workOut}({ ${fieldNames.join(', ')} }: ${at.name}Numbers): ${at.name}Result {
  ${say.body.trim().replaceAll('\n', '\n  ')}
  return { ${results.map(({ name }) => name).join(', ')} };
}
`,
          { isPrivate: true },
        ),
        spec(
          `${at.name}Numbers`,
          `describe(${workOut}, () => {
  it('works it out', () => {
    expect(${workOut}(${literal(start)})).toEqual(${near(run(start))});
  });

  it('follows what somebody changes', () => {
    expect(${workOut}(${literal(other)})).toEqual(${near(run(other))});
  });
});
`,
        ),
      ],
      inputs: [
        { name: 'numbers', type: `${at.name}Numbers`, value: 'numbers()' },
        { name: 'result', type: `${at.name}Result`, value: 'result()' },
      ],
      outputs: [
        {
          name: 'changed',
          type: `{ readonly name: keyof ${at.name}Numbers; readonly value: number }`,
          call: 'change($event)',
        },
      ],
      members: `  private readonly typed = signal<Partial<${at.name}Numbers>>({});
  protected readonly numbers = computed((): ${at.name}Numbers => {
    const { ${fieldNames.join(', ')} } = this.options;
    ${from ? `const listing = this.listing.hasValue() ? this.listing.value() : undefined;\n    ` : ''}return { ${fieldNames
      .map((name) =>
        from?.field === name
          ? `${name}: listing ? ${from.value} : ${name}`
          : name,
      )
      .join(', ')}, ...this.typed() };
  });
  protected readonly result = computed(() => ${workOut}(this.numbers()));

  protected change({ name, value }: { readonly name: keyof ${at.name}Numbers; readonly value: number }): void {
    this.typed.update((typed) => ({ ...typed, [name]: value }));
  }`,
      designs: {
        one: {
          doc: 'What people can change on one side, what it comes to on the other.',
          template: `<div class="both">
  <core-number-play [fields]="fields" [values]="numbers()" (changed)="changed.emit($event)" />
  <div class="result" aria-live="polite">
    <span>{{ '${main.label}' | text }}</span>
    <strong>${amount(`result().${main.name}`, main.unit)}</strong>
    ${rest}
    ${hint}
  </div>
</div>`,
          styles: `.both { display: grid; gap: calc(var(--space) * 6); }
@container (width >= 44rem) { .both { grid-template-columns: 3fr 2fr; } }
.result { align-self: start; ${BOX} }
.result strong { display: block; margin-block-end: calc(var(--space) * 3); font: 700 2rem / 1.2 var(--font-heading); }
${others.length ? REST : ''}
${hint && `.hint { margin: calc(var(--space) * 3) 0 0; ${MUTED} font-size: 0.8125rem; }`}`,
          members: `  protected readonly fields = ${FIELDS};`,
        },
      },
      proof: undefined,
      tests: [
        `  it('works it out again when somebody changes a number', async () => {
    mount${at.name}();
    const slider = await screen.findByRole('slider', { name: ${quote(moved.label)} });
    const result = () => screen.getByText(${quote(main.label)}).nextElementSibling?.textContent;
    const before = result();

    fireEvent.input(slider, { target: { value: '${moved.value < moved.max ? moved.max : moved.min}' } });

    await expect.poll(result).not.toBe(before);
  });`,
      ],
    },
  );
});

/**
 * A few questions that end in advice. Answers go from little to much, and so
 * does the advice.
 *
 * @param say.questions `Question | answer; answer; answer`
 * @param say.advice `Title | text`, from what suits little to what suits much
 * @param say.path where to go with it, @param say.linkLabel
 */
export const finder = family((at, say) => {
  const questions = say.questions.map((one) => {
    const [question, answers] = cells(one);
    return [question, answers.split(';').map((answer) => answer.trim())];
  });
  const advice = say.advice.map(cells);
  const type = `${at.name}Answers`;
  const link = say.path
    ? `<a dsButton [coreMarketLink]="'${say.path}'">{{ '${say.linkLabel}' | text }}</a>`
    : '';
  const result = `@if (advice(); as found) {
  <div class="advice" role="status">
    <span>{{ 'We would take' | text }}</span>
    <strong>{{ found.title | text }}</strong>
    <p>{{ found.text | text }}</p>
    ${link}
    <button type="button" dsButton variant="ghost" size="small" (click)="answered.emit([])">{{ 'Start again' | text }}</button>
  </div>
}`;
  const ADVICE = `.advice { display: grid; justify-items: start; gap: calc(var(--space) * 1); ${BOX} }
.advice span { ${MUTED} }
.advice strong { font: 600 1.375rem var(--font-heading); }
.advice p { margin: 0 0 calc(var(--space) * 3); }`;
  const ONE_BY_ONE = `  /** The first question without an answer. */
  protected readonly index = computed(() => this.answers().length);

  protected answer(answer: string): void {
    this.answered.emit([...this.answers(), answer]);
  }`;
  const first = questions.map(([, answers]) => answers[0]);
  return dress(
    at,
    say,
    { base: alone(at, say) },
    {
      skeleton: 'form',
      options: [
        items(
          'questions',
          'Questions, with answers from little to much',
          `${at.name}Question`,
          { text: 'text', answers: 'lines' },
          questions,
          { about: 'One question. The answers go from little to much.' },
        ),
        items(
          'advice',
          'Advice, from little to much',
          `${at.name}Advice`,
          { title: 'text', text: 'text' },
          advice,
          { about: 'What we would take, and why.' },
        ),
      ],
      parts: [
        plain(
          type,
          `/** What people answered, in the order of the questions. */
export type ${type} = readonly string[];`,
          { isPrivate: true },
        ),
      ],
      inputs: [
        { name: 'answers', type, value: 'answers()' },
        {
          name: 'advice',
          type: `${at.name}Advice | undefined`,
          value: 'advice()',
        },
      ],
      outputs: [{ name: 'answered', type, call: 'answers.set($event)' }],
      members: `  protected readonly answers = signal<${type}>([]);
  /** Each answer counts the same: many large ones lead to the last advice. */
  protected readonly advice = computed(() => {
    const { questions, advice } = this.options;
    const answers = this.answers();
    if (answers.filter(Boolean).length < questions.length) return undefined;
    const shares = questions.map((question, index) => {
      const at = question.answers.indexOf(answers[index]);
      return at / Math.max(1, question.answers.length - 1);
    });
    const share = shares.reduce((sum, one) => sum + one, 0) / shares.length;
    return advice[Math.round(share * (advice.length - 1))];
  });`,
      designs: {
        one: {
          doc: 'One question on the screen, the next one follows by itself.',
          template: `@if (options().questions[index()]; as question) {
  <ds-progress [label]="options().title | text" [value]="index()" [max]="options().questions.length" />
  <h3 [id]="id">{{ question.text | text }}</h3>
  <div class="answers" role="group" [attr.aria-labelledby]="id">
    @for (one of question.answers; track one) {
      <button type="button" dsButton variant="secondary" (click)="answer(one)">{{ one | text }}</button>
    }
  </div>
}
${result}`,
          styles: `:host { display: block; max-inline-size: 34rem; }
h3 { margin: calc(var(--space) * 4) 0; font: 600 1.25rem var(--font-heading); }
.answers { display: grid; gap: calc(var(--space) * 2); }
${ADVICE}`,
          members: `  protected readonly id = inject(UniqueIds).next('${at.prefix}-question');
${ONE_BY_ONE}`,
        },
      },
      proof: `${quote(questions[0][0])}, { selector: 'h3' }`,
      tests: [
        `  it('ends with advice', async () => {
    mount${at.name}();

    ${first.map((one) => `await userEvent.click(await screen.findByRole('button', { name: ${quote(one)} }));`).join('\n    ')}

    expect((await screen.findByRole('status')).textContent).toContain(${quote(advice[0][0])});
  });`,
        `  it('advises something else to who answers otherwise', async () => {
    mount${at.name}();

    ${questions.map(([, answers]) => `await userEvent.click(await screen.findByRole('button', { name: ${quote(answers.at(-1))} }));`).join('\n    ')}

    expect((await screen.findByRole('status')).textContent).toContain(${quote(advice.at(-1)[0])});
  });`,
      ],
    },
  );
});

/**
 * Parts to choose, and what they cost together.
 *
 * @param say.rows `Kind | Name | price`: one of each kind is chosen
 * @param say.fromPrice true to add the price of the listing
 * @param say.send `{ what, label, done }`: a form kind for the store's `send()`
 */
const PARTS = 'group:Kind|name:Name|price:Price:money';
export const builder = family(
  (at, given) => {
    const say = { columns: PARTS, ...given };
    const feed = rowsFrom(
      at,
      { rowsLabel: 'What there is to choose', ...say },
      'parts',
      'Part',
    );
    const translate = say.attribute ? '' : ' | text';
    const type = `${at.name}Group`;
    const part = `${at.name}Part`;
    const rows = say.rows.map(cells);
    const groups = [...new Set(rows.map(([group]) => group))];
    const firsts = groups.map((group) => rows.find(([one]) => one === group));
    const [changed] = rows.filter(([group]) => group === groups[0]).slice(1);
    const sum = (all) =>
      all.reduce((total, [, , price]) => total + Number(price), 0);
    const plainNumber = (value) => new Intl.NumberFormat('en').format(value);
    const price = (value) => `{{ ${value} | amount: 'money' }}`;
    const total = `<strong class="total" aria-live="polite">${price('total()')}</strong>`;
    const { send = {} } = say;
    const button = `<button type="button" dsButton [loading]="busy()" (click)="ordered.emit()">{{ '${send.label ?? 'Ask for this'}' | text }}</button>`;
    const pick = (group, one) =>
      `picked.emit({ group: ${group}, name: ${one} })`;
    const PICKED = `.total { font: 700 1.5rem var(--font-heading); font-variant-numeric: tabular-nums; }`;
    return dress(at, say, feed, {
      skeleton: 'form',
      injects: [feed.base.injects, !feed.base.injects && injectStore(at)]
        .filter(Boolean)
        .join('\n'),
      parts: [
        ...feed.parts,
        plain(
          type,
          `/** Parts of one kind, and the one that is chosen. */
export interface ${type} {
  readonly name: string;
  readonly parts: readonly ${part}[];
  readonly chosen: ${part};
}`,
          { isPrivate: true },
        ),
      ],
      inputs: [
        { name: 'groups', type: `readonly ${type}[]`, value: 'groups()' },
        { name: 'total', type: 'number', value: 'total()' },
        { name: 'busy', type: 'boolean', value: 'sending.isBusy()' },
      ],
      outputs: [
        {
          name: 'picked',
          type: '{ readonly group: string; readonly name: string }',
          call: 'pick($event)',
        },
        { name: 'ordered', call: 'order()' },
      ],
      members: `  private readonly choice = signal<Readonly<Record<string, string>>>({});
  protected readonly groups = computed((): readonly ${type}[] =>
    [...groupBy(${feed.value}, ({ group }) => group)].map(([name, parts]) => ({
      name,
      parts,
      chosen: parts.find((one) => one.name === this.choice()[name]) ?? parts[0],
    })),
  );
  protected readonly total = computed(() => this.groups().reduce((sum, { chosen }) => sum + chosen.price, 0));
  protected readonly sending = new Attempt();
  protected readonly isSent = signal(false);

  protected pick({ group, name }: { readonly group: string; readonly name: string }): void {
    this.choice.update((choice) => ({ ...choice, [group]: name }));
  }

  protected async order(): Promise<void> {
    const parts = Object.fromEntries(this.groups().map(({ name, chosen }) => [name, chosen.name]));
    this.isSent.set(await this.sending.run(() => this.store.send('${send.what ?? at.widget.replaceAll(' ', '-')}', { ...parts, total: this.total() }${say.attribute ? ', this.listingId' : ''})));
  }`,
      wrapDesigns: (inside) => `${inside}
@if (isSent()) {
  <ds-alert tone="success">{{ '${send.done ?? 'We have it. The seller answers with an offer.'}' | text }}</ds-alert>
} @else if (sending.problem(); as problem) {
  <ds-alert tone="danger">{{ problem | text }}</ds-alert>
}`,
      designs: {
        one: {
          doc: 'Every kind with all there is, and the total beside them.',
          template: `<div class="both">
  <div>
    @for (group of groups(); track group.name) {
      <ds-radio appearance="card" orientation="horizontal" [label]="group.name${translate}" [value]="group.chosen.name" (valueChange)="${pick('group.name', '$event')}">
        <h3>{{ group.name${translate} }}</h3>
        @for (part of group.parts; track part.name) {
          <ds-radio-option [value]="part.name">{{ part.name${translate} }} <small>${price('part.price')}</small></ds-radio-option>
        }
      </ds-radio>
    }
  </div>
  <aside>
    <span>{{ 'Together' | text }}</span>
    ${total}
    ${button}
  </aside>
</div>`,
          styles: `.both { display: grid; gap: calc(var(--space) * 6); }
@container (width >= 48rem) { .both { grid-template-columns: 1fr 16rem; } aside { position: sticky; inset-block-start: calc(var(--space) * 4); } }
h3 { flex-basis: 100%; margin: calc(var(--space) * 3) 0 0; font: 600 1.0625rem var(--font-heading); }
aside { display: grid; align-self: start; gap: calc(var(--space) * 2); ${BOX} }
small { ${MUTED} }
${PICKED}`,
        },
      },
      mount: {
        ...feed.base.mount,
        seed: feed.base.mount?.seed ?? seedOf(at, '{}'),
        providers: ['provideApiClientFake()'],
      },
      testing: [`${at.domain}/testing`],
      proof: `/${plainNumber(sum(firsts))}/`,
      tests: [
        changed &&
          `  it('adds up what somebody chooses', async () => {
    mount${at.name}();

    await userEvent.click(await screen.findByRole('radio', { name: /^${changed[1].replace(/[()+.?]/g, '\\$&')}/ }));

    expect((await screen.findAllByText(/${plainNumber(sum([changed, ...firsts.slice(1)]))}/)).length).toBeGreaterThan(0);
  });`,
        `  it('sends what was chosen', async () => {
    mount${at.name}();

    await userEvent.click(await screen.findByRole('button', { name: ${quote(send.label ?? 'Ask for this')} }));

    expect(await screen.findByText(${quote(send.done ?? 'We have it. The seller answers with an offer.')})).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(ApiClientFake).writes).toMatchObject([{ body: { answers: { total: ${sum(firsts)} } } }]);
  });`,
      ].filter(Boolean),
    });
  },
  (say) => attributesOf({ columns: PARTS, ...say }),
);

/**
 * A few offers beside each other.
 *
 * @param say.rows `Name | price | for whom | what is in it; one more; …`
 * @param say.per such as `a month`, @param say.best which one to point out, from 0
 * @param say.path where to go on, with the name as `plan`
 */
const PLANS =
  'name:Name|price:Price:money|text:For whom|includes:What is in it';
export const plans = family(
  (at, given) => {
    const say = {
      columns: PLANS,
      per: 'a month',
      best: 1,
      choose: 'Take it',
      ...given,
    };
    const feed = rowsFrom(at, { rowsLabel: 'Offers', ...say }, 'plans', 'Plan');
    const translate = say.attribute ? '' : ' | text';
    const rows = say.rows.map(cells);
    const [, second] = rows;
    const partsOf = (plan) => plan[3].split(';').map((one) => one.trim());
    const partOf = (plan) => partsOf(plan)[0].replace(/[()+.?/]/g, '\\$&');
    const price = `{{ plan.price | amount: 'money' }}`;
    const per = `<small>{{ '${say.per}' | text }}</small>`;
    const go = `<a dsButton wide [variant]="$index === ${say.best} ? 'primary' : 'secondary'" coreMarketLink="${say.path}" [marketLinkParams]="{ plan: plan.name }">{{ '${say.choose}' | text }}</a>`;
    const included = `<ul>
        @for (one of partsOf(plan); track one) {
          <li><ds-icon name="check" /> {{ one${translate} }}</li>
        }
      </ul>`;
    const LIST = `${PLAIN_LIST}
li { display: flex; gap: calc(var(--space) * 2); padding-block: calc(var(--space) / 2); }
li ds-icon { flex: none; color: var(--color-success); }`;
    const PARTS_OF = `  protected partsOf({ includes }: ${at.name}Plan): readonly string[] {
    return includes.split(';').map((one) => one.trim());
  }`;
    const PRICE = `.price { margin: calc(var(--space) * 2) 0; font: 700 1.75rem / 1.2 var(--font-heading); }
.price small { ${MUTED} font: 400 0.875rem var(--font-body); }`;
    return dress(at, say, feed, {
      skeleton: 'grid',
      designs: {
        columns: {
          doc: 'A box for each, the one most people take a little larger.',
          template: `<div class="plans">
  @for (plan of plans(); track plan.name) {
    <article [class.best]="$index === ${say.best}">
      @if ($index === ${say.best}) {
        <ds-badge tone="primary" variant="solid">{{ 'Most people take this' | text }}</ds-badge>
      }
      <h3>{{ plan.name${translate} }}</h3>
      <p>{{ plan.text${translate} }}</p>
      <p class="price">${price} ${per}</p>
      ${included}
      ${go}
    </article>
  }
</div>`,
          styles: `${LIST}
.plans { ${boxes('14rem')} align-items: center; }
article { display: grid; align-content: start; ${BOX} }
.best { border-color: var(--color-primary); padding-block: calc(var(--space) * 8); box-shadow: var(--shadow); }
ds-badge { justify-self: start; }
h3 { margin: calc(var(--space) * 2) 0 0; font: 600 1.25rem var(--font-heading); }
p { margin: 0; ${MUTED} }
${PRICE}
ul { margin-block-end: calc(var(--space) * 4); }`,
          members: PARTS_OF,
        },
        table: {
          doc: 'What is in which one, ticked off in a table.',
          template: `<ds-table-container [label]="options().title | text">
  <table dsTable>
    <thead>
      <tr>
        <th scope="col">{{ 'What is in it' | text }}</th>
        @for (plan of plans(); track plan.name) {
          <th scope="col"><span>{{ plan.name${translate} }}</span><br />${price} ${per}</th>
        }
      </tr>
    </thead>
    <tbody>
      @for (row of rows(); track row.part) {
        <tr>
          <th scope="row">{{ row.part${translate} }}</th>
          @for (has of row.has; track $index) {
            <td><ds-icon [name]="has ? 'check' : 'minus'" [label]="(has ? 'Yes' : 'No') | text" /></td>
          }
        </tr>
      }
    </tbody>
    <tfoot>
      <tr>
        <td></td>
        @for (plan of plans(); track plan.name) {
          <td>${go}</td>
        }
      </tr>
    </tfoot>
  </table>
</ds-table-container>`,
          styles: `tbody th { font-weight: 400; text-align: start; }
small { ${MUTED} font-weight: 400; }`,
          members: `${PARTS_OF}

  /** A larger offer usually says “All of …” instead of naming the same again. */
  protected readonly rows = computed(() => {
    const parts = this.plans().map((plan) => this.partsOf(plan));
    return [...new Set(parts.flat())].map((part) => ({ part, has: parts.map((all) => all.includes(part)) }));
  });`,
        },
      },
      mount: {
        ...feed.base.mount,
        seed: feed.base.mount?.seed ?? seedOf(at, '{}'),
      },
      testing: [`${at.domain}/testing`],
      tests: [
        `  it('goes on with the one somebody takes', async () => {
    mount${at.name}();

    const links = await screen.findAllByRole('link', { name: ${quote(say.choose)} });
    expect(links).toHaveLength(${rows.length});
    await expect.poll(() => new URL(links[1].getAttribute('href') ?? '', 'https://market.example').searchParams.get('plan')).toBe(${quote(second[0])});
  });`,
        `  it('ticks off what is in which one', async () => {
    mount${at.name}({ design: 'table' });

    const row = await screen.findByRole('row', { name: /^${partOf(second)}/ });
    expect([...row.querySelectorAll('ds-icon')].map((icon) => icon.getAttribute('aria-label') ?? icon.querySelector('[aria-label]')?.getAttribute('aria-label'))).toEqual(${literal(rows.map((plan) => (partsOf(plan).includes(partsOf(second)[0]) ? 'Yes' : 'No')))});
  });`,
      ],
    });
  },
  (say) => attributesOf({ columns: PLANS, ...say }),
);

/**
 * One of several to choose.
 *
 * @param say.rows `Name | what about it`, or say.of `{ entity, label, note, request }`
 *   for things of the store, as code about `one`
 * @param say.choose code that does something with the chosen `one`, if anything
 * @param say.testChosen how a test sees that it did
 * @param say.path where to go on with the choice, if anywhere, and say.next what the link says
 */
const CHOICES = 'name:Name|text:What about it';
export const picker = family(
  (at, given) => {
    const say = { columns: CHOICES, icon: 'check', ...given };
    const type = `${at.name}Choice`;
    const feed = say.of
      ? choicesOf(at, say)
      : rowsFrom(
          at,
          { rowsLabel: 'What to choose from', ...say },
          'rows',
          'Row',
        );
    const translate = say.of || say.attribute ? '' : ' | text';
    const [first, second] = say.of
      ? say.of.names
      : say.rows.map((row) => cells(row)[0]);
    const isChosen = 'choice.id === chosen()';
    return dress(
      at,
      say,
      { ...feed, inputs: [] },
      {
        skeleton: 'list',
        ...(say.path && {
          wrapDesigns: (inside) => `${inside}
<p class="next">
  <a dsButton coreMarketLink="${say.path}" [marketLinkParams]="{ ${say.attribute ? "listingId: listingId ?? '', " : ''}choice: chosen() }">{{ ${quote(say.next)} | text }}</a>
</p>`,
          styles: `${WITH_HEADING}
.next { margin: calc(var(--space) * 4) 0 0; }`,
        }),
        injects: [feed.base.injects, say.injects].filter(Boolean).join('\n'),
        parts: [
          plain(
            type,
            `/** One of the things to choose from. */
export interface ${type} {
  readonly id: string;
  readonly name: string;
  readonly text: string;
}`,
            { isPrivate: true },
          ),
          ...(feed.parts ?? []),
        ],
        inputs: [
          { name: 'choices', type: `readonly ${type}[]`, value: 'choices()' },
          { name: 'chosen', type: 'string', value: 'chosen()' },
        ],
        outputs: [{ name: 'picked', type: 'string', call: 'pick($event)' }],
        members: `${
          say.of
            ? feed.choices(type)
            : `  protected readonly choices = computed((): readonly ${type}[] =>
    ${feed.value}.map(({ name, text }) => ({ id: name, name, text })),
  );`
        }
  protected readonly chosen = linkedSignal(() => ${say.start ?? "this.choices()[0]?.id ?? ''"});

  protected pick(id: string): void {
    this.chosen.set(id);
    ${say.choose ?? ''}
  }`,
        designs: {
          list: {
            doc: 'All of them with what there is to say about each.',
            template: `<ds-radio appearance="card" [label]="options().title | text" [value]="chosen()" (valueChange)="picked.emit($event)">
  @for (choice of choices(); track choice.id) {
    <ds-radio-option [value]="choice.id" [description]="choice.text${translate}">{{ choice.name${translate} }}</ds-radio-option>
  }
</ds-radio>`,
          },
          tiles: {
            doc: 'Large tiles beside each other.',
            template: `<div class="tiles" role="group" [attr.aria-label]="options().title | text">
  @for (choice of choices(); track choice.id) {
    <button type="button" [attr.aria-pressed]="${isChosen}" (click)="picked.emit(choice.id)">
      <strong>{{ choice.name${translate} }}</strong>
      <small>{{ choice.text${translate} }}</small>
    </button>
  }
</div>`,
            styles: `.tiles { ${boxes('11rem')} }
button { display: grid; align-content: start; gap: var(--space); min-block-size: 6rem; padding: calc(var(--space) * 4); border: 2px solid var(--color-border); border-radius: var(--radius); background: var(--color-surface); color: inherit; font: inherit; text-align: start; cursor: pointer; }
button[aria-pressed='true'] { border-color: var(--color-primary); background: color-mix(in srgb, var(--color-primary) 8%, var(--color-surface)); }
small { ${MUTED} }`,
          },
        },
        mount: {
          ...feed.base.mount,
          seed: feed.base.mount?.seed ?? seedOf(at, '{}'),
          providers: say.providers ?? [],
          arrange: say.arrange,
        },
        testing: [`${at.domain}/testing`, ...(say.testing ?? [])],
        proof: `${quote(first)}, { exact: false }`,
        tests: [
          `  it('marks the one somebody picks', async () => {
    mount${at.name}({ design: 'tiles' });
    const other = await screen.findByRole('button', { name: /^${second.replace(/[()+.?/]/g, '\\$&')}/ });
    expect(other.getAttribute('aria-pressed')).toBe('false');

    await userEvent.click(other);

    await expect.poll(() => other.getAttribute('aria-pressed')).toBe('true');${say.testChosen ? `\n    ${say.testChosen}` : ''}
  });`,
          `  it('says about each what there is to say', async () => {
    mount${at.name}({ design: 'list' });

    await userEvent.click(await screen.findByRole('radio', { name: /^${second.replace(/[()+.?/]/g, '\\$&')}/ }));

    await expect.poll(() => screen.getAllByRole('radio').map((one) => one.getAttribute('aria-checked') ?? String((one as HTMLInputElement).checked)).filter((is) => is === 'true')).toHaveLength(1);
    expect(screen.getAllByRole('radio')).toHaveLength(${say.of ? say.of.names.length : say.rows.length});
  });`,
          ...(say.path
            ? [
                `  it('goes on with the choice', async () => {
    mount${at.name}({ design: 'tiles' });

    await userEvent.click(await screen.findByRole('button', { name: /^${second.replace(/[()+.?/]/g, '\\$&')}/ }));

    const next = screen.getByRole('link', { name: ${quote(say.next)} });
    await expect.poll(() => new URL(next.getAttribute('href') ?? '', 'https://market.example').searchParams.get('choice')).toBe(${say.of ? 'expect.any(String)' : quote(second)});
  });`,
              ]
            : []),
        ],
      },
    );
  },
  (say) => (say.of ? [] : attributesOf({ columns: CHOICES, ...say })),
);

function choicesOf(at, { of, empty }) {
  const entity = entityOf(of.entity);
  const { plural } = namesOf(entity);
  const base = several(at, of.entity, {
    request: of.request ?? '{ pageSize: 20 }',
    empty,
    seed: of.seed,
  });
  return {
    base: { ...base, inputs: [] },
    choices: (
      type,
    ) => `  protected readonly choices = computed((): readonly ${type}[] =>
    (this.${plural}.hasValue() ? (this.${plural}.value()?.items ?? []) : []).map((one) => ({ id: one.id, name: ${of.label}, text: ${of.note} })),
  );`,
  };
}

/** What somebody chose, and the way to go on with it. */
const CHOSEN = `${WITH_HEADING}
.chosen { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: calc(var(--space) * 3); margin: calc(var(--space) * 4) 0 0; padding: calc(var(--space) * 3) calc(var(--space) * 4); border-radius: var(--radius); background: color-mix(in srgb, var(--color-primary) 10%, var(--color-surface)); }`;

/**
 * Moments to choose from.
 *
 * @param say.rows `2026-03-14 | 10:00; 10:30`, one day each
 * @param say.path where to go on, with `day` and `time`
 */
const SLOTS = 'day:Day:day|times:Times, with ; between them';
export const slots = family(
  (at, given) => {
    const say = { columns: SLOTS, choose: 'Take this time', ...given };
    const feed = rowsFrom(
      at,
      { rowsLabel: 'Free times', ...say },
      'rows',
      'Row',
    );
    const type = `${at.name}Day`;
    const [first, second] = say.rows.map((row) => {
      const [day, times] = cells(row);
      return { day, times: times.split(';').map((time) => time.trim()) };
    });
    const day = `<time [attr.datetime]="one.day">{{ one.day | date }}</time>`;
    const button = `<button type="button" dsButton size="small" [variant]="isPicked(one.day, time) ? 'primary' : 'secondary'" [attr.aria-pressed]="isPicked(one.day, time)" (click)="picked.emit({ day: one.day, time })">{{ time }}</button>`;
    const IS_PICKED = `  protected isPicked(day: string, time: string): boolean {
    const moment = this.moment();
    return moment?.day === day && moment.time === time;
  }`;
    return dress(at, say, feed, {
      skeleton: 'grid',
      styles: CHOSEN,
      parts: [
        ...feed.parts,
        plain(
          type,
          `/** A day with free times. */
export interface ${type} {
  readonly day: string;
  readonly times: readonly string[];
}

export interface ${at.name}Moment {
  readonly day: string;
  readonly time: string;
}`,
          { isPrivate: true },
        ),
      ],
      inputs: [
        { name: 'days', type: `readonly ${type}[]`, value: 'days()' },
        {
          name: 'moment',
          type: `${at.name}Moment | undefined`,
          value: 'moment()',
        },
      ],
      outputs: [
        {
          name: 'picked',
          type: `${at.name}Moment`,
          call: 'moment.set($event)',
        },
      ],
      members: `  protected readonly days = computed((): readonly ${type}[] =>
    ${feed.value}.map(({ day, times }) => ({ day, times: times.split(';').map((time) => time.trim()).filter(Boolean) })),
  );
  protected readonly moment = signal<${at.name}Moment | undefined>(undefined);`,
      wrapDesigns: (inside) => `${inside}
@if (moment(); as chosen) {
  <p class="chosen" role="status">
    <strong>{{ chosen.day | date: 'full' }}, {{ chosen.time }}</strong>
    <a dsButton coreMarketLink="${say.path}" [marketLinkParams]="{ ${say.attribute ? "listingId: listingId ?? '', " : ''}day: chosen.day, time: chosen.time }">{{ '${say.choose}' | text }}</a>
  </p>
}`,
      designs: {
        one: {
          doc: 'A column for each day with its free times.',
          template: `<ol>
  @for (one of days(); track one.day) {
    <li>
      ${day}
      @for (time of one.times; track time) {
        ${button}
      } @empty {
        <small>{{ 'Nothing free' | text }}</small>
      }
    </li>
  }
</ol>`,
          styles: `${PLAIN_LIST}
ol { display: grid; grid-template-columns: repeat(auto-fit, minmax(6.5rem, 1fr)); gap: calc(var(--space) * 4) calc(var(--space) * 3); }
li { display: grid; align-content: start; gap: calc(var(--space) * 2); }
time { font-weight: 600; text-align: center; }
small { ${MUTED} text-align: center; }`,
          members: IS_PICKED,
        },
      },
      proof: undefined,
      tests: [
        `  it('goes on with the time somebody takes', async () => {
    mount${at.name}();
    const time = (await screen.findAllByRole('button', { name: '${second.times[0]}' }))[0];

    await userEvent.click(time);

    expect(await screen.findByRole('status')).toBeInstanceOf(HTMLElement);
    expect(time.getAttribute('aria-pressed')).toBe('true');
    await expect.poll(() => screen.getByRole('link', { name: ${quote(say.choose)} }).getAttribute('href')).toContain('/wheels/${say.path}?');
  });`,
        `  it('has a column for each day', async () => {
    mount${at.name}();

    const days = await screen.findAllByRole('listitem');
    expect(days).toHaveLength(${say.rows.length});
    expect(days[0].querySelectorAll('button')).toHaveLength(${first.times.filter(Boolean).length});
  });`,
      ],
    });
  },
  (say) => attributesOf({ columns: SLOTS, ...say }),
);

/**
 * Free and taken days.
 *
 * @param say.attribute of the listing that holds what is taken: `2026-07-01 | 2026-07-14`
 * @param say.path where to go on with `from` and `to`
 */
const TAKEN = 'from:Taken from:day|to:Until:day';
export const days = family(
  (at, given) => {
    const say = { columns: TAKEN, choose: 'Ask for these days', ...given };
    const base = about(at, 'listing', {
      with: `attributes: { ${quote(say.attribute.name)}: ${literal(say.rows)} }`,
    });
    const type = `${at.name}Stay`;
    const [taken] = say.rows.map(cells);
    const labels = `[previousLabel]="'Previous month' | text" [nextLabel]="'Next month' | text"`;
    const calendar = `<ds-calendar [language]="language()" [min]="today()" [range]="stay()" [unavailable]="isTaken()" ${labels} (picked)="picked.emit($event)" />`;
    return dress(
      at,
      say,
      {
        base: { ...base, inputs: [] },
        options: [
          text(
            'attribute',
            'Attribute that holds the taken days',
            say.attribute.name,
          ),
        ],
      },
      {
        skeleton: 'picture',
        styles: CHOSEN,
        parts: [
          plain(
            type,
            `/** The days somebody wants. \`to\` stays empty until the second one is picked. */
export type ${type} = DayRange;`,
            { isPrivate: true },
          ),
        ],
        injects: `${base.injects}\n  private readonly market = inject(MarketStore);`,
        inputs: [
          { name: 'taken', type: 'readonly DayRange[]', value: 'taken()' },
          { name: 'stay', type: `${type} | null`, value: 'stay()' },
          { name: 'isTaken', type: '(day: Day) => boolean', value: 'isTaken' },
          { name: 'today', type: 'Day', value: 'today' },
          {
            name: 'language',
            type: 'string',
            value: 'language()',
          },
        ],
        outputs: [{ name: 'picked', type: 'Day', call: 'pick($event)' }],
        members: `  protected readonly language = computed(() => this.market.configuration().language);
  protected readonly today = toDay(new Date());
  protected readonly taken = computed((): readonly DayRange[] =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(([from = '', to = from]) => ({ from, to }))
      : [],
  );
  protected readonly isTaken = (day: Day): boolean =>
    this.taken().some(({ from, to }) => day >= from && day <= to);
  protected readonly stay = signal<${type} | null>(null);
  protected readonly nights = computed(() => {
    const stay = this.stay();
    return stay?.to ? daysBetween(stay.from, stay.to) : 0;
  });

  /** The first press is the start, the second the end. Taken days can’t lie between. */
  protected pick(day: Day): void {
    const stay = this.stay();
    const isEnd =
      stay && !stay.to && day > stay.from && !this.taken().some((taken) => rangesOverlap(taken, { from: stay.from, to: day }));
    this.stay.set(isEnd ? { from: stay.from, to: day } : { from: day, to: '' });
  }`,
        wrapDesigns: (inside) => `${inside}
@if (nights() && stay(); as chosen) {
  <p class="chosen" role="status">
    <strong>{{ chosen.from | date }} – {{ chosen.to | date }}</strong>
    {{ '{count} nights' | text: { count: nights() } }}
    <a dsButton coreMarketLink="${say.path}" [marketLinkParams]="{ listingId: listingId ?? '', from: chosen.from, to: chosen.to }">{{ '${say.choose}' | text }}</a>
  </p>
}`,
        designs: {
          one: {
            doc: 'A calendar, with what the colours mean beside it.',
            template: `<div class="both">
  ${calendar}
  <ul>
    <li>{{ 'Press the first day, then the last' | text }}</li>
    <li class="taken">{{ 'Taken' | text }}</li>
    @for (one of taken(); track one.from) {
      <li><small>{{ one.from | date }} – {{ one.to | date }}</small></li>
    }
  </ul>
</div>`,
            styles: `${PLAIN_LIST}
.both { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 6); }
ul { flex: 1 1 12rem; }
li { padding-block: calc(var(--space) / 2); }
.taken { ${MUTED} text-decoration: line-through; }
small { ${MUTED} }`,
          },
        },
        mount: {
          ...base.mount,
          emptySeed: undefined,
          after: `
beforeEach(() => vi.useFakeTimers({ toFake: ['Date'], now: new Date('${taken[0].slice(0, 8)}01T12:00:00Z') }));
afterEach(() => vi.useRealTimers());
`,
        },
        testing: [...base.testing],
        proof: undefined,
        tests: [
          `  it('goes on with the days somebody picks', async () => {
    mount${at.name}();
    const days = await screen.findAllByRole('gridcell');
    const free = days.flatMap((day) => [...day.querySelectorAll('button:not([aria-disabled="true"]):not(:disabled)')]);

    await userEvent.click(free[0]);
    await userEvent.click(free[2]);

    expect((await screen.findByRole('status')).textContent).toContain('2 nights');
  });`,
          `  it('says which days are taken', async () => {
    mount${at.name}();

    await screen.findByText('Taken');
    expect(screen.getAllByText(/ – /)).toHaveLength(${say.rows.length});
  });`,
        ],
      },
    );
  },
  (say) => attributesOf({ columns: TAKEN, ...say }),
);
