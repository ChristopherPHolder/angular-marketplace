/** Pages somebody fills in: one step after the other, a look back, and what happens next. */
import { entityOf } from './about.mjs';
import { detailPathFor } from './domain.mjs';
import { HEADING_STYLES, component, describePage, framed, headingOf, ID_FROM_ADDRESS, spec, titleOf } from './pages.mjs';
import { tag } from './page-list.mjs';
import { needsApi } from './page-list.mjs';
import { draftParts, entitySteps } from './drafts.mjs';
import { many } from './stores.mjs';
import { pascal } from '../names.mjs';

const TYPES = { text: 'text', long: 'long-text', yes: 'yes-no' };
const said = (value) => value.replaceAll("'", '’');

function schemaField(field) {
  return `{ name: '${field.name}', label: ${JSON.stringify(said(field.label))}, type: '${TYPES[field.type] ?? field.type}'${field.required ? ', required: true' : ''}${field.min === undefined ? '' : `, min: ${field.min}`}${field.max === undefined ? '' : `, max: ${field.max}`}${field.unit ? `, unit: '${field.unit}'` : ''}${
    field.options
      ? `, options: ${field.options}`
      : field.choices
        ? `, options: toOptions(${JSON.stringify(field.choices.map(said))})`
        : ''
  }${AUTOFILL[field.label] ? `, autocomplete: '${AUTOFILL[field.label]}'` : ''} }`;
}
const AUTOFILL = { 'Full name': 'name', Name: 'name', 'E-mail': 'email', Phone: 'tel', 'Street and number': 'street-address', 'Postal code': 'postal-code', City: 'address-level2' };

export function formParts({ domain, page }) {
  const entity = page.entity ? entityOf(page.entity) : undefined;
  const isEntity = page.does === 'create' || page.does === 'change';
  const steps = isEntity ? entitySteps(entity, domain) : page.steps;
  const at = {
    domain,
    page,
    entity,
    steps,
    name: page.className,
    isSaved: page.does === 'settings',
    isChange: page.does === 'change',
    isEntity,
    about: aboutOf(domain, entity, page),
  };
  at.hasReview = !at.isSaved && !at.isChange && steps.length > 1;
  at.prefix = tag(at);
  return [
    stepsPart(at),
    ...(isEntity ? draftParts(at) : []),
    pagePart(at),
    ...(at.hasReview ? [progressPart(at), reviewPart(at)] : []),
    ...(at.isSaved ? [] : [successPart(at)]),
    skeletonPart(at),
    specPart(at),
  ];
}

/** The id in the address of what a form is about, if it is about something. */
function aboutOf(domain, entity, page) {
  if (page.does === 'settings' || page.does === 'change') return undefined;
  const references = entity?.fields.filter(({ kind }) => kind === 'reference').map((field) => field.entity) ?? [];
  const known = domain.entities.map(({ name }) => name);
  const about = references.find((name) => ['listing', 'order'].includes(name)) ??
    (page.does === 'ask' ? known.find((name) => ['listing', 'order', 'offer', 'case', 'user'].includes(name)) : undefined);
  return about ? `${about}Id` : undefined;
}

const stepsPart = ({ page, steps, name }) => {
  const constant = 'STEPS';
  return {
    kind: 'plain',
    name: `${page.slug}-steps`,
    isPrivate: true,
    code: `export interface ${name.replace(/Page$/, '')}Step {
  readonly name: string;
  readonly schema: FormSchema;
}

/** What “${titleOf(page)}” asks, in the order it asks it. */
export const ${constant}: readonly ${name.replace(/Page$/, '')}Step[] = [
  ${steps
    .map(
      (step) => `{
    name: ${JSON.stringify(said(step.name))},
    schema: {
      fields: [
        ${step.fields.map(schemaField).join(',\n        ')},
      ],
    },
  }`,
    )
    .join(',\n  ')},
];
`,
  };
};

