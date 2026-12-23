/** `blocks/notices`: what a page says instead of its usual content, or before it. */
import {
  SHADE,
  block,
  image,
  join,
  linked,
  load,
  pictured,
  words,
  written,
} from '../families/block.mjs';
import { flag, items, number, text } from '../options.mjs';

const LEFT = `[labels]="{ days: ('days' | text), hours: ('hours' | text), minutes: ('minutes' | text), seconds: ('seconds' | text) }"`;

const notFound = block((at, { heading, to }) => {
  const loaded = load(at, {
    listing: {
      optional: true,
      request:
        "{ filters: { status: 'live' }, sort: '-publishedAt', pageSize: 6 }",
      with: "status: 'live'",
    },
  });
  return {
    ...loaded,
    doc: 'For an address that leads nowhere: a field to look for it, and a few things that do exist.',
    mount: { ...loaded.mount, providers: ['provideApiClientFake()'] },
    skeleton: 'bar',
    options: [
      ...words({
        title: 'There is nothing at this address',
        text: 'It may have been sold, or somebody mistyped it. Look for it here.',
        label: 'To the start page',
        link: '',
      }),
    ],
    proof: "'There is nothing at this address'",
    tests: [
      `  it('leads to something that exists', async () => {
    mount${at.name}();

    const [listing] = listingMother.list(1);
    expect(await screen.findByRole('link', { name: listing.title })).toHaveProperty('pathname', '/wheels/listing/details/demo:1');
    expect(screen.getByRole('search')).toBeInstanceOf(HTMLElement);
  });`,
    ],
    designs: {
      one: {
        template: `<div class="lost">
  <p class="code" aria-hidden="true">4<span></span>4</p>
  <div class="words">
    ${heading(' [level]="1"')}
    <blocks-block-search placeholder="What were you looking for?" />
    @if (options().label) {
      <a dsLink [coreMarketLink]="options().link">{{ options().label | text }}</a>
    }
  </div>
  @if (listings().length) {
    <ul [attr.aria-label]="'New here' | text">
      @for (listing of listings(); track listing.id) {
        <li><a ${to('listing', 'listing')} [attr.aria-label]="listing | listingTitle">${image('listing.pictures[0]', '30vw', '10rem', ' ratio="1"')}</a></li>
      }
    </ul>
  }
</div>`,
        styles: `.lost { display: grid; gap: s(8); padding-block: s(6); color: var(--color-text); }
.code { display: flex; align-items: center; margin: 0; color: var(--color-primary); font: 800 clamp(6rem, 30cqi, 15rem) / 0.8 var(--font-heading); letter-spacing: -0.04em; }
.code span { inline-size: 0.62em; aspect-ratio: 1; margin-inline: 0.06em; border: 0.15em dashed currentcolor; border-radius: 50%; }
@moving { .code span { animation: turn 40s linear infinite; } }
@keyframes turn { to { rotate: 1turn; } }
.words { display: grid; gap: s(5); --heading-size: clamp(1.75rem, 1rem + 3cqi, 3rem); }
ul { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: s(2); margin: 0; padding: 0; list-style: none; }
li a { display: block; overflow: hidden; border-radius: var(--radius); }
${linked()}
@media (hover: hover) { li a:hover { opacity: 0.85; } }
@narrow { ul { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@container (width >= 56rem) {
  .lost { grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: s(10) s(16); }
  ul { grid-column: 1 / -1; }
}`,
      },
    },
  };
});

