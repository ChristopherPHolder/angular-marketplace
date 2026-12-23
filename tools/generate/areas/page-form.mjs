/** Pages somebody fills in: one step after the other, a look back, and what happens next. */
import { entityOf } from './about.mjs';
import { detailPathFor } from './domain.mjs';
import {
  component,
  describePage,
  framedForm,
  spec,
  titleOf,
} from './pages.mjs';
import { needsApi } from './page-list.mjs';
import { draftParts, entitySteps } from './drafts.mjs';
import { createVerb, many } from './stores.mjs';
import { pascal } from '../names.mjs';

/** The market the fakes of a domain stand for: those of the studio know it as sneakers. */
const marketOf = ({ planned }) =>
  planned.testedWith === 'markets' ? 'sneakers' : 'wheels';

const TYPES = { text: 'text', long: 'long-text', yes: 'yes-no' };
// A form whose description says nothing about its button saves.
const said = (value = 'Save') => value.replaceAll("'", '’');

function schemaField(field) {
  return `{ name: '${field.name}', label: ${JSON.stringify(said(field.label))}, type: '${TYPES[field.type] ?? field.type}'${field.required ? ', required: true' : ''}${field.min === undefined ? '' : `, min: ${field.min}`}${field.max === undefined ? '' : `, max: ${field.max}`}${field.unit ? `, unit: '${field.unit}'` : ''}${
    field.options
      ? `, options: ${field.options}`
      : field.choices
        ? `, options: toOptions(${JSON.stringify(field.choices.map(said))})`
        : ''
  }${AUTOFILL[field.label] ? `, autocomplete: '${AUTOFILL[field.label]}'` : ''} }`;
}
const AUTOFILL = {
  'Full name': 'name',
  Name: 'name',
  'E-mail': 'email',
  Phone: 'tel',
  'Street and number': 'street-address',
  'Postal code': 'postal-code',
  City: 'address-level2',
};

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
  return [
    stepsPart(at),
    ...(isEntity ? draftParts(at) : []),
    pagePart(at),
    specPart(at),
  ];
}

/** The id in the address of what a form is about, if it is about something. */
function aboutOf(domain, entity, page) {
  if (page.does === 'settings' || page.does === 'change') return undefined;
  const references =
    entity?.fields
      .filter(({ kind }) => kind === 'reference')
      .map((field) => field.entity) ?? [];
  const known = domain.entities.map(({ name }) => name);
  const about =
    references.find((name) => ['listing', 'order'].includes(name)) ??
    (page.does === 'ask'
      ? known.find((name) =>
          ['listing', 'order', 'offer', 'case', 'user'].includes(name),
        )
      : undefined);
  return about ? `${about}Id` : undefined;
}

const stepsPart = ({ page, steps, hasReview }) => {
  const fieldsOf = (some) => some.map(schemaField).join(',\n        ');
  // What is there already is changed in one go, not step by step.
  const asked = hasReview
    ? steps
    : [{ name: titleOf(page), fields: steps.flatMap(({ fields }) => fields) }];
  return {
    kind: 'plain',
    name: `${page.slug}-steps`,
    isPrivate: true,
    code: `/** What “${titleOf(page)}” asks${hasReview ? ', in the order it asks it' : ''}. */
export const STEPS: readonly FormStep[] = [
  ${asked
    .map(
      (step) => `{
    name: ${JSON.stringify(said(step.name))},
    schema: {
      fields: [${fieldsOf(step.fields)}],
    },
  }`,
    )
    .join(',\n  ')},
];
`,
  };
};