function pagePart(at) {
  const { domain, page, entity, steps, name, isSaved, isChange, isEntity, hasReview, prefix, about } = at;
  const { storeName } = domain;
  const loads = isSaved || isChange;
  const source = isSaved ? 'kept' : entity?.variable;
  const context = about ? `{ ${about}: ${about}() ?? '' }` : isChange ? `{ ${entity.contextKey}: id() }` : '';
  const form = hasReview
    ? `<${prefix}-progress [current]="step()" [names]="names" />
@if (steps[step()]; as current) {
  <h2>{{ current.name | text }}</h2>
  <core-schema-form [schema]="current.schema" [value]="answers()" submitLabel="Continue" (submitted)="next($event)" />
  @if (step() > 0) {
    <button type="button" dsButton variant="ghost" (click)="step.set(step() - 1)">{{ 'Back' | text }}</button>
  }
} @else {
  <${prefix}-review [answers]="answers()" [busy]="busy()" (changed)="step.set($event)" (confirmed)="send(answers())" />
}`
    : steps.length > 1 && !isEntity
      ? `<core-schema-form [schema]="schema" [value]="answers()" submitLabel="${said(page.submit)}" [busy]="busy()" (submitted)="send($event)" />`
      : `<core-schema-form [schema]="schema" [value]="answers()" submitLabel="${said(page.submit)}" [busy]="busy()" (submitted)="send($event)" />`;
  const problem = `@if (problem(); as text) {
  <ds-alert tone="danger">{{ text | text }}</ds-alert>
}`;
  const body = `${problem}
${isSaved || isChange ? `@if (isDone()) {
  <ds-alert tone="success">{{ '${said(page.done)}' | text }}</ds-alert>
}
` : ''}${form}`;
  const content = loads
    ? `@if (${source}.hasValue()) {
  ${body}
} @else if (${source}.error()) {
  <core-error-message message="We couldn’t load what is there now" (retry)="${source}.reload()" />
} @else {
  <${prefix}-skeleton />
}`
    : `@if (isDone()) {
  <${prefix}-success${isEntity && detailPathFor(domain, entity) ? ' [link]="createdLink()"' : ''} (again)="startAgain()" />
} @else {
  ${body}
}`;
  const draft = isEntity ? `${entity.propertyName}DraftFrom` : '';
  const send = isSaved
    ? `await this.store.keep('${page.slug}', answers);`
    : isChange
      ? `this.${entity.variable}.set(await this.store.change(this.id(), ${entity.propertyName}ChangesFrom(answers${usesCurrency(entity) ? ', this.currency()' : ''})));`
      : isEntity
        ? `const created = await this.store.create(${draft}(answers, { ${[about && `${about}: this.${about}() ?? ''`, `personId: this.session.user()?.id ?? ''`, usesCurrency(entity) && 'currency: this.market.configuration().currency'].filter(Boolean).join(', ')} }));
      this.createdLink.set(\`${detailPathFor(domain, entity)}/\${created.id}\`);`
        : `await this.store.ask('${page.slug}', answers${about ? `, this.${about}()` : ''});`;
  const hasLink = isEntity && detailPathFor(domain, entity);
  return component({
    name,
    doc: `${titleOf(page)}: ${page.intro}`,
    template: framed(page, `${headingOf(page)}\n<div class="form">\n${content}\n</div>`, context),
    styles: `${HEADING_STYLES}
.form { display: grid; gap: calc(var(--space) * 5); max-inline-size: 42rem; }
h2 { margin: 0; font-family: var(--font-heading); font-size: 1.25rem; }
.form > button { justify-self: start; }`,
    members: `  private readonly store = inject(${storeName});
${isEntity && !isChange ? '  private readonly session = inject(Session);' : ''}
${isEntity && !isChange && usesCurrency(entity) ? '  private readonly market = inject(MarketStore);' : ''}
${isChange ? `
  ${ID_FROM_ADDRESS}` : ''}
${about ? `
  /** What it is about, from the address: \`?${about}=demo:4\`. */
  readonly ${about} = input<string>();` : ''}

${isSaved ? `  protected readonly kept = this.store.settings('${page.slug}');` : ''}
${isChange ? `  protected readonly ${entity.variable} = this.store.one(this.id);` : ''}
${
  hasReview
    ? `  protected readonly steps = STEPS;
  protected readonly names = STEPS.map(({ name }) => name);
  /** One more than there are steps means looking it all over. */
  protected readonly step = signal(0);
  protected readonly answers = signal<FormValues>({});`
    : `  protected readonly schema: FormSchema = { fields: STEPS.flatMap(({ schema }) => schema.fields) };
  protected readonly answers = ${
    isSaved
      ? 'computed((): FormValues => (this.kept.hasValue() ? this.kept.value() ?? {} : {}));'
      : isChange
        ? `computed((): FormValues => {
    const ${entity.variable} = this.${entity.variable}.hasValue() ? this.${entity.variable}.value() : undefined;
    return ${entity.variable} ? ${entity.propertyName}Answers(${entity.variable}) : {};
  });${usesCurrency(entity) ? `
  private readonly currency = computed(() => this.${entity.variable}.value()?.${moneyOf(entity).name}.currency ?? 'EUR');` : ''}`
        : 'signal<FormValues>({});'
  }`
}
  protected readonly busy = signal(false);
  protected readonly isDone = signal(false);
  protected readonly problem = signal('');
${hasLink && !isChange ? "  protected readonly createdLink = signal('');" : ''}

  constructor() {
    ${describePage(domain, page)}
  }
${
  hasReview
    ? `
  protected next(answers: FormValues): void {
    this.answers.update((known) => ({ ...known, ...answers }));
    this.step.update((step) => step + 1);
  }
`
    : ''
}${
      loads
        ? ''
        : `
  protected startAgain(): void {
    this.answers.set({});
    ${hasReview ? 'this.step.set(0);' : ''}
    this.isDone.set(false);
  }
`
    }
  protected async send(answers: FormValues): Promise<void> {
    this.busy.set(true);
    this.problem.set('');
    this.isDone.set(false);
    try {
      ${hasLink || !isEntity || isChange ? send : send.split('\n')[0].replace('const created = ', '')}
      this.isDone.set(true);
    } catch (error) {
      this.problem.set(
        error instanceof ApiError && error.status === 409
          ? 'Somebody changed this in the meantime. Load the page again, and have another look.'
          : 'That didn’t work. Your answers are still here, so try it again.',
      );
    } finally {
      this.busy.set(false);
    }
  }`,
  });
}