const maintenance = block((at, { heading, action }) => ({
  ...written(at),
  doc: 'Says that something is closed for a while, why, and when it opens again.',
  skeleton: 'text',
  options: [
    ...words({
      title: 'We are tidying up',
      text: 'Nothing is lost: what you saved and ordered will be here again in a moment.',
      label: 'Ask us something',
      link: 'support/help',
    }),
    text('until', 'When it opens again, such as 2027-03-01T09:00:00Z', ''),
  ],
  proof: "'We are tidying up'",
  tests: [
    `  it('counts down to when it opens again', async () => {
    mount${at.name}({ options: { until: new Date(Date.now() + 7_200_000).toISOString() } });

    expect(await screen.findByText('Open again in')).toBeInstanceOf(HTMLElement);
  });`,
    `  it('has a way in once that time has come', async () => {
    mount${at.name}({ options: { until: '2020-01-01T00:00:00Z' } });

    expect(await screen.findByRole('button', { name: 'Try again' })).toBeInstanceOf(HTMLElement);
  });`,
    `  it('says nothing about a time nobody knows', async () => {
    mount${at.name}();

    await screen.findByText('We are tidying up');
    expect(screen.queryByText('Open again in')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull();
  });`,
  ],
  members: `  private readonly window = inject(DOCUMENT).defaultView;
  protected readonly isOver = signal(!!this.options.until && Date.parse(this.options.until) <= Date.now());

  protected reload(): void {
    this.window?.location.reload();
  }`,
  inputs: [{ name: 'isOver', type: 'boolean', value: 'isOver()' }],
  outputs: [
    { name: 'finished', type: 'void', call: 'isOver.set(true)' },
    { name: 'again', type: 'void', call: 'reload()' },
  ],
  designs: {
    one: {
      template: `<div class="closed">
  <div class="sign">
    ${heading(' centred [level]="1"')}
    @if (isOver()) {
      <button dsButton type="button" (click)="again.emit()">[[Try again]]</button>
    } @else if (options().until) {
      <p class="time"><span>[[Open again in]]</span>
        <ds-countdown hideSeconds [until]="options().until" [label]="'Open again in' | text" ${LEFT} (finished)="finished.emit()" />
      </p>
    }
    ${action('secondary')}
  </div>
</div>`,
      styles: `.closed { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: center; padding: s(16) s(3) s(12); background: repeating-linear-gradient(-45deg, var(--color-surface) 0 s(4), transparent s(4) s(8)); border-radius: var(--radius); }
.sign { position: relative; display: grid; justify-items: center; gap: s(5); inline-size: min(100%, 34rem); min-inline-size: 0; padding: s(8) s(5); border: 2px solid var(--color-text); border-radius: var(--radius); background: var(--color-background); color: var(--color-text); --heading-size: clamp(1.75rem, 1rem + 3cqi, 2.5rem); }
.sign::before { content: ''; position: absolute; inset: auto 20% 100%; block-size: s(10); border: 2px solid var(--color-text); border-block-end: 0; clip-path: none; border-start-start-radius: 50% 100%; border-start-end-radius: 50% 100%; }
.time { display: grid; justify-items: center; gap: s(1); margin: 0; font: 600 clamp(1.125rem, 5cqi, 1.5rem) / 1.3 var(--font-heading); }
.time > span { color: var(--color-text-muted); font: 400 0.875rem var(--font-body); }`,
    },
  },
}));

const comingSoon = block((at, { heading, action }) => {
  const feed = pictured(at, 1);
  return {
    ...feed,
    doc: 'What opens soon, how long it takes until then, and an entry for the calendar.',
    injects: join(
      feed.injects,
      '  private readonly files = inject(FileSaver);\n  private readonly texts = inject(Texts);\n  private readonly document = inject(DOCUMENT);',
    ),
    options: [
      ...words({
        title: 'Something new opens here',
        text: 'Be there when the doors open.',
        label: 'Look around meanwhile',
        link: 'search/results',
      }),
      text('opensAt', 'When it opens, such as 2027-03-01T09:00:00Z', ''),
      ...feed.options,
    ],
    proof: "'Something new opens here'",
    mount: { ...feed.mount, returns: undefined },
    tests: [
      `  it('puts the day into somebody’s calendar', async () => {
    mount${at.name}({ options: { opensAt: '2090-05-20T18:00:00Z' } });
    const save = vi.spyOn(TestBed.inject(FileSaver), 'save').mockReturnValue();

    await userEvent.click(await screen.findByRole('button', { name: 'Add to my calendar' }));

    const [[, file, type]] = save.mock.calls;
    expect(file).toContain('DTSTART:20900520T180000Z');
    expect(type).toBe('text/calendar');
  });`,
      `  it('has nothing to wait for without a day', async () => {
    mount${at.name}();

    await screen.findByText('Something new opens here');
    expect(screen.queryByRole('button', { name: 'Add to my calendar' })).toBeNull();
  });`,
    ],
    members: join(
      feed.members,
      `  protected keep(): void {
    const { title, text, opensAt } = this.options;
    const entry = calendarFile({
      title: this.texts.text(title),
      text: this.texts.text(text),
      startsAt: opensAt,
      address: this.document.location.href,
    });
    this.files.save('calendar.ics', entry, 'text/calendar');
  }`,
    ),
    outputs: [{ name: 'kept', type: 'void', call: 'keep()' }],
    designs: {
      one: {
        template: `<div class="soon">
  ${image('pictures()[0]', '100vw', '100vw', ' priority')}
  <div class="words">
    ${heading(' centred [level]="1"')}
    @if (options().opensAt) {
      <ds-countdown design="boxes" [until]="options().opensAt" [label]="'Opens in' | text" ${LEFT}>
        <strong class="now">[[It is open]]</strong>
      </ds-countdown>
      <p class="day">{{ options().opensAt | date: 'full' }}</p>
      <button dsButton type="button" (click)="kept.emit()"><ds-icon name="calendar" /> [[Add to my calendar]]</button>
    }
    ${action('ghost')}
  </div>
</div>`,
        styles: `.soon { position: relative; display: grid; overflow: hidden; min-block-size: max(var(--hero-height, 0px), clamp(30rem, 60cqi, 42rem)); border-radius: var(--radius); background: var(--color-text); color: var(--color-background); }
core-media-image { position: absolute; inset: 0; }
.soon::after { content: ''; position: absolute; inset: 0; background: ${SHADE}; }
.words { position: relative; z-index: 1; display: grid; align-content: center; justify-items: center; gap: s(5); padding: s(12) s(4); text-align: center; --heading-size: clamp(2.25rem, 1rem + 6cqi, 5.5rem); --color-text: var(--color-background); --color-text-muted: currentcolor; --color-surface: color-mix(in srgb, currentcolor 14%, transparent); --color-border: color-mix(in srgb, currentcolor 30%, transparent); }
ds-countdown { inline-size: min(100%, 26rem); }
.day { margin: 0; font: 400 1rem var(--font-body); }
.now { font: 600 1.5rem var(--font-heading); }`,
      },
    },
  };
});

