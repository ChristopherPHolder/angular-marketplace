/** Widgets somebody fills in: forms, checks, calculators, advice, and things to choose from. */
import { plain } from '../code.mjs';
import { items, literal, quote, text } from '../options.mjs';
import { domainOf } from '../domain.mjs';
import { about, injectStore, seedOf } from './about.mjs';
import { MUTED, dress, family } from './dress.mjs';
import { attributesOf, rowsFrom } from './rows.mjs';

const cells = (row) => row.split('|').map((cell) => cell.trim());

/** `text:Your question:long-text!` as a field of a form. The `!` makes it required. */
export function fieldOf(told) {
  const [name, label, kind = 'text', rest = ''] = told.split(':');
  const type = kind.replace('!', '');
  const list = rest
    ? `, options: toOptions(${literal(rest.split('/')).replace(/\s*\n\s*/g, '')})`
    : '';
  const limits = type === 'number' ? ', min: 0' : '';
  return {
    name,
    label,
    type,
    options: rest ? rest.split('/') : [],
    isRequired: kind.endsWith('!'),
    code: `{ name: '${name}', label: ${quote(label)}, type: '${type}'${list}${limits}${kind.endsWith('!') ? ', required: true' : ''} }`,
  };
}

/** What a test answers. */
const ANSWERS = {
  text: "'Something of our own'",
  'long-text': "'Is it still for sale?'",
  number: '12',
  email: "'ada@example.com'",
  phone: "'+49 30 1234567'",
  date: "'2030-05-04'",
  time: "'10:30'",
  'yes-no': 'true',
};
const answerTo = ({ type, options }) =>
  options.length ? quote(options[0]) : ANSWERS[type];

/** The store's `send()`, for the domains that have one. */
export const sendsForms = (at) => domainOf(at.domain).asks;

/**
 * A question to somebody, or a wish.
 *
 * @param say.fields see `fieldOf()`
 * @param say.submit, say.done texts of the button and of what comes after
 * @param say.send code that sends `answers`. The store's `send()` otherwise.
 * @param say.free true when it isn't about a listing
 * @param say.injects, say.testSent what `send` needs, and how a test knows it was sent
 */