function pagePart(at) {
  const {
    domain,
    page,
    entity,
    steps,
    name,
    isSaved,
    isChange,
    isEntity,
    about,
  } = at;
  const loads = isSaved || isChange;
  const source = isSaved ? 'kept' : entity?.variable;
  const link =
    isEntity && !isChange ? detailPathFor(domain, entity) : undefined;
  const next = domain.pages.find((one) => one !== page && one.kind === 'list');
  const context = about
    ? `{ ${about}: ${about}() ?? '' }`
    : isChange
      ? `{ ${entity.contextKey}: id() }`
      : '';
  const form = `<core-form-flow [flow]="flow" submitLabel="${said(page.submit)}" (sent)="send()" />`;
  const content = loads
    ? `@if (${source}.hasValue()) {
  @if (flow.isDone()) {
    <ds-alert tone="success">{{ '${said(page.done)}' | text }}</ds-alert>
  }
  ${form}
} @else if (${source}.error()) {
  <core-load-failure [error]="${source}.error()" message="We couldn’t load what is there now" (retry)="${source}.reload()" />
} @else {
  <ds-loading-state like="form" [count]="${Math.min(5, steps.flatMap(({ fields }) => fields).length)}" [label]="'Loading' | text" />
}`
    : `@if (flow.isDone()) {
  <core-form-success heading="${said(page.done)}" (again)="flow.startAgain()">
    ${
      link
        ? `<a dsButton [coreMarketLink]="'${link}/' + createdId()">{{ 'Have a look at it' | text }}</a>`
        : next
          ? `<a dsButton coreMarketLink="${next.path}">{{ '${said(titleOf(next))}' | text }}</a>`
          : ''
    }
  </core-form-success>
} @else {
  ${form}
}`;
  const known =
    isEntity && !isChange
      ? `{ ${[about && `${about}: this.${about}() ?? ''`, `personId: this.session.user()?.id ?? ''`, usesCurrency(entity) && 'currency: this.market.configuration().currency'].filter(Boolean).join(', ')} }`
      : '';
  const work = isSaved
    ? `return this.flow.send(() => this.store.keep('${page.slug}', this.flow.answers()));`
    : isChange
      ? `return this.flow.send(async () => {
      const changes = ${entity.propertyName}ChangesFrom(this.flow.answers()${usesCurrency(entity) ? `, ${moneyOf(entity) ? `this.${entity.variable}.value()?.${moneyOf(entity).name}.currency ?? ` : ''}'EUR'` : ''});
      this.${entity.variable}.set(await this.store.change(this.id(), changes));
    });`
      : isEntity
        ? link
          ? `return this.flow.send(async () => {
      const draft = ${entity.propertyName}DraftFrom(this.flow.answers(), ${known});
      const { id } = await this.store.${createVerb(domain)}(draft);
      this.createdId.set(id);
    });`
          : `const draft = ${entity.propertyName}DraftFrom(this.flow.answers(), ${known});
    return this.flow.send(() => this.store.${createVerb(domain)}(draft));`
        : `return this.flow.send(() => this.store.send('${page.slug}', this.flow.answers()${about ? `, this.${about}()` : ''}));`;
  const start = isSaved
    ? `, {
    start: () => (this.kept.hasValue() ? this.kept.value() : {}),
  }`
    : isChange
      ? `, {
    start: () => (this.${entity.variable}.hasValue() ? ${entity.propertyName}Answers(this.${entity.variable}.value()) : {}),
  }`
      : '';
  return component({
    name,
    doc: page.intro,
    template: framedForm(page, content, context),
    styles: `ds-loading-state { display: block; max-inline-size: 42rem; }
ds-alert { margin-block-end: calc(var(--space) * 4); }`,
    members: `  private readonly store = inject(${domain.storeName});
${isEntity && !isChange ? '  private readonly session = inject(Session);' : ''}
${isEntity && !isChange && usesCurrency(entity) ? '  private readonly market = inject(MarketStore);' : ''}
${
  about
    ? `
  /** What it is about, from the address: \`?${about}=demo:4\`. */
  readonly ${about} = input<string>();
`
    : ''
}
${isChange ? '  protected readonly id = injectRouteId();' : ''}
${isSaved ? `  protected readonly kept = this.store.settings('${page.slug}');` : ''}
${isChange ? `  protected readonly ${entity.variable} = this.store.one(this.id);` : ''}
  protected readonly flow = injectFormFlow('${page.configName}', STEPS${start});
${link ? "  protected readonly createdId = signal('');" : ''}

  constructor() {
    ${describePage(domain, page)}
  }

  protected send(): Promise<boolean> {
    ${work}
  }`,
  });
}

export const moneyOf = (entity) =>
  entity.fields.find(
    ({ kind, optional, system }) => kind === 'money' && !optional && !system,
  );
/** Where the currency of one that is there already can be read. */
const currencyField = (entity) =>
  (
    moneyOf(entity) ??
    entity.fields.find(({ kind, system }) => kind === 'money' && !system)
  ).name;
export const usesCurrency = (entity) =>
  entity.fields.some(({ kind, system }) => kind === 'money' && !system);