export const moneyOf = (entity) => entity.fields.find(({ kind, optional, system }) => kind === 'money' && !optional && !system);
export const usesCurrency = (entity) => entity.fields.some(({ kind, system }) => kind === 'money' && !system);

const progressPart = ({ name, page }) =>
  component({
    name: `${name}Progress`,
    doc: 'Where somebody is, and how much is left.',
    template: `<p>{{ 'Step {step} of {count}' | text: { step: position(), count: names().length + 1 } }}</p>
<ol>
  @for (step of names(); track step) {
    <li [attr.aria-current]="$index === current() ? 'step' : null" [class.done]="$index < current()">{{ step | text }}</li>
  }
  <li [attr.aria-current]="current() === names().length ? 'step' : null">{{ 'Look it over' | text }}</li>
</ol>`,
    styles: `p { margin: 0 0 calc(var(--space) * 2); color: var(--color-text-muted); font-size: 0.875rem; }
ol { display: flex; gap: calc(var(--space) * 2); margin: 0; padding: 0; list-style: none; }
li { flex: 1; padding-block-start: calc(var(--space) * 2); border-block-start: 4px solid var(--color-border); color: var(--color-text-muted); font-size: 0.875rem; }
.done, [aria-current] { border-color: var(--color-primary); }
[aria-current] { color: var(--color-text); font-weight: 600; }
@media (width < 30rem) { li:not([aria-current]) { font-size: 0; } }`,
    members: `  readonly current = input.required<number>();
  readonly names = input.required<readonly string[]>();

  protected readonly position = computed(() => this.current() + 1);`,
  });