export const form = family(
  (at, say) => {
    const fields = say.fields.map(fieldOf);
    const domain = domainOf(at.domain);
    const base = say.free
      ? {
          injects: injectStore(at),
          mount: { seed: seedOf(at, '{}') },
          testing: [`${at.domain}/testing`],
        }
      : formBase(at);
    const required = fields.filter(({ isRequired }) => isRequired);
    const asked = required.length ? required : fields.slice(0, 1);
    const [first] = asked;
    const questions = `${at.name.replace(/([a-z\d])([A-Z])/g, '$1_$2').toUpperCase()}_QUESTIONS`;
    const usesApi = !say.send;
    const whole = `<core-schema-form [schema]="questions" [submitLabel]="options().submit" [busy]="busy()" (submitted)="submitted.emit($event)" />`;
    const fill = `await fillInForm({ ${asked.map((field) => `${quote(field.label)}: ${answerTo(field)}`).join(', ')} });
    await userEvent.click(screen.getByRole('button', { name: ${quote(say.submit)} }));`;
    const FIELD = `  protected readonly questions = ${questions};`;
    return dress(
      at,
      say,
      { base },
      {
        headless: ['compact', 'one line'],
        skeleton: 'form',
        injects: [base.injects, say.injects].filter(Boolean).join('\n'),
        resources: [],
        options: [
          text('text', 'What it says above the form', say.text),
          text('submit', 'Text of the button', say.submit),
          text('thanks', 'What it says afterwards', say.done),
        ],
        parts: [
          plain(
            `${at.name}Questions`,
            `/** What we ask, in this order. */
export const ${questions}: FormSchema = {
  fields: [
    ${fields.map(({ code }) => code).join(',\n    ')},
  ],
};`,
            { isPrivate: true },
          ),
        ],
        inputs: [{ name: 'busy', type: 'boolean', value: 'sending.isBusy()' }],
        outputs: [
          { name: 'submitted', type: 'FormValues', call: 'send($event)' },
        ],
        members: `  protected readonly sending = new Attempt();
  protected readonly isSent = signal(false);

  protected async send(answers: FormValues): Promise<void> {
    this.isSent.set(
      await this.sending.run(() => ${say.send ?? `this.store.send('${at.widget.replaceAll(' ', '-')}', answers${say.free ? '' : `, this.${domain ? 'listingId' : ''}`})`}),
    );
  }`,
        wrapDesigns: (inside) => `@if (isSent()) {
  <core-form-success [heading]="options.thanks | text" (again)="isSent.set(false)" />
} @else {
  ${inside}
  @if (sending.problem(); as problem) {
    <ds-alert tone="danger">{{ problem | text }}</ds-alert>
  }
}`,
        designs: {
          full: {
            doc: 'What it is for on one side, the questions on the other.',
            template: `<p>{{ options().text | text }}</p>
${whole}`,
            styles: `:host { display: grid; gap: calc(var(--space) * 5); }
p { margin: 0; text-wrap: pretty; }
@container (width >= 44rem) { :host { grid-template-columns: 2fr 3fr; } }`,
            members: FIELD,
          },
          compact: {
            doc: 'A button, which opens the questions on top of the page.',
            template: `<button type="button" dsButton variant="secondary" (click)="isOpen.set(true)">{{ options().title | text }}</button>
<ds-dialog [heading]="options().title | text" [closeLabel]="'Close' | text" [(open)]="isOpen">
  <p>{{ options().text | text }}</p>
  ${whole}
</ds-dialog>`,
            styles: 'p { margin: 0 0 calc(var(--space) * 4); }',
            members: `${FIELD}
  protected readonly isOpen = signal(false);`,
          },
          panel: {
            doc: 'In a box of its own, to stand beside something else.',
            template: `<ds-card variant="raised">
  <p>{{ options().text | text }}</p>
  ${whole}
</ds-card>`,
            styles: `:host { display: block; max-inline-size: 30rem; }
p { margin: 0 0 calc(var(--space) * 4); ${MUTED} }`,
            members: FIELD,
          },
          steps: {
            doc: 'One question at a time, and all answers once more before it is sent.',
            template: `<core-form-flow [flow]="flow" [submitLabel]="options().submit" (sent)="submitted.emit(flow.answers())" />`,
            styles: ':host { display: block; max-inline-size: 34rem; }',
            members: `  protected readonly flow = new FormFlow(
    ${questions}.fields.map((field) => ({ name: field.label, schema: { fields: [field] } })),
  );`,
          },
          'one line': {
            doc: 'The first question beside its button. The others follow once somebody starts.',
            template: `<div class="line">
  <strong>{{ options().title | text }}</strong>
  <core-schema-form [schema]="shown()" [submitLabel]="(isStarted() ? options().submit : 'Go on')" [value]="answers()" [busy]="busy()" (submitted)="answer($event)" />
</div>`,
            styles: `.line { display: grid; gap: calc(var(--space) * 3); padding: calc(var(--space) * 4); border-block: 1px solid var(--color-border); }
@container (width >= 40rem) { .line { grid-template-columns: 1fr 2fr; } }`,
            members: `  protected readonly isStarted = signal(${questions}.fields.length < 2);
  protected readonly answers = signal<FormValues>({});
  protected readonly shown = computed(() => (this.isStarted() ? ${questions} : { fields: ${questions}.fields.slice(0, 1) }));

  protected answer(answers: FormValues): void {
    if (this.isStarted()) return this.submitted.emit(answers);
    this.answers.set(answers);
    this.isStarted.set(true);
  }`,
          },
        },
        proof: undefined,
        mount: {
          ...base.mount,
          repository: undefined,
          emptySeed: undefined,
          providers: [
            ...(usesApi ? ['provideApiClientFake()'] : []),
            ...(say.providers ?? []),
          ],
          arrange: [
            usesApi &&
              `TestBed.inject(ApiClientFake).onPost('markets/wheels/requests', { id: '1', status: 'sent' });`,
            say.arrange,
          ]
            .filter(Boolean)
            .join('\n    '),
        },
        tests: [
          `  it.each(['full', 'panel'])('sends the answers as “%s”', async (design) => {
    mount${at.name}({ design });
    await screen.findByLabelText(/^${first.label.replace(/[?()]/g, '\\$&')}/);

    ${fill}

    expect(await screen.findByText(${quote(say.done)})).toBeInstanceOf(HTMLElement);${say.testSent ? `\n    ${say.testSent}` : ''}
  });`,
          `  it('asks in a dialog where there is little room', async () => {
    mount${at.name}({ design: 'compact' });

    await userEvent.click(await screen.findByRole('button', { name: ${quote(say.title)} }));

    expect(await screen.findByRole('dialog', { name: ${quote(say.title)} })).toBeInstanceOf(HTMLElement);
  });`,
        ],
      },
    );
  },
  (say) => say.attributes ?? [],
);