const ANSWERS = {
  text: 'Harbour',
  long: 'Close to the water, if possible',
  number: 5,
  date: '2026-04-02',
  time: '10:30',
  email: 'ada@harbour.example',
  phone: '+43 660 1234567',
  link: 'https://harbour.example/file',
  password: 'four words to remember',
  yes: true,
};
const answerFor = (field) => {
  const [first] = field.choices ?? [];
  if (field.type === 'choice') return field.answer ?? said(first);
  if (field.type === 'choices') return [field.answer ?? said(first)];
  if (field.type === 'number')
    return Math.min(field.max ?? Infinity, Math.max(field.min ?? 1, 5));
  return ANSWERS[field.type];
};

function specPart(at) {
  const {
    domain,
    page,
    entity,
    steps,
    name,
    isSaved,
    isChange,
    isEntity,
    hasReview,
    about,
  } = at;
  const required = (step) => step.fields.filter((field) => field.required);
  const fill = (step) => {
    const fields = required(step);
    return fields.length
      ? `await fillInForm(${JSON.stringify(Object.fromEntries(fields.map((field) => [said(field.label), answerFor(field)])))});`
      : '';
  };
  const press = (label) =>
    `await userEvent.click(await screen.findByRole('button', { name: ${JSON.stringify(said(label))} }));`;
  const through = hasReview
    ? `${steps.map((step) => `await screen.findByRole('heading', { name: ${JSON.stringify(said(step.name))} });\n    ${fill(step)}\n    ${press('Continue')}`).join('\n    ')}`
    : steps.map(fill).filter(Boolean).join('\n    ');
  const manyName = entity && pascal(entity.plural);
  const firstField = steps
    .flatMap(({ fields }) => fields)
    .find(({ required: must }) => must);
  const tests = [];
  if (isSaved) {
    const field =
      steps
        .flatMap(({ fields }) => fields)
        .find(({ type }) =>
          ['text', 'number', 'yes', 'email'].includes(type),
        ) ??
      firstField ??
      steps[0].fields[0];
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
    const field = steps
      .flatMap(({ fields }) => fields)
      .find(({ type, required: must }) => type === 'text' && must);
    tests.push(`it('starts with what is there, and changes it', async () => {
    openPage();
    await expect.poll(() => (screen.queryByLabelText(/^${field.label}(?!\\s*\\w)/) as HTMLInputElement | null)?.value).toBe(ONE.${field.name});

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

    expect((await screen.findAllByText('${missingText(firstField)}')).length).toBeGreaterThan(0);
    ${isEntity ? `expect(TestBed.inject(${entity.typeName}RepositoryFake).get${manyName}()).toEqual([]);` : 'expect(api.writes).toEqual([]);'}
  });`);
    }
    if (hasReview) {
      tests.push(`it('goes back from the review to a step', async () => {
    openPage();
    ${through}

    await userEvent.click(await screen.findByRole('button', { name: ${JSON.stringify(`Change ${said(steps[0].name)}`)} }));

    await expect.poll(() => screen.queryByRole('button', { name: ${JSON.stringify(`Change ${said(steps[0].name)}`)} })).toBeNull();
    expect(screen.getByRole('heading', { name: ${JSON.stringify(said(steps[0].name))} })).toBeInstanceOf(HTMLElement);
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
  const seed = isEntity
    ? `{ ${many(entity)}: [${isChange ? 'ONE' : ''}] }`
    : '';
  const bindings = about
    ? `{ bindings: [inputBinding('${about}', () => 'demo:4')] }`
    : '';
  return spec(
    name,
    `describe(${name}, () => {
  ${tests.join('\n\n  ')}
${isSaved ? `\n  const PATH = 'markets/${marketOf(domain)}/settings/${page.configName}';` : ''}
${isChange ? `\n  const ONE = ${entity.propertyName}Mother.build({ id: 'demo:4' });` : ''}

  function openPage(${isSaved ? 'prepare: (api: ApiClientFake) => void = (api) => api.onGet(PATH, {})' : ''}) {
    TestBed.configureTestingModule({
      providers: [
        provide${pascal(domain.planned.testedWith ?? domain.name)}Fakes(${seed}),
        ${usesFake || needsApi(domain) ? 'provideApiClientFake(),' : ''}
        provideRouter([]),
        ${isChange ? '{ provide: ActivatedRoute, useValue: { paramMap: of(convertToParamMap({ id: ONE.id })) } },' : ''}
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

/** What a form says below a question somebody has to answer. */
const missingText = ({ type }) =>
  /^yes/.test(type)
    ? 'Tick this to continue'
    : /^(single-)?choices?$/.test(type)
      ? 'Choose an option'
      : 'Fill this in';