const reviewPart = ({ name, page }) =>
  component({
    name: `${name}Review`,
    doc: 'Everything that was answered, with a way back to each step.',
    template: `<h2>{{ 'Is everything right?' | text }}</h2>
@for (part of parts(); track part.name) {
  <section>
    <h3>{{ part.name | text }}</h3>
    <button type="button" dsButton size="small" variant="ghost" [attr.aria-label]="'Change {part}' | text: { part: part.name }" (click)="changed.emit($index)">
      {{ 'Change' | text }}
    </button>
    <dl>
      @for (answer of part.answers; track answer.label) {
        <div>
          <dt>{{ answer.label | text }}</dt>
          <dd>{{ answer.value | text }}</dd>
        </div>
      }
    </dl>
  </section>
}
<button type="button" dsButton [loading]="busy()" (click)="confirmed.emit()">
  {{ '${said(page.submit)}' | text }}
</button>`,
    styles: `:host { display: grid; gap: calc(var(--space) * 4); justify-items: start; }
h2, h3 { margin: 0; font-family: var(--font-heading); font-size: 1.25rem; }
h3 { font-size: 1rem; }
section { display: grid; grid-template-columns: 1fr auto; align-items: center; inline-size: 100%; box-sizing: border-box; padding: calc(var(--space) * 4); border: 1px solid var(--color-border); border-radius: var(--radius); }
dl { grid-column: 1 / -1; display: grid; gap: calc(var(--space) * 2); margin: calc(var(--space) * 2) 0 0; }
dl div { display: grid; grid-template-columns: minmax(8rem, 1fr) 2fr; gap: calc(var(--space) * 3); }
dt { color: var(--color-text-muted); }
dd { margin: 0; overflow-wrap: anywhere; }`,
    before: `/** The way somebody would say it. Passwords stay hidden. */
function inWords(value: unknown, { type, options }: FieldSchema): string {
  if (type === 'password') return '••••••';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  const labelOf = (one: unknown) => options?.find((option) => option.value === one)?.label ?? String(one);
  return Array.isArray(value) ? value.map(labelOf).join(', ') : labelOf(value);
}

const isAnswered = (value: unknown) =>
  value !== undefined && value !== null && value !== '' && !(Array.isArray(value) && !value.length);`,
    members: `  readonly answers = input.required<FormValues>();
  readonly busy = input(false, { transform: booleanAttribute });
  /** The step somebody wants to go back to. */
  readonly changed = output<number>();
  readonly confirmed = output();

  /** What nobody answered isn't worth a line. */
  protected readonly parts = computed(() =>
    STEPS.map(({ name, schema }) => ({
      name,
      answers: schema.fields
        .filter((field) => isAnswered(this.answers()[field.name]))
        .map((field) => ({ label: field.label, value: inWords(this.answers()[field.name], field) })),
    })),
  );`,
  });

const successPart = ({ name, page, isEntity, domain, entity }) => {
  const link = isEntity && detailPathFor(domain, entity);
  const next = domain.pages.find((one) => one !== page && one.kind === 'list');
  return component({
    name: `${name}Success`,
    doc: 'Says that it worked, and what happens next. Screen readers hear it right away.',
    template: `<ds-icon name="success" [size]="40" />
<h2 tabindex="-1" #heading>{{ '${said(page.done)}' | text }}</h2>
<p>
  ${link ? `@if (link(); as path) {
    <a dsButton [coreMarketLink]="path">{{ 'Have a look at it' | text }}</a>
  }` : next ? `<a dsButton coreMarketLink="${next.path}">{{ '${said(titleOf(next))}' | text }}</a>` : ''}
  <button type="button" dsButton variant="ghost" (click)="again.emit()">{{ 'Do another one' | text }}</button>
</p>`,
    styles: `:host { display: grid; justify-items: center; gap: calc(var(--space) * 4); padding-block: calc(var(--space) * 10); text-align: center; }
ds-icon { color: var(--color-success); }
h2 { max-inline-size: 32ch; margin: 0; font-family: var(--font-heading); text-wrap: balance; outline: none; }
p { display: flex; flex-wrap: wrap; justify-content: center; gap: calc(var(--space) * 3); margin: 0; }`,
    members: `${link ? "  readonly link = input('');\n" : ''}  readonly again = output();

  private readonly heading = viewChild.required<ElementRef<HTMLElement>>('heading');

  constructor() {
    // The button somebody pressed is gone, so the keyboard goes where the news is.
    afterNextRender(() => this.heading().nativeElement.focus());
  }`,
  });
};