const ageCheck = block((at) => ({
  ...written(at),
  doc: 'Asks how old somebody is before they see what isn’t for everybody. It believes the answer, and remembers it in this browser.',
  skeleton: 'text',
  options: [
    ...words({
      title: 'How old are you?',
      text: 'Some of what we sell is only for adults.',
    }),
    number('age', 'How old one has to be', 18, 12, 25),
    text(
      'elsewhere',
      'Where younger people can go instead, or empty for the start page',
      '',
    ),
  ],
  mount: {
    ...written(at).mount,
    providers: ['provideBrowserStorageFake()'],
    returns: 'TestBed.inject(BrowserStorageFake)',
  },
  proof: {
    by: 'Role',
    text: "'button', { name: 'I am 18 or older', hidden: true }",
  },
  tests: [
    `  it('asks only once', async () => {
    const storage = mount${at.name}();

    await userEvent.click(await screen.findByRole('button', { name: 'I am 18 or older' }));

    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
    expect(storage.get('age-check')).toBe(18);
  });`,
    `  it('keeps younger people out, and says where they can go', async () => {
    const storage = mount${at.name}({ options: { elsewhere: 'support/help' } });

    await userEvent.click(await screen.findByRole('button', { name: 'I am younger' }));

    expect(await screen.findByRole('link', { name: 'Take me somewhere else' })).toHaveProperty('pathname', '/wheels/support/help');
    expect(storage.get('age-check')).toBeUndefined();
  });`,
  ],
  injects: '  private readonly storage = inject(BrowserStorage);',
  members: `  protected readonly isAsking = signal(false);
  protected readonly isTooYoung = signal(false);

  constructor() {
    // Only this browser knows the answer from last time.
    afterNextRender(() =>
      this.isAsking.set((this.storage.get<number>('age-check') ?? 0) < this.options.age),
    );
  }

  protected confirm(): void {
    this.storage.set('age-check', this.options.age);
    this.isAsking.set(false);
  }`,
  inputs: [
    { name: 'isAsking', type: 'boolean', value: 'isAsking()' },
    { name: 'isTooYoung', type: 'boolean', value: 'isTooYoung()' },
  ],
  outputs: [
    { name: 'confirmed', type: 'void', call: 'confirm()' },
    { name: 'refused', type: 'void', call: 'isTooYoung.set(true)' },
  ],
  designs: {
    one: {
      template: `<ds-dialog size="small" [open]="isAsking()" [dismissible]="false" [heading]="options().title | text" [closeLabel]="'Close' | text">
  <p class="age" aria-hidden="true">{{ options().age }}<sup>+</sup></p>
  @if (isTooYoung()) {
    <p role="status">[[Come back when you are {age}.|age: options().age]]</p>
  } @else {
    <p>{{ options().text | text }}</p>
  }
  <ng-container slot="actions">
    @if (isTooYoung()) {
      <a dsButton [coreMarketLink]="options().elsewhere">[[Take me somewhere else]]</a>
    } @else {
      <button dsButton variant="secondary" type="button" (click)="refused.emit()">[[I am younger]]</button>
      <button dsButton type="button" (click)="confirmed.emit()">[[I am {age} or older|age: options().age]]</button>
    }
  </ng-container>
</ds-dialog>`,
      styles: `p { margin: 0; color: var(--color-text); font: 400 1rem / 1.5 var(--font-body); }
.age { margin-block-end: s(3); color: var(--color-primary); font: 800 5rem / 1 var(--font-heading); letter-spacing: -0.04em; }
sup { font-size: 0.5em; }`,
    },
  },
}));

