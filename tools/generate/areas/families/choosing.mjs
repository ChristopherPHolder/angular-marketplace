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
  const { from } = say;
  const base = from
    ? about(at, 'listing', { with: from.with })
    : alone(at, say);
  const amount = (value, unit) => `{{ ${shown(value, unit)} }}`;
  const FIELDS = `${constant(at.name)}_FIELDS`;
  const slider = `<ds-slider [label]="field.label | text" [min]="field.min" [max]="field.max" [step]="field.step" [value]="numbers()[field.name]" (valueChange)="changed.emit({ name: field.name, value: $event })" />`;
  const said = `@switch (field.unit) {
        @case ('money') { {{ { amount: numbers()[field.name], currency: currency() } | money }} }
        @default { {{ numbers()[field.name] | number }} {{ field.unit | text }} }
      }`;
  const input = `<ds-number-input [label]="field.label | text" [min]="field.min" [max]="field.max" [step]="field.step" [value]="numbers()[field.name]" [decreaseLabel]="'Less' | text" [increaseLabel]="'More' | text" (valueChange)="changed.emit({ name: field.name, value: $event ?? field.min })" />`;
  const controls = `@for (field of fields; track field.name) {
    <div class="field">
      <span class="name">{{ field.label | text }}</span>
      <output>${said}</output>
      ${slider}
    </div>
  }`;
  const FIELD_STYLES = `.field { display: grid; grid-template-columns: 1fr auto; gap: 0 calc(var(--space) * 3); margin-block-end: calc(var(--space) * 4); }
.field ds-slider { grid-column: 1 / -1; }
output { font-weight: 600; font-variant-numeric: tabular-nums; }`;
  const MEMBER = `  protected readonly fields = ${FIELDS};`;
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
  const HINT = `.hint { margin: calc(var(--space) * 3) 0 0; ${MUTED} font-size: 0.8125rem; }`;
  return dress(
    at,
    say,
    { base: { ...base, inputs: [] } },
    {
      headless: ['one line'],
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

/** One number somebody changed. */
export interface ${at.name}Change {
  readonly name: keyof ${at.name}Numbers;
  readonly value: number;
}

export interface ${at.name}Result {
${results.map(({ name, label }) => `  /** ${label}. */\n  readonly ${name}: number;`).join('\n')}
}

/** What people can change, and how far. */
export const ${FIELDS} = [
  ${fields.map(({ name, label, unit, min, max, step }) => `{ name: '${name}', label: ${quote(label)}, unit: '${unit}', min: ${min}, max: ${max}, step: ${step} }`).join(',\n  ')},
] as const;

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
          type: `${at.name}Change`,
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

  protected change({ name, value }: ${at.name}Change): void {
    this.typed.update((typed) => ({ ...typed, [name]: value }));
  }`,
      designs: {
        full: {
          doc: 'Everything to change on one side, what it comes to on the other.',
          template: `<div class="both">
  <div>
    ${controls}
  </div>
  <div class="result" aria-live="polite">
    <span>{{ '${main.label}' | text }}</span>
    <strong>${amount(`result().${main.name}`, main.unit)}</strong>
    ${rest}
    ${hint}
  </div>
</div>`,
          styles: `.both { display: grid; gap: calc(var(--space) * 6); }
@container (width >= 44rem) { .both { grid-template-columns: 3fr 2fr; } }
${FIELD_STYLES}
.result { align-self: start; ${BOX} }
.result strong { display: block; margin-block-end: calc(var(--space) * 3); font: 700 2rem / 1.2 var(--font-heading); }
${REST}
${HINT}`,
          members: MEMBER,
        },
        compact: {
          doc: 'The result, and the numbers behind it when somebody wants to change them.',
          template: `<p>
  {{ '${main.label}' | text }}
  <strong aria-live="polite">${amount(`result().${main.name}`, main.unit)}</strong>
  <button type="button" dsButton variant="ghost" size="small" [attr.aria-expanded]="isOpen()" (click)="isOpen.set(!isOpen())">{{ 'Change the numbers' | text }}</button>
</p>
@if (isOpen()) {
  @for (field of fields; track field.name) {
    <div class="field">
      <span>{{ field.label | text }}</span>
      ${input}
    </div>
  }
}`,
          styles: `p { display: flex; flex-wrap: wrap; align-items: baseline; gap: calc(var(--space) * 2); margin: 0; }
strong { font: 600 1.25rem var(--font-heading); }
.field { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: calc(var(--space) * 2); padding-block: calc(var(--space) * 1); }`,
          members: `${MEMBER}
  protected readonly isOpen = signal(false);`,
        },
        sliders: {
          doc: 'The result large on top, with sliders below it to play with.',
          template: `<p class="large" aria-live="polite"><strong>${amount(`result().${main.name}`, main.unit)}</strong> {{ '${main.label}' | text }}</p>
<div class="fields">
  ${controls}
</div>
${hint}`,
          styles: `.large { display: grid; margin: 0 0 calc(var(--space) * 5); text-align: center; }
.large strong { color: var(--color-primary); font: 700 clamp(2rem, 10cqi, 3.5rem) / 1.1 var(--font-heading); }
.fields { max-inline-size: 34rem; margin-inline: auto; }
${FIELD_STYLES}
${HINT}`,
          members: MEMBER,
        },
        breakdown: {
          doc: 'A bill: every number on a line of its own, the result below them.',
          template: `<table>
  <tbody>
    @for (field of fields; track field.name) {
      <tr>
        <th scope="row">{{ field.label | text }}</th>
        <td>${said}</td>
      </tr>
    }
  </tbody>
  <tfoot>
    ${[...others, main]
      .map(
        ({
          name,
          label,
          unit,
        }) => `<tr${name === main.name ? ' class="main"' : ''}>
      <th scope="row">{{ '${label}' | text }}</th>
      <td>${amount(`result().${name}`, unit)}</td>
    </tr>`,
      )
      .join('\n    ')}
  </tfoot>
</table>
${hint}`,
          styles: `table { inline-size: 100%; max-inline-size: 34rem; border-collapse: collapse; }
th { font-weight: 400; text-align: start; }
td { text-align: end; font-variant-numeric: tabular-nums; }
th, td { padding-block: calc(var(--space) * 2); border-block-end: 1px dashed var(--color-border); }
tfoot tr:first-child > * { border-block-start: 2px solid var(--color-text); }
.main > * { border: 0; font: 700 1.25rem var(--font-heading); }
${HINT}`,
          members: MEMBER,
        },
        'one line': {
          doc: 'The result in a strip, with the most important number to change.',
          template: `<div class="strip">
  @let field = fields[0];
  <span>{{ options().title | text }}</span>
  ${input}
  <strong aria-live="polite">${amount(`result().${main.name}`, main.unit)}</strong>
</div>`,
          styles: `.strip { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: calc(var(--space) * 3); padding: calc(var(--space) * 3) calc(var(--space) * 4); border-radius: var(--radius); background: color-mix(in srgb, var(--color-primary) 10%, var(--color-surface)); }
strong { font: 600 1.375rem var(--font-heading); }`,
          members: MEMBER,
        },
      },
      proof: undefined,
      tests: [
        `  it.each(${literal(['full', 'compact', 'sliders', 'breakdown'])})('says what it comes to as “%s”', async (design) => {
    mount${at.name}({ design });

    expect((await screen.findAllByText(${quote(main.label)}, { exact: false })).length).toBeGreaterThan(0);
  });`,
        `  it('works it out again when somebody changes a number', async () => {
    mount${at.name}({ design: 'one-line' });
    const more = await screen.findByRole('button', { name: 'More' });
    const result = () => document.querySelector('strong')?.textContent;
    const before = result();

    await userEvent.click(more);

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
  const answer = `<ds-radio appearance="card" [label]="question.text | text" [value]="answers()[index()] ?? ''" (valueChange)="answer($event)">
    @for (one of question.answers; track one) {
      <ds-radio-option [value]="one">{{ one | text }}</ds-radio-option>
    }
  </ds-radio>`;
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
      headless: ['short'],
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
        full: {
          doc: 'All questions below each other, and the advice once all are answered.',
          template: `@for (question of options().questions; track question.text) {
  <fieldset>
    <legend>{{ question.text | text }}</legend>
    <ds-segmented-control [label]="question.text | text" [value]="answers()[$index] ?? ''" (valueChange)="answer($index, $event)">
      @for (one of question.answers; track one) {
        <ds-segmented-option [value]="one">{{ one | text }}</ds-segmented-option>
      }
    </ds-segmented-control>
  </fieldset>
}
${result}`,
          styles: `fieldset { min-inline-size: 0; margin: 0 0 calc(var(--space) * 5); padding: 0; border: 0; }
legend { padding: 0; margin-block-end: calc(var(--space) * 2); font-weight: 600; }
${ADVICE}`,
          members: `  protected answer(index: number, answer: string): void {
    const answers = this.options().questions.map((_, at) => (at === index ? answer : (this.answers()[at] ?? '')));
    this.answered.emit(answers);
  }`,
        },
        compact: {
          doc: 'Folded away behind one question.',
          template: `<details>
  <summary>{{ options().questions[0].text | text }}</summary>
  @if (options().questions[index()]; as question) {
    <p>{{ question.text | text }}</p>
    <div class="answers">
      @for (one of question.answers; track one) {
        <button type="button" dsButton variant="secondary" size="small" (click)="answer(one)">{{ one | text }}</button>
      }
    </div>
  }
  ${result}
</details>`,
          styles: `summary { cursor: pointer; font-weight: 600; }
.answers { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2); }
${ADVICE}`,
          members: ONE_BY_ONE,
        },
        'one at a time': {
          doc: 'One question on the screen, the next one follows by itself.',
          template: `@if (options().questions[index()]; as question) {
  <ds-progress [label]="options().title | text" [value]="index()" [max]="options().questions.length" />
  <h3>{{ question.text | text }}</h3>
  ${answer}
}
${result}`,
          styles: `:host { display: block; max-inline-size: 34rem; }
h3 { margin: calc(var(--space) * 4) 0; font: 600 1.25rem var(--font-heading); }
${ADVICE}`,
          members: ONE_BY_ONE,
        },
        cards: {
          doc: 'Large answers to press, for a page people come to for this.',
          template: `@if (options().questions[index()]; as question) {
  <h3>{{ question.text | text }}</h3>
  <div class="answers">
    @for (one of question.answers; track one) {
      <button type="button" (click)="answer(one)">{{ one | text }}</button>
    }
  </div>
}
${result}`,
          styles: `h3 { margin: 0 0 calc(var(--space) * 5); font: 600 clamp(1.25rem, 5cqi, 1.75rem) var(--font-heading); text-align: center; }
.answers { ${boxes('10rem')} }
.answers button { min-block-size: 7rem; padding: calc(var(--space) * 4); border: 2px solid var(--color-border); border-radius: var(--radius); background: var(--color-surface); color: inherit; font: 600 1.0625rem var(--font-body); cursor: pointer; transition: border-color var(--motion); }
@media (hover: hover) { .answers button:hover { border-color: var(--color-primary); } }
${ADVICE}`,
          members: ONE_BY_ONE,
        },
        short: {
          doc: 'Lists to choose from on one line, for above a list of results.',
          template: `<div class="line">
  @for (question of options().questions; track question.text) {
    <select dsSelect [attr.aria-label]="question.text | text" [value]="answers()[$index] ?? ''" (valueChange)="answer($index, $event)">
      <option value="">{{ question.text | text }}</option>
      @for (one of question.answers; track one) {
        <option [value]="one">{{ one | text }}</option>
      }
    </select>
  }
</div>
${result}`,
          styles: `.line { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2); margin-block-end: calc(var(--space) * 3); }
select { flex: 1 1 10rem; }
${ADVICE}`,
          members: `  protected answer(index: number, answer: string): void {
    const answers = this.options().questions.map((_, at) => (at === index ? answer : (this.answers()[at] ?? '')));
    this.answered.emit(answers);
  }`,
        },
      },
      proof: `${quote(questions[0][0])}, { selector: 'legend, summary, h3, option' }`,
      tests: [
        `  it('ends with advice', async () => {
    mount${at.name}({ design: 'cards' });

    ${first.map((one) => `await userEvent.click(await screen.findByRole('button', { name: ${quote(one)} }));`).join('\n    ')}

    expect((await screen.findByRole('status')).textContent).toContain(${quote(advice[0][0])});
  });`,
        `  it('advises something else to who answers otherwise', async () => {
    mount${at.name}({ design: 'cards' });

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
    const price = (value) =>
      `{{ { amount: ${value}, currency: currency() } | money }}`;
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
        full: {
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
        compact: {
          doc: 'A list to choose from for each kind.',
          template: `@for (group of groups(); track group.name) {
  <label>
    {{ group.name${translate} }}
    <select dsSelect [value]="group.chosen.name" (valueChange)="${pick('group.name', '$event')}">
      @for (part of group.parts; track part.name) {
        <option [value]="part.name">{{ part.name${translate} }}</option>
      }
    </select>
  </label>
}
<div class="end">${total} ${button}</div>`,
          styles: `:host { display: grid; gap: calc(var(--space) * 3); max-inline-size: 26rem; }
label { display: grid; gap: var(--space); font-weight: 600; }
.end { display: flex; justify-content: space-between; align-items: center; }
${PICKED}`,
        },
        steps: {
          doc: 'One kind after the other, with the total always in sight.',
          template: `@let group = groups()[index()];
<ds-progress [label]="options().title | text" [value]="index() + 1" [max]="groups().length" />
<h3>{{ index() + 1 }}. {{ group.name${translate} }}</h3>
<div class="tiles">
  @for (part of group.parts; track part.name) {
    <button type="button" [attr.aria-pressed]="part === group.chosen" (click)="${pick('group.name', 'part.name')}">{{ part.name${translate} }} <small>${price('part.price')}</small></button>
  }
</div>
<div class="end">
  <button type="button" dsButton variant="secondary" [disabled]="index() === 0" (click)="index.set(index() - 1)">{{ 'Back' | text }}</button>
  ${total}
  @if (index() < groups().length - 1) {
    <button type="button" dsButton (click)="index.set(index() + 1)">{{ 'Next' | text }}</button>
  } @else {
    ${button}
  }
</div>`,
          styles: `h3 { margin: calc(var(--space) * 4) 0 calc(var(--space) * 3); font: 600 1.25rem var(--font-heading); }
.tiles { ${boxes('10rem')} }
.tiles button { display: grid; gap: var(--space); padding: calc(var(--space) * 4); border: 2px solid var(--color-border); border-radius: var(--radius); background: var(--color-surface); color: inherit; font: inherit; text-align: start; cursor: pointer; }
.tiles [aria-pressed='true'] { border-color: var(--color-primary); }
small { ${MUTED} }
.end { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: calc(var(--space) * 3); margin-block-start: calc(var(--space) * 5); }
${PICKED}`,
          members: '  protected readonly index = signal(0);',
        },
        tiles: {
          doc: 'Everything at once as tiles, chosen ones filled.',
          template: `@for (group of groups(); track group.name) {
  <h3>{{ group.name${translate} }}</h3>
  <ds-chip-group [label]="group.name${translate}">
    @for (part of group.parts; track part.name) {
      <ds-chip selectable [selected]="part === group.chosen" (selectedChange)="${pick('group.name', 'part.name')}">{{ part.name${translate} }} · ${price('part.price')}</ds-chip>
    }
  </ds-chip-group>
}
<div class="end">${total} ${button}</div>`,
          styles: `h3 { margin: calc(var(--space) * 4) 0 calc(var(--space) * 2); font: 600 1rem var(--font-heading); }
.end { display: flex; justify-content: space-between; align-items: center; margin-block-start: calc(var(--space) * 5); padding-block-start: calc(var(--space) * 4); border-block-start: 1px solid var(--color-border); }
${PICKED}`,
        },
        receipt: {
          doc: 'Like a receipt: what is chosen line by line, each with a list to change it.',
          template: `<div class="receipt">
  @for (group of groups(); track group.name) {
    <div>
      <span>{{ group.name${translate} }}</span>
      <select [attr.aria-label]="group.name${translate}" (change)="${pick('group.name', '$any($event.target).value')}">
        @for (part of group.parts; track part.name) {
          <option [value]="part.name" [selected]="part === group.chosen">{{ part.name${translate} }}</option>
        }
      </select>
      <span>${price('group.chosen.price')}</span>
    </div>
  }
  <div class="sum"><span>{{ 'Together' | text }}</span> ${total}</div>
  ${button}
</div>`,
          styles: `.receipt { display: grid; gap: calc(var(--space) * 2); max-inline-size: 28rem; padding: calc(var(--space) * 5); background: var(--color-surface); box-shadow: var(--shadow); font-variant-numeric: tabular-nums; }
.receipt > div { display: grid; grid-template-columns: 1fr auto; padding-block-end: calc(var(--space) * 2); border-block-end: 1px dashed var(--color-border); }
select { grid-column: 1; grid-row: 2; justify-self: start; min-block-size: 44px; padding: 0; border: 0; background: none; color: inherit; font: 600 1rem var(--font-body); }
.sum { align-items: center; }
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
    mount${at.name}({ design: 'tiles' });

    await userEvent.click(await screen.findByRole('button', { name: /^${changed[1].replace(/[()+.?]/g, '\\$&')}/ }));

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
    const price = `{{ { amount: plan.price, currency: currency() } | money }}`;
    const per = `<small>{{ '${say.per}' | text }}</small>`;
    const go = (looks) =>
      `<a dsButton ${looks} coreMarketLink="${say.path}" [marketLinkParams]="{ plan: plan.name }">{{ '${say.choose}' | text }}</a>`;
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
        full: {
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
      ${go(`wide [variant]="$index === ${say.best} ? 'primary' : 'secondary'"`)}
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
        compact: {
          doc: 'Name and price on a line each.',
          template: `<ul>
  @for (plan of plans(); track plan.name) {
    <li><strong>{{ plan.name${translate} }}</strong> <span>${price} ${per}</span> ${go('size="small" variant="ghost"')}</li>
  }
</ul>`,
          styles: `${PLAIN_LIST}
li { display: grid; grid-template-columns: 1fr auto auto; align-items: center; gap: calc(var(--space) * 3); border-block-end: 1px solid var(--color-border); }
small { ${MUTED} }`,
        },
        columns: {
          doc: 'Without boxes: only columns with a line between them.',
          template: `<div class="columns">
  @for (plan of plans(); track plan.name) {
    <section>
      <h3>{{ plan.name${translate} }}</h3>
      <p class="price">${price} ${per}</p>
      ${included}
      ${go('variant="ghost"')}
    </section>
  }
</div>`,
          styles: `${LIST}
.columns { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr)); row-gap: calc(var(--space) * 6); }
section { padding-inline: calc(var(--space) * 5); border-inline-start: 1px solid var(--color-border); }
h3 { margin: 0; font: 600 1.0625rem var(--font-heading); }
${PRICE}`,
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
        picker: {
          doc: 'One at a time, switched above it, for narrow places.',
          template: `<ds-segmented-control stretched [label]="options().title | text" [(value)]="chosen">
  @for (plan of plans(); track plan.name) {
    <ds-segmented-option [value]="plan.name">{{ plan.name${translate} }}</ds-segmented-option>
  }
</ds-segmented-control>
@if (plan(); as plan) {
  <p class="price">${price} ${per}</p>
  <p>{{ plan.text${translate} }}</p>
  ${included}
  ${go('wide')}
}`,
          styles: `${LIST}
:host { display: block; max-inline-size: 26rem; ${BOX} }
${PRICE}
ul { margin-block: calc(var(--space) * 3); }`,
          members: `${PARTS_OF}

  protected readonly chosen = linkedSignal(() => (this.plans()[${say.best}] ?? this.plans()[0]).name);
  protected readonly plan = computed(() => this.plans().find(({ name }) => name === this.chosen()));`,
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
        `  it('switches between them where there is little room', async () => {
    mount${at.name}({ design: 'picker' });

    await userEvent.click(await screen.findByRole('radio', { name: ${quote(rows[0][0])} }));

    expect(await screen.findByText(${quote(rows[0][2])})).toBeInstanceOf(HTMLElement);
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
          full: {
            doc: 'All of them with what there is to say about each.',
            template: `<ds-radio appearance="card" [label]="options().title | text" [value]="chosen()" (valueChange)="picked.emit($event)">
  @for (choice of choices(); track choice.id) {
    <ds-radio-option [value]="choice.id" [description]="choice.text${translate}">{{ choice.name${translate} }}</ds-radio-option>
  }
</ds-radio>`,
          },
          compact: {
            doc: 'A list that opens on pressing it.',
            template: `<select dsSelect [attr.aria-label]="options().title | text" [value]="chosen()" (valueChange)="picked.emit($event)">
  @for (choice of choices(); track choice.id) {
    <option [value]="choice.id">{{ choice.name${translate} }}</option>
  }
</select>`,
            styles: 'select { max-inline-size: 22rem; }',
          },
          menu: {
            doc: 'A button with the chosen one, which opens a menu.',
            template: `<div class="menu">
  <button type="button" dsButton variant="secondary" interactionOpeningMenu [menu]="menu" [(open)]="isOpen">
    {{ name() }} <ds-icon name="chevron-down" />
  </button>
  <ds-menu #menu class="list" [hidden]="!isOpen()" [label]="options().title | text" (dismissed)="isOpen.set(false)" (chosen)="isOpen.set(false)">
    @for (choice of choices(); track choice.id) {
      <button type="button" dsMenuItem [checked]="${isChosen}" (click)="picked.emit(choice.id)">{{ choice.name${translate} }}</button>
    }
  </ds-menu>
</div>`,
            styles: `.menu { position: relative; inline-size: fit-content; }
.list { position: absolute; inset-block-start: 100%; z-index: 2; min-inline-size: 100%; }
[hidden] { display: none; }`,
            members: `  protected readonly isOpen = signal(false);
  protected readonly name = computed(() => this.choices().find(({ id }) => id === this.chosen())?.name ?? '');`,
          },
          list: {
            doc: 'Lines to press, with a mark at the chosen one.',
            template: `<ul>
  @for (choice of choices(); track choice.id) {
    <li>
      <button type="button" [attr.aria-pressed]="${isChosen}" (click)="picked.emit(choice.id)">
        <span><strong>{{ choice.name${translate} }}</strong> <small>{{ choice.text${translate} }}</small></span>
        @if (${isChosen}) {
          <ds-icon name="${say.icon}" />
        }
      </button>
    </li>
  }
</ul>`,
            styles: `${PLAIN_LIST}
button { display: flex; justify-content: space-between; align-items: center; inline-size: 100%; min-block-size: 44px; padding: calc(var(--space) * 3) 0; border: 0; border-block-end: 1px solid var(--color-border); background: none; color: inherit; font: inherit; text-align: start; cursor: pointer; }
strong, small { display: block; }
[aria-pressed='true'] strong { color: var(--color-primary); }
small { ${MUTED} }`,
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
          `  it('closes the menu after a choice', async () => {
    mount${at.name}({ design: 'menu' });
    const button = await screen.findByRole('button', { name: ${quote(first)} });
    await userEvent.click(button);
    await expect.poll(() => button.getAttribute('aria-expanded')).toBe('true');

    await userEvent.click(await screen.findByRole('menuitemradio', { name: ${quote(second)} }));

    await expect.poll(() => button.getAttribute('aria-expanded')).toBe('false');
    expect(button.textContent).toContain(${quote(second)});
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
    const button = (looks) =>
      `<button type="button" dsButton size="small" ${looks} [variant]="isPicked(one.day, time) ? 'primary' : 'secondary'" [attr.aria-pressed]="isPicked(one.day, time)" (click)="picked.emit({ day: one.day, time })">{{ time }}</button>`;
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
        full: {
          doc: 'A column for each day with its free times.',
          template: `<ol>
  @for (one of days(); track one.day) {
    <li>
      ${day}
      @for (time of one.times; track time) {
        ${button('')}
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
        compact: {
          doc: 'Two lists: first the day, then the time.',
          template: `<div class="lists">
  <select dsSelect [attr.aria-label]="'Day' | text" [(value)]="day">
    @for (one of days(); track one.day) {
      <option [value]="one.day">{{ one.day | date }}</option>
    }
  </select>
  <select dsSelect [attr.aria-label]="'Time' | text" [value]="moment()?.time ?? ''" (valueChange)="picked.emit({ day: day(), time: $event })">
    <option value="" disabled>{{ 'Time' | text }}</option>
    @for (time of times(); track time) {
      <option [value]="time">{{ time }}</option>
    }
  </select>
</div>`,
          styles: `.lists { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2); }
select { flex: 1 1 8rem; }`,
          members: `  protected readonly day = linkedSignal(() => this.days()[0].day);
  protected readonly times = computed(() => this.days().find(({ day }) => day === this.day())?.times ?? []);`,
        },
        week: {
          doc: 'The days as tabs, for many times on few days.',
          template: `<ds-tabs look="boxed" [label]="options().title | text">
  @for (one of days(); track one.day) {
    <ds-tab [value]="one.day" [label]="one.day | date" [badge]="one.times.length">
      <div class="times">
        @for (time of one.times; track time) {
          ${button('')}
        }
      </div>
    </ds-tab>
  }
</ds-tabs>`,
          styles: `.times { display: grid; grid-template-columns: repeat(auto-fill, minmax(5rem, 1fr)); gap: calc(var(--space) * 2); padding-block: calc(var(--space) * 4); }`,
          members: IS_PICKED,
        },
        list: {
          doc: 'One line for each day.',
          template: `<ul>
  @for (one of days(); track one.day) {
    <li>
      ${day}
      <div>
        @for (time of one.times; track time) {
          ${button('')}
        }
      </div>
    </li>
  }
</ul>`,
          styles: `${PLAIN_LIST}
li { display: grid; grid-template-columns: 7rem 1fr; align-items: baseline; gap: calc(var(--space) * 3); padding-block: calc(var(--space) * 3); border-block-end: 1px solid var(--color-border); }
div { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2); }
time { font-weight: 600; }`,
          members: IS_PICKED,
        },
        'next free': {
          doc: 'Only the first free time, for who is in a hurry.',
          template: `@if (next(); as one) {
  <p>
    <ds-icon name="clock" />
    <span>{{ 'Next free' | text }} <strong>{{ one.day | date }}, {{ one.time }}</strong></span>
    <button type="button" dsButton variant="secondary" (click)="picked.emit(one)">{{ 'That suits me' | text }}</button>
  </p>
}`,
          styles: `p { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 3); margin: 0; ${BOX} }
span { flex: 1 1 10rem; }
strong { display: block; font: 600 1.25rem var(--font-heading); }
ds-icon { color: var(--color-primary); }`,
          members: `  protected readonly next = computed(() => {
    const free = this.days().find(({ times }) => times.length);
    return free && { day: free.day, time: free.times[0] };
  });`,
        },
      },
      proof: undefined,
      tests: [
        `  it.each(['full', 'list'])('goes on with the time somebody takes as “%s”', async (design) => {
    mount${at.name}({ design });

    await userEvent.click((await screen.findAllByRole('button', { name: '${second.times[0]}' }))[0]);

    expect(await screen.findByRole('status')).toBeInstanceOf(HTMLElement);
    await expect.poll(() => screen.getByRole('link', { name: ${quote(say.choose)} }).getAttribute('href')).toContain('/wheels/${say.path}?');
  });`,
        `  it('offers the first free time to who is in a hurry', async () => {
    mount${at.name}({ design: 'next-free' });

    await userEvent.click(await screen.findByRole('button', { name: 'That suits me' }));

    await expect.poll(() => screen.getByRole('link', { name: ${quote(say.choose)} }).getAttribute('href')).toContain('day=${first.day}');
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
    const calendar = (more = '') =>
      `<ds-calendar [language]="language()" [min]="today()" [range]="stay()" [unavailable]="isTaken()" ${labels} (picked)="picked.emit($event)"${more} />`;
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
          full: {
            doc: 'A calendar, with what the colours mean beside it.',
            template: `<div class="both">
  ${calendar()}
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
          compact: {
            doc: 'From when on it is free, and the calendar on asking.',
            template: `<details>
  <summary><ds-icon name="calendar" /> {{ (isTaken()(today()) ? 'Taken today' : 'Free today') | text }}</summary>
  ${calendar()}
</details>`,
            styles: `summary { display: flex; align-items: center; gap: calc(var(--space) * 2); min-block-size: 44px; cursor: pointer; font-weight: 600; }`,
          },
          'two months': {
            doc: 'This month and the next beside each other.',
            template: `<div class="months">
  ${calendar()}
  ${calendar(' [value]="nextMonth()"').replace('[min]="today()"', '[min]="nextMonth()"')}
</div>`,
            styles: `.months { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr)); gap: calc(var(--space) * 6); }`,
            members: `  protected readonly nextMonth = computed(() => \`\${addMonths(this.today(), 1).slice(0, 7)}-01\`);`,
          },
          field: {
            doc: 'A field that opens a calendar, for a form or a search.',
            template: `<ds-date-range-picker [language]="language()" [earliest]="today()" [unavailable]="isTaken()" [label]="options().title | text" [fromLabel]="'From' | text" [toLabel]="'Until' | text" [openLabel]="'Open the calendar' | text" ${labels} [value]="stay()" (valueChange)="choose($event)" />`,
            members: `  protected choose(stay: DayRange | null): void {
    if (!stay) return;
    this.picked.emit(stay.from);
    if (stay.to) this.picked.emit(stay.to);
  }`,
          },
          list: {
            doc: 'What is taken, in words, for who plans far ahead.',
            template: `<ul>
  @for (one of taken(); track one.from) {
    <li><ds-badge tone="warning">{{ 'Taken' | text }}</ds-badge> {{ one.from | date }} – {{ one.to | date }}</li>
  } @empty {
    <li>{{ 'Free on all days' | text }}</li>
  }
</ul>`,
            styles: `${PLAIN_LIST}
li { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); padding-block: calc(var(--space) * 2); border-block-end: 1px solid var(--color-border); }`,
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
    mount${at.name}({ design: 'list' });

    expect(await screen.findAllByText('Taken')).toHaveLength(${say.rows.length});
  });`,
        ],
      },
    );
  },
  (say) => attributesOf({ columns: TAKEN, ...say }),
);