const skeletonPart = ({ name, steps, isSaved, isChange }) =>
  component({
    name: `${name}Skeleton`,
    doc: isSaved || isChange ? 'As many fields as come, while the answers load.' : 'As many fields as come, for widgets that show the form later.',
    template: `<ds-skeleton-group [label]="'Loading' | text">
  @for (field of fields; track field) {
    <ds-skeleton width="30%" />
    <ds-skeleton shape="block" height="2.75rem" />
  }
</ds-skeleton-group>`,
    styles: 'ds-skeleton { display: block; margin-block-end: calc(var(--space) * 3); }',
    members: `  protected readonly fields = [${Array.from({ length: Math.min(5, steps.flatMap(({ fields }) => fields).length) }, (_, index) => index + 1).join(', ')}];`,
  });

const ANSWERS = { text: 'Harbour', long: 'Close to the water, if possible', number: 5, date: '2026-04-02', time: '10:30', email: 'ada@harbour.example', phone: '+43 660 1234567', link: 'https://harbour.example/file', password: 'four words to remember', yes: true };
const answerFor = (field) => {
  if (field.type === 'choice') return field.answer ?? field.choices[0];
  if (field.type === 'choices') return [field.answer ?? field.choices[0]];
  if (field.type === 'number') return Math.min(field.max ?? Infinity, Math.max(field.min ?? 1, 5));
  return ANSWERS[field.type];
};