const countryChoice = block((at, { heading }) => ({
  ...written(at),
  doc: 'The sites a market has in other countries. The one that fits the language of the browser comes first.',
  skeleton: 'list',
  options: [
    ...words({
      title: 'Where should we deliver to?',
      text: 'Prices, languages and delivery differ from country to country.',
    }),
    items(
      'countries',
      'Countries',
      'CountrySite',
      { name: 'text', code: 'text', link: 'text', note: 'text?' },
      [
        ['Ireland', 'IE', 'https://example.com/ie', 'English'],
        ['Deutschland', 'DE', 'https://example.com/de', 'Deutsch'],
        ['España', 'ES', 'https://example.com/es', 'Español'],
        ['Portugal', 'PT', 'https://example.com/pt', 'Português'],
      ],
      {
        about:
          'A site for another country, by its code of two letters. Its name is written the way people there write it.',
      },
    ),
    flag('suggests', 'Suggest the one that fits the browser', true),
  ],
  proof: "'Portugal'",
  tests: [
    `  it('suggests where somebody seems to be from', async () => {
    vi.spyOn(navigator, 'languages', 'get').mockReturnValue(['es', 'en-IE']);
    mount${at.name}();

    const link = await screen.findByRole('link', { name: /Your language.*España/s });

    expect(link).toHaveProperty('href', 'https://example.com/es');
  });`,
    `  it('doesn’t guess where it can’t know', async () => {
    vi.spyOn(navigator, 'languages', 'get').mockReturnValue(['ja']);
    mount${at.name}();

    expect(await screen.findAllByRole('link')).toHaveLength(4);
    expect(screen.queryByText('Your language')).toBeNull();
  });`,
  ],
  injects: '  private readonly window = inject(DOCUMENT).defaultView;',
  members: `  /** Where people speak the languages of this browser: "de" is spoken in DE. */
  private readonly regions = signal<readonly string[]>([]);
  protected readonly suggested = computed(() =>
    this.regions()
      .map((region) => this.options.countries.find(({ code }) => code.toUpperCase() === region))
      .find((country) => !!country),
  );

  constructor() {
    if (!this.options.suggests) return;
    afterNextRender(() =>
      this.regions.set(
        (this.window?.navigator.languages ?? []).flatMap((language) => new Intl.Locale(language).maximize().region ?? []),
      ),
    );
  }`,
  inputs: [
    {
      name: 'suggested',
      type: 'CountrySite | undefined',
      value: 'suggested()',
    },
  ],
  designs: {
    one: {
      template: `${heading()}
<ul>
  @for (country of options().countries; track country.link) {
    <li [class.suggested]="country === suggested()">
      <a [coreMarketLink]="country.link">
        <span class="code" aria-hidden="true">{{ country.code }}</span>
        <span>
          @if (country === suggested()) { <small>[[Your language]]</small> }
          <b>{{ country.name }}</b>
          @if (country.note) { <i>{{ country.note }}</i> }
        </span>
        <ds-icon name="arrow-right" />
      </a>
    </li>
  }
</ul>`,
      styles: `blocks-block-heading { margin-block-end: s(5); color: var(--color-text); }
ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr)); gap: 0 s(8); margin: 0; padding: 0; border-block-start: 1px solid var(--color-border); list-style: none; }
.suggested { order: -1; }
a { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: s(4); min-block-size: 4.25rem; padding-block: s(2); border-block-end: 1px solid var(--color-border); color: var(--color-text); font: 400 1rem / 1.3 var(--font-body); text-decoration: none; }
.code { display: grid; place-items: center; inline-size: 2.75rem; block-size: 2.75rem; border-radius: 50%; background: var(--color-surface); font: 700 0.9375rem var(--font-heading); }
.suggested .code { background: var(--color-primary); color: var(--color-on-primary); }
b, i, small { display: block; }
i, small { color: var(--color-text-muted); font-size: 0.875rem; font-style: normal; }
ds-icon { color: var(--color-text-muted); transition: translate var(--motion); }
ds-icon:dir(rtl) { scale: -1 1; }
@media (hover: hover) { a:hover b { text-decoration: underline; } a:hover ds-icon { translate: s(1); } }
${linked()}`,
    },
  },
}));

export const NOTICES = {
  'not-found': notFound,
  maintenance,
  'coming-soon': comingSoon,
  'age-check': ageCheck,
  'country-choice': countryChoice,
};
