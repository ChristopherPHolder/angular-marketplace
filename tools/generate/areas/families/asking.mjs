/** Widgets somebody fills in: forms, checks, calculators, advice, and things to choose from. */
import { plain } from '../code.mjs';
import { items, literal, quote, text } from '../options.mjs';
import { domainOf } from '../domain.mjs';
import { about, injectStore, seedOf } from './about.mjs';
import { dress, family } from './dress.mjs';
import { attributesOf, rowsFrom } from './rows.mjs';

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
          one: {
            doc: 'What it is for on one side, the questions on the other.',
            template: `<p>{{ options().text | text }}</p>
${whole}`,
            styles: `:host { display: grid; gap: calc(var(--space) * 5); }
p { margin: 0; text-wrap: pretty; }
@container (width >= 44rem) { :host { grid-template-columns: 2fr 3fr; } }`,
            members: FIELD,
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
          `  it('sends the answers, and thanks for them', async () => {
    mount${at.name}();
    await screen.findByLabelText(/^${first.label.replace(/[?()]/g, '\\$&')}/);

    ${fill}

    expect(await screen.findByText(${quote(say.done)})).toBeInstanceOf(HTMLElement);${say.testSent ? `\n    ${say.testSent}` : ''}
  });`,
          required.length &&
            `  it('sends nothing before it has what it needs', async () => {
    mount${at.name}();

    await userEvent.click(await screen.findByRole('button', { name: ${quote(say.submit)} }));

    expect(await screen.findByLabelText(/^${first.label.replace(/[?()]/g, '\\$&')}/, { selector: '[aria-invalid="true"]' })).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText(${quote(say.done)})).toBeNull();
  });`,
        ].filter(Boolean),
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
    const [example] = say.examples;
    return dress(at, say, feed, {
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
        ? `const answerTo: (asked: string) => Pick<CheckAnswer, 'isGood' | 'note'> | undefined = ${say.answer};`
        : undefined,
      inputs: [
        { name: 'answer', type: 'CheckAnswer | undefined', value: 'answer()' },
      ],
      outputs: [{ name: 'asked', type: 'string', call: 'check($event)' }],
      members: `  protected readonly answer = signal<CheckAnswer | undefined>(undefined);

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
        one: {
          doc: 'One field, the answer below it, and examples for who doesn’t know what to type.',
          template: `<core-quick-check
  [question]="options().question | text"
  [submitLabel]="'${submit}' | text"
  [examples]="examples()"
  [answer]="answer()"
  (asked)="asked.emit($event)"
/>`,
          styles: ':host { display: block; max-inline-size: 40rem; }',
          members: `  protected readonly examples = computed(() => this.options().examples.map((one) => one.text));`,
        },
      },
      proof: undefined,
      tests: [
        `  it('answers what somebody typed in', async () => {
    mount${at.name}();

    await userEvent.type(await screen.findByRole('textbox'), ${quote(`${example}{Enter}`)});

    expect((await screen.findByRole('status')).textContent).toContain(${quote((say.expected ?? say.fits).replace('{answer}', example))});
  });`,
        `  it('answers an example somebody picks', async () => {
    mount${at.name}();

    await userEvent.click(await screen.findByRole('button', { name: ${quote(example)} }));

    expect((await screen.findByRole('textbox') as HTMLInputElement).value).toBe(${quote(example)});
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