function specPart(at) {
  const { domain, page, entity, steps, name, isSaved, isChange, isEntity, hasReview, about } = at;
  const required = (step) => step.fields.filter((field) => field.required);
  const fill = (step) => {
    const fields = required(step);
    return fields.length
      ? `await fillInForm(${JSON.stringify(Object.fromEntries(fields.map((field) => [said(field.label), answerFor(field)])))});`
      : '';
  };
  const press = (label) => `await userEvent.click(await screen.findByRole('button', { name: ${JSON.stringify(said(label))} }));`;
  const through = hasReview
    ? `${steps.map((step) => `await screen.findByRole('heading', { name: ${JSON.stringify(said(step.name))} });\n    ${fill(step)}\n    ${press('Continue')}`).join('\n    ')}`
    : steps.map(fill).filter(Boolean).join('\n    ');
  const manyName = entity && pascal(entity.plural);
  const firstField = steps.flatMap(({ fields }) => fields).find(({ required: must }) => must);
  const tests = [];
  if (isSaved) {
    const field = steps.flatMap(({ fields }) => fields).find(({ type }) => ['text', 'number', 'yes', 'email'].includes(type)) ?? firstField ?? steps[0].fields[0];
    const all = steps.map(fill).filter(Boolean).join('\n    ');
    tests.push(`it('starts with what was kept, and keeps what changed', async () => {
    const api = openPage();
    await screen.findByRole('button', { name: ${JSON.stringify(said(page.submit))} });
    ${all}
    ${field.required ? '' : `await fillInForm({ ${JSON.stringify(said(field.label))}: ${JSON.stringify(answerFor(field))} });`}
    ${press(page.submit)}

    expect(await screen.findByText(${JSON.stringify(said(page.done))})).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([{ method: 'PUT', path: PATH, body: { ${field.name}: ${JSON.stringify(answerFor(field))} } }]);
  });`);
    tests.push(`it('keeps the answers on the page when it can’t save them', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);
    await screen.findByRole('button', { name: ${JSON.stringify(said(page.submit))} });
    ${all}
    ${press(page.submit)}

    expect(await screen.findByText('That didn’t work. Your answers are still here, so try it again.')).toBeInstanceOf(HTMLElement);
  });`);
    tests.push(`it('can be tried again when it can’t load', async () => {
    const api = openPage((fake) => fake.fail('GET', PATH, 503));
    const again = await screen.findByRole('button', { name: 'Try again' });

    api.onGet(PATH, {});
    await userEvent.click(again);

    expect(await screen.findByRole('button', { name: ${JSON.stringify(said(page.submit))} })).toBeInstanceOf(HTMLElement);
  });`);
  } else if (isChange) {
    const field = steps.flatMap(({ fields }) => fields).find(({ type, required: must }) => type === 'text' && must);
    tests.push(`it('starts with what is there, and changes it', async () => {
    openPage();
    await expect.poll(() => (screen.queryByLabelText(/^${field.label}/) as HTMLInputElement | null)?.value).toBe(ONE.${field.name});

    await fillInForm({ ${JSON.stringify(field.label)}: 'Something better' });
    ${press(page.submit)}

    expect(await screen.findByText(${JSON.stringify(said(page.done))})).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(${entity.typeName}RepositoryFake).get${manyName}()).toMatchObject([{ ${field.name}: 'Something better' }]);
  });`);
    tests.push(`it('says so when somebody else was quicker', async () => {
    openPage();
    await screen.findByRole('button', { name: ${JSON.stringify(said(page.submit))} });
    TestBed.inject(${entity.typeName}RepositoryFake).refuse(409);

    ${press(page.submit)}

    expect(await screen.findByText(/Somebody changed this in the meantime/)).toBeInstanceOf(HTMLElement);
  });`);
  } else {
    const result = isEntity
      ? `expect(TestBed.inject(${entity.typeName}RepositoryFake).get${manyName}()).toHaveLength(1);`
      : `expect(api.writes).toMatchObject([{ body: { kind: '${page.configName}'${about ? ", about: 'demo:4'" : ''} } }]);`;
    const start = isEntity ? 'openPage();' : 'const api = openPage();';
    const finish = press(page.submit);
    tests.push(`it('${hasReview ? 'goes through the steps, looks back and sends it' : 'sends what was filled in'}', async () => {
    ${start}
    ${through}
    ${finish}

    expect(await screen.findByText(${JSON.stringify(said(page.done))})).toBeInstanceOf(HTMLElement);
    ${result}
  });`);
    if (firstField) {
      tests.push(`it('asks for what is missing', async () => {
    ${start}

    await userEvent.click(await screen.findByRole('button', { name: ${JSON.stringify(hasReview ? 'Continue' : said(page.submit))} }));

    await expect.poll(() => document.querySelectorAll('[aria-invalid="true"]').length).toBeGreaterThan(0);
    ${isEntity ? `expect(TestBed.inject(${entity.typeName}RepositoryFake).get${manyName}()).toEqual([]);` : 'expect(api.writes).toEqual([]);'}
  });`);
    }
    if (hasReview) {
      tests.push(`it('goes back from the review to a step', async () => {
    openPage();
    ${through}

    await userEvent.click(await screen.findByRole('button', { name: ${JSON.stringify(`Change ${said(steps[0].name)}`)} }));

    expect(await screen.findByText('Step 1 of ${steps.length + 1}')).toBeInstanceOf(HTMLElement);
  });`);
    }
    tests.push(`it('keeps the answers when sending fails', async () => {
    ${isEntity ? 'openPage();' : 'const api = openPage();'}
    ${isEntity ? `TestBed.inject(${entity.typeName}RepositoryFake).refuse(503);` : `api.fail('POST', 'markets/wheels/requests', 503);`}
    ${through}
    ${finish}

    expect(await screen.findByText('That didn’t work. Your answers are still here, so try it again.')).toBeInstanceOf(HTMLElement);
  });`);
  }
  const usesFake = !isEntity;
  const seed = isEntity ? `{ ${many(entity)}: [${isChange ? 'ONE' : ''}] }` : '';
  const bindings = about ? `{ bindings: [inputBinding('${about}', () => 'demo:4')] }` : '';
  return spec(
    name,
    `describe(${name}, () => {
  ${tests.join('\n\n  ')}
${isSaved ? `\n  const PATH = 'markets/wheels/settings/${page.configName}';` : ''}
${isChange ? `\n  const ONE = ${entity.propertyName}Mother.build({ id: 'demo:4' });` : ''}

  function openPage(${isSaved ? 'prepare: (api: ApiClientFake) => void = (api) => api.onGet(PATH, {})' : ''}) {
    TestBed.configureTestingModule({
      providers: [
        provide${domain.typeName}Fakes(${seed}),
        ${usesFake || needsApi(domain) ? 'provideApiClientFake(),' : ''}
        provideRouter([]),
        ${isChange ? '{ provide: ActivatedRoute, useValue: { params: of({ id: ONE.id }) } },' : ''}
      ],
    });
    ${usesFake ? 'const api = TestBed.inject(ApiClientFake);' : ''}
    ${isSaved ? 'prepare(api);' : ''}
    TestBed.createComponent(${name}${bindings ? `, ${bindings}` : ''});
    ${usesFake ? 'return api;' : ''}
  }
});
`,
  );
}