/** A form about a listing doesn't have to load it. */
function formBase(at) {
  const { about: subject, injects, mount } = about(at, 'listing');
  return {
    about: subject,
    injects,
    mount: { context: mount.context, seed: seedOf(at, '{}') },
    testing: [`${at.domain}/testing`],
  };
}

/**
 * Type something in, and get an answer.
 *
 * @param say.ask label of the field, @param say.examples to try
 * @param say.fits, say.fails what the answer says, with `{answer}`
 * @param say.attribute with what fits, as texts: `Orrin 450 2018 | since March`.
 *   An answer fits when one of them has all its words.
 * @param say.answer code of its own instead: `(asked) => ({ isGood, note } | undefined)`,
 *   where the first example fits and `say.bad` doesn't
 */
export const check = family(
  (at, given) => {
    const say = { columns: 'name:What fits|note:Note', ...given };
    const feed = say.answer
      ? { base: { mount: {}, testing: [], resources: [], inputs: [] } }
      : rowsFrom(at, { rowsLabel: 'What fits', ...say }, 'known', 'Known');
    const { bad = 'zzz' } = say;
    const { submit = 'Check' } = say;
    const type = `${at.name}Answer`;
    const [example] = say.examples;
    const result = `@if (answer(); as found) {
  <p class="answer" role="status" [class.good]="found.isGood">
    <ds-icon [name]="found.isGood ? 'success' : 'warning'" />
    <span><strong>{{ found.text | text: { answer: found.asked } }}</strong> {{ found.note${say.answer ? ' | text' : ''} }}</span>
  </p>
}`;
    const ANSWER = `.answer { display: flex; gap: calc(var(--space) * 2); margin: calc(var(--space) * 3) 0 0; }
.answer ds-icon { flex: none; color: var(--color-warning); }
.good ds-icon { color: var(--color-success); }`;
    const input = `<input dsInput autocomplete="off" [attr.id]="id" #field [value]="answer()?.asked ?? ''" />`;
    const label = `<label [attr.for]="id">{{ options().question | text }}</label>`;
    const button = `<button dsButton>{{ '${submit}' | text }}</button>`;
    const ID = `  protected readonly id = inject(UniqueIds).next('${at.prefix}-${at.widget.replaceAll(' ', '-')}');`;
    const submitting = `(submit)="$event.preventDefault(); asked.emit(field.value())"`;
    return dress(at, say, feed, {
      headless: ['one line'],
      skeleton: 'bar',
      options: [
        text('question', 'What it asks', say.ask),
        items(
          'examples',
          'Examples to try',
          `${at.name}Example`,
          { text: 'text' },
          say.examples.map((one) => [one]),
          {
            about: 'Something people may type in.',
          },
        ),
      ],
      before: say.answer
        ? `const answerTo: (asked: string) => Pick<${type}, 'isGood' | 'note'> | undefined = ${say.answer};`
        : undefined,
      parts: [
        ...(feed.parts ?? []),
        plain(
          type,
          `/** What we say to what somebody typed in. */
export interface ${type} {
  readonly asked: string;
  readonly isGood: boolean;
  readonly text: string;
  readonly note: string;
}`,
          { isPrivate: true },
        ),
      ],
      inputs: [
        { name: 'answer', type: `${type} | undefined`, value: 'answer()' },
      ],
      outputs: [{ name: 'asked', type: 'string', call: 'check($event)' }],
      members: `  protected readonly answer = signal<${type} | undefined>(undefined);

${
  say.answer
    ? `  protected check(asked: string): void {
    if (!asked.trim()) return this.answer.set(undefined);
    const { isGood, note } = answerTo(asked.trim()) ?? { isGood: false, note: '' };
    this.answer.set({ asked, isGood, text: isGood ? ${quote(say.fits)} : ${quote(say.fails)}, note });
  }`
    : `  /** Fits when something we know has every word of it. */
  protected check(asked: string): void {
    const words = asked.toLowerCase().split(/\\s+/).filter(Boolean);
    if (!words.length) return this.answer.set(undefined);
    const known = ${feed.value}.find(({ name }) =>
      words.every((word) => name.toLowerCase().includes(word)),
    );
    this.answer.set({
      asked,
      isGood: Boolean(known)${say.isBad ? ' === false' : ''},
      text: known ? ${quote(say.fits)} : ${quote(say.fails)},
      note: known?.note ?? '',
    });
  }`
}`,
      designs: {
        full: {
          doc: 'A question with a wide field, and the answer below it.',
          template: `<form ${submitting}>
  ${label}
  <div class="line">${input}${button}</div>
</form>
${result}`,
          styles: `label { display: block; margin-block-end: calc(var(--space) * 2); }
.line { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2); }
input { flex: 1 1 14rem; }
${ANSWER}`,
          members: ID,
        },
        compact: {
          doc: 'Folded away until somebody wants to know.',
          template: `<details>
  <summary>{{ options().question | text }}</summary>
  <form ${submitting}>
    ${input.replace('<input', `<input [attr.aria-label]="options().question | text"`)}${button}
  </form>
  ${result}
</details>`,
          styles: `summary { cursor: pointer; font-weight: 600; }
form { display: flex; gap: calc(var(--space) * 2); margin-block-start: calc(var(--space) * 3); }
${ANSWER}`,
          members: ID,
        },
        panel: {
          doc: 'A coloured box, for what people should check before they buy.',
          template: `<form ${submitting}>
  <ds-icon name="help" [size]="28" />
  ${label}
  ${input}
  ${button}
</form>
${result}`,
          styles: `:host { display: block; padding: calc(var(--space) * 6); border-radius: var(--radius); background: color-mix(in srgb, var(--color-primary) 8%, var(--color-surface)); }
form { display: grid; justify-items: start; gap: calc(var(--space) * 3); }
form ds-icon { color: var(--color-primary); }
label { font: 600 1.125rem var(--font-heading); }
input { inline-size: 100%; }
${ANSWER}`,
          members: ID,
        },
        'one line': {
          doc: 'Question, field and button beside each other.',
          template: `<form ${submitting}>
  ${label}
  ${input}
  <button dsButton iconOnly variant="ghost" [attr.aria-label]="'${submit}' | text"><ds-icon name="arrow-right" /></button>
</form>
${result}`,
          styles: `form { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); padding-block: calc(var(--space) * 2); border-block: 1px solid var(--color-border); }
label { font-weight: 600; }
input { flex: 1 1 10rem; border: 0; background: none; }
${ANSWER}`,
          members: ID,
        },
        examples: {
          doc: 'With a few examples below the field, for who doesn’t know what to type.',
          template: `<form ${submitting}>
  ${label}
  <div class="line">${input}${button}</div>
</form>
<p class="examples">
  {{ 'For example' | text }}
  @for (example of options().examples; track example.text) {
    <button type="button" (click)="asked.emit(example.text)">{{ example.text }}</button>
  }
</p>
${result}`,
          styles: `label { display: block; margin-block-end: calc(var(--space) * 2); }
.line { display: flex; gap: calc(var(--space) * 2); }
input { flex: 1; min-inline-size: 0; }
.examples { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2); margin: calc(var(--space) * 2) 0 0; ${MUTED} }
.examples button { padding: 0; border: 0; background: none; color: var(--color-primary); font: inherit; text-decoration: underline; cursor: pointer; }
${ANSWER}`,
          members: ID,
        },
      },
      proof: undefined,
      tests: [
        `  it.each(${literal(['full', 'panel', 'one-line', 'examples'])})('answers what somebody typed in as “%s”', async (design) => {
    mount${at.name}({ design });

    await userEvent.type(await screen.findByRole('textbox'), ${quote(`${example}{Enter}`)});

    expect((await screen.findByRole('status')).textContent).toContain(${quote((say.expected ?? say.fits).replace('{answer}', example))});
  });`,
        `  it('also says when it knows nothing like it', async () => {
    mount${at.name}();

    await userEvent.type(await screen.findByRole('textbox'), ${quote(`${bad}{Enter}`)});

    expect((await screen.findByRole('status')).textContent).toContain(${quote(say.fails.replace('{answer}', bad))});
  });`,
      ],
    });
  },
  (say) =>
    say.answer
      ? []
      : attributesOf({ columns: 'name:What fits|note:Note', ...say }),
);
