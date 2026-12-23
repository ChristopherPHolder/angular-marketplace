/**
 * `blocks/ads`: one ad of one campaign that is running right now. Every one says
 * that it is an ad and who paid. When there is none, or it can't be loaded, the
 * page looks as if nothing was planned there.
 */
import {
  SHADE,
  block,
  image,
  join,
  linked,
  load,
  pathTo,
} from '../families/block.mjs';
import { seedOf } from '../families/about.mjs';
import { choice, number, text } from '../options.mjs';

const PLACEMENT = choice(
  'placement',
  'Which campaigns, by the place they were booked for',
  'home',
  ['home', 'search-results', 'listing-page'],
);
const POSITION = number(
  'position',
  'Which of them, so that two ads on a page differ',
  1,
  1,
  12,
);

const CAMPAIGNS = (placement = 'home', count = 2) =>
  `campaignMother.list(${count}, { status: 'running', placement: '${placement}', startsAt: '2026-03-01T09:00:00Z' })`;

/** What an ad loads: one campaign, and what is still for sale of it. */
function advertised(at, { placement = 'home', isFilmed } = {}) {
  const loaded = load(at, {
    campaign: { optional: true },
    listing: { optional: true },
  });
  return {
    ...loaded,
    skeleton: 'nothing',
    options: [
      { ...PLACEMENT, value: placement },
      ...(isFilmed ? [] : [POSITION]),
    ],
    members: `  private readonly loaded = this.store.ad({
    placement: this.options.placement,
    ${isFilmed ? 'position: 1,\n    isFilmed: true' : 'position: this.options.position'},
  });
  /** Nothing as well when it can't be loaded: nobody misses an ad. */
  protected readonly ad = computed(() => (this.loaded.hasValue() ? this.loaded.value() : null));`,
    inputs: [{ name: 'ad', type: 'Ad | null', value: 'ad()' }],
    mount: {
      seed: seedOf(
        at,
        `{ campaigns: ${CAMPAIGNS(placement)}, listings: listingMother.list(5, { status: 'live', videoAddress: undefined }) }`,
      ),
    },
    proof: 'campaignMother.list(1)[0].name',
    tests: [
      `  it('says that it is an ad, and whose', async () => {
    mount${at.name}();

    expect(await screen.findByText('Ad')).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Paid for by ' + campaignMother.list(1)[0].advertiserName)).toBeInstanceOf(HTMLElement);
  });`,
      `  it('leaves no trace where nobody advertises', async () => {
    mount${at.name}({ options: { placement: 'listing-page' } });

    await TestBed.inject(ApplicationRef).whenStable();
    expect(screen.queryByText('Ad')).toBeNull();
  });`,
    ],
  };
}

const LISTING = (at) => pathTo(at, 'listing');
const PLAIN = `h3, p { margin: 0; }
h3 { font: 700 1.25rem / 1.2 var(--font-heading); text-wrap: balance; }`;

const displayAd = block((at, { adLabel }) => {
  const loaded = advertised(at);
  return {
    ...loaded,
    doc: 'An ad with a picture, in one of the three usual sizes.',
    options: [
      ...loaded.options,
      choice('size', 'Its size', 'wide', ['wide', 'box', 'tall']),
      text('label', 'Text of the button', 'Have a look'),
    ],
    tests: [
      ...loaded.tests,
      `  it('shows the second campaign where the first one is already', async () => {
    mount${at.name}({ options: { position: 2 } });

    expect(await screen.findByText(campaignMother.list(2)[1].name)).toBeInstanceOf(HTMLElement);
  });`,
    ],
    designs: {
      one: {
        template: `@if (ad(); as shown) {
  @let campaign = shown.campaign;
  @let first = shown.listings[0];
  <aside [attr.data-size]="options().size" [attr.aria-label]="'Ad from {name}' | text: { name: campaign.advertiserName }">
    <div class="picture">${image('campaign.picture ?? first.pictures[0]', '100vw', '40vw')}</div>
    <div class="words">
      ${adLabel('campaign')}
      <h3><a [coreMarketLink]="'${LISTING(at)}/' + first.id">{{ campaign.name }}</a></h3>
      <span class="go">{{ options().label | text }} <ds-icon name="arrow-right" /></span>
    </div>
  </aside>
}`,
        styles: `aside { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); overflow: hidden; margin-inline: auto; border: 1px solid var(--color-border); border-radius: var(--radius); background: var(--color-surface); color: var(--color-text); }
${PLAIN}
.picture { position: relative; min-block-size: 10rem; background: var(--color-border); }
core-media-image { position: absolute; inset: 0; }
.words { display: grid; align-content: center; justify-items: start; gap: s(2.5); padding: s(4); }
h3 a { color: inherit; text-decoration: none; }
h3 a::after { position: absolute; inset: 0; z-index: 1; content: ''; }
aside:has(a:focus-visible) { outline: 2px solid var(--color-focus); outline-offset: 2px; }
a:focus-visible { outline: 0; }
.go { display: inline-flex; align-items: center; gap: s(1.5); font: 600 0.9375rem var(--font-body); }
.go ds-icon { transition: translate var(--motion); }
.go ds-icon:dir(rtl) { scale: -1 1; }
@media (hover: hover) { aside:hover h3 { text-decoration: underline; text-underline-offset: 0.15em; } aside:hover .go ds-icon { translate: s(1); } }
[data-size='box'] { inline-size: min(100%, 21rem); }
[data-size='tall'] { inline-size: min(100%, 19rem); min-block-size: 36rem; color: var(--color-background); }
[data-size='tall'] > * { grid-area: 1 / 1; }
[data-size='tall'] .words { position: relative; align-content: end; background: linear-gradient(transparent 30%, ${SHADE} 65%); --color-text-muted: currentcolor; }
[data-size='tall'] h3 { font-size: 1.75rem; }
@wide {
  [data-size='wide'] { grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr); min-block-size: 12rem; }
  [data-size='wide'] .picture { order: 1; }
  [data-size='wide'] .words { padding: s(6) s(8); }
  [data-size='wide'] h3 { font-size: 1.75rem; }
}`,
      },
    },
  };
});

const nativeAd = block((at, { adLabel }) => {
  const loaded = advertised(at, { placement: 'search-results' });
  return {
    ...loaded,
    doc: 'An ad in the shape of a search result, to stand between them. Its color and its label tell it apart.',
    tests: [
      ...loaded.tests,
      `  it('says what the thing in it costs', async () => {
    mount${at.name}();

    expect(await screen.findByText(listingMother.list(1)[0].title)).toBeInstanceOf(HTMLElement);
  });`,
    ],
    designs: {
      one: {
        template: `@if (ad(); as shown) {
  @let campaign = shown.campaign;
  @let first = shown.listings[0];
  <aside [attr.aria-label]="'Ad from {name}' | text: { name: campaign.advertiserName }">
    <div class="picture">${image('first.pictures[0]', '35vw', '14rem')}</div>
    <div class="words">
      ${adLabel('campaign')}
      <h3><a [coreMarketLink]="'${LISTING(at)}/' + first.id">{{ campaign.name }}</a></h3>
      <p>{{ first | listingTitle }}</p>
      <p class="price">{{ first.price | money }}</p>
    </div>
  </aside>
}`,
        styles: `aside { position: relative; display: grid; grid-template-columns: clamp(6.5rem, 34cqi, 14rem) minmax(0, 1fr); gap: s(4); padding: s(3); border-inline-start: 3px solid var(--color-primary); border-radius: var(--radius); background: color-mix(in srgb, var(--color-primary) 7%, var(--color-background)); color: var(--color-text); font: 400 0.9375rem / 1.4 var(--font-body); }
${PLAIN}
h3 { font-size: 1.0625rem; }
.picture { position: relative; min-block-size: 7rem; overflow: hidden; border-radius: var(--radius); background: var(--color-border); }
core-media-image { position: absolute; inset: 0; }
.words { display: grid; align-content: center; justify-items: start; gap: s(1.5); min-inline-size: 0; }
.price { font-weight: 700; font-size: 1.0625rem; }
a { color: inherit; text-decoration: none; }
a::after { position: absolute; inset: 0; z-index: 1; content: ''; }
aside:has(a:focus-visible) { outline: 2px solid var(--color-focus); outline-offset: 2px; }
a:focus-visible { outline: 0; }
@media (hover: hover) { aside:hover h3 { text-decoration: underline; text-underline-offset: 0.15em; } }`,
      },
    },
  };
});

const interstitial = block((at, { adLabel }) => {
  const loaded = advertised(at);
  return {
    ...loaded,
    doc: 'An ad over the page. It comes once somebody has been there for a while, can always be closed right away, and doesn’t come back for days.',
    options: [
      ...loaded.options,
      number('seconds', 'Seconds until it comes', 8, 3, 120),
      number('days', 'Days until the same one may come again', 7, 1, 60),
      text('label', 'Text of the button', 'Have a look'),
    ],
    injects: join(
      loaded.injects,
      '  private readonly storage = inject(BrowserStorage);',
    ),
    mount: {
      ...loaded.mount,
      providers: ['provideBrowserStorageFake()'],
      returns: 'TestBed.inject(BrowserStorageFake)',
    },
    proof: undefined,
    tests: [
      `  it('waits, and comes only once', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    onTestFinished(() => {
      vi.useRealTimers();
    });
    const storage = mount${at.name}();
    await TestBed.inject(ApplicationRef).whenStable();
    expect(screen.queryByRole('dialog')).toBeNull();

    vi.advanceTimersByTime(8_000);

    const [campaign] = campaignMother.list(1);
    expect(await screen.findByRole('dialog', { name: campaign.name })).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Ad')).toBeInstanceOf(HTMLElement);
    expect(storage.get('ads-seen')).toHaveProperty([campaign.id]);
  });`,
      `  it('stays away from who has just seen it', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    onTestFinished(() => {
      vi.useRealTimers();
    });
    const storage = mount${at.name}();
    storage.set('ads-seen', { [campaignMother.list(1)[0].id]: Date.now() });

    await TestBed.inject(ApplicationRef).whenStable();
    vi.advanceTimersByTime(8_000);
    await TestBed.inject(ApplicationRef).whenStable();

    expect(screen.queryByRole('dialog')).toBeNull();
  });`,
    ],
    members: join(
      loaded.members,
      `  protected readonly isOpen = signal(false);
  private readonly isReady = signal(false);

  constructor() {
    // The server has nobody to wait for.
    afterNextRender(() => this.isReady.set(true));
    effect((onCleanup) => {
      const ad = this.ad();
      if (!this.isReady() || !ad) return;
      const timer = setTimeout(() => this.come(ad.campaign.id), this.options.seconds * 1000);
      onCleanup(() => clearTimeout(timer));
    });
  }

  private come(id: string): void {
    const seen = this.storage.get<Record<string, number>>('ads-seen') ?? {};
    const isRecent = (at = 0) => Date.now() - at < this.options.days * 86_400_000;
    if (isRecent(seen[id])) return;
    const others = Object.entries(seen).filter(([, at]) => isRecent(at));
    this.storage.set('ads-seen', { ...Object.fromEntries(others), [id]: Date.now() });
    this.isOpen.set(true);
  }`,
    ),
    inputs: [
      ...loaded.inputs,
      { name: 'isOpen', type: 'boolean', value: 'isOpen()' },
    ],
    outputs: [{ name: 'closed', type: 'void', call: 'isOpen.set(false)' }],
    designs: {
      one: {
        template: `@if (isOpen() && ad(); as shown) {
  @let campaign = shown.campaign;
  @let first = shown.listings[0];
  <ds-dialog [open]="true" size="medium" [heading]="campaign.name" [closeLabel]="'Close' | text" (openChange)="closed.emit()">
    <div class="picture">${image('campaign.picture ?? first.pictures[0]', '90vw', '36rem', ' ratio="16 / 9"')}</div>
    ${adLabel('campaign')}
    <ng-container slot="actions">
      <button dsButton variant="secondary" type="button" (click)="closed.emit()">[[Not now]]</button>
      <a dsButton [coreMarketLink]="'${LISTING(at)}/' + first.id">{{ options().label | text }}</a>
    </ng-container>
  </ds-dialog>
}`,
        styles: `.picture { overflow: hidden; margin-block-end: s(3); border-radius: var(--radius); background: var(--color-border); }`,
      },
    },
  };
});

const videoAd = block((at, { adLabel }) => {
  const loaded = advertised(at, { isFilmed: true });
  return {
    ...loaded,
    doc: 'An ad to watch, from the newest campaign that has a video. It never starts by itself.',
    options: [
      ...loaded.options,
      text('label', 'Text of the button', 'Have a look'),
    ],
    proof: undefined,
    tests: [
      `  it('waits until somebody plays it', async () => {
    const [first, ...others] = listingMother.list(4, { status: 'live', videoAddress: undefined });
    mount${at.name}({ seed: { campaigns: ${CAMPAIGNS('home', 1)}, listings: [{ ...first, videoAddress: '/demo/tour.mp4' }, ...others] } });

    const [campaign] = campaignMother.list(1);
    expect(await screen.findByRole('button', { name: \`Play: \${campaign.name}\` })).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Ad')).toBeInstanceOf(HTMLElement);
  });`,
      `  it('is not there when no campaign has a video', async () => {
    mount${at.name}();

    await TestBed.inject(ApplicationRef).whenStable();
    expect(screen.queryByText('Ad')).toBeNull();
  });`,
    ],
    designs: {
      one: {
        template: `@if (ad(); as shown) {
  @let campaign = shown.campaign;
  @let first = filmed(shown);
  <aside [attr.aria-label]="'Ad from {name}' | text: { name: campaign.advertiserName }">
    <ds-video cover ratio="16 / 9" [src]="first.videoAddress ?? ''" [poster]="campaign.picture?.src ?? first.pictures[0]?.src" [label]="campaign.name" [playLabel]="'Play' | text" />
    <div class="bar">
      <div class="words">
        ${adLabel('campaign')}
        <h3>{{ campaign.name }}</h3>
      </div>
      <a dsButton [coreMarketLink]="'${LISTING(at)}/' + first.id">{{ options().label | text }}</a>
    </div>
  </aside>
}`,
        styles: `aside { overflow: hidden; max-inline-size: 56rem; margin-inline: auto; border-radius: var(--radius); background: var(--color-text); color: var(--color-background); }
${PLAIN}
.bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: s(3) s(6); padding: s(4); --color-text-muted: currentcolor; }
.words { display: grid; gap: s(1.5); }`,
        members: `  protected readonly filmed = ({ listings }: Ad) => listings.find(({ videoAddress }) => videoAddress) ?? listings[0];`,
      },
    },
  };
});

const shoppableAd = block((at, { adLabel }) => {
  const loaded = advertised(at);
  return {
    ...loaded,
    doc: 'An ad one can buy from: the picture of a campaign, and what is in it with a button for the bag.',
    injects: join(
      loaded.injects,
      '  private readonly actions = inject(Actions);',
    ),
    members: join(
      loaded.members,
      `  /** Not every market has a bag. */
  protected readonly hasBag = computed(() => this.actions.isAvailable('bag.add'));

  protected async add(listingId: string): Promise<void> {
    await this.actions.run({ name: 'bag.add', params: { listingId } });
  }`,
    ),
    mount: { ...loaded.mount, providers: ['provideActionsFake()'] },
    testing: [...loaded.testing, 'core/actions/testing'],
    inputs: [
      ...loaded.inputs,
      { name: 'hasBag', type: 'boolean', value: 'hasBag()' },
    ],
    outputs: [{ name: 'added', type: 'string', call: 'add($event)' }],
    tests: [
      ...loaded.tests,
      `  it('puts something in the bag', async () => {
    mount${at.name}();

    const [listing] = listingMother.list(1);
    await userEvent.click(await screen.findByRole('button', { name: \`Add \${listing.title} to the bag\` }));

    await expect.poll(() => TestBed.inject(ActionsFake).ran()).toEqual([{ name: 'bag.add', params: { listingId: listing.id } }]);
  });`,
    ],
    designs: {
      one: {
        template: `@if (ad(); as shown) {
  @let campaign = shown.campaign;
  <aside [attr.aria-label]="'Ad from {name}' | text: { name: campaign.advertiserName }">
    <div class="picture">
      ${image('campaign.picture ?? shown.listings[0].pictures[0]', '100vw', '50vw')}
      <div class="words">
        ${adLabel('campaign')}
        <h3>{{ campaign.name }}</h3>
      </div>
    </div>
    <ul>
      @for (one of shown.listings; track one.id) {
        <li>
          <span class="small" #small>${image('one.pictures[0]', '5rem', '5rem', ' ratio="1"')}</span>
          <span class="about"><a [coreMarketLink]="'${LISTING(at)}/' + one.id">{{ one | listingTitle }}</a> <b>{{ one.price | money }}</b></span>
          @if (hasBag()) {
            <button type="button" interactionAdding #adding="interactionAdding" [picture]="small" [attr.aria-label]="'Add {name} to the bag' | text: { name: (one | listingTitle) }" (click)="added.emit(one.id); adding.celebrate()"><ds-icon name="bag" /></button>
          }
        </li>
      }
    </ul>
  </aside>
}`,
        styles: `aside { display: grid; grid-template-columns: minmax(0, 1fr); overflow: hidden; border: 1px solid var(--color-border); border-radius: calc(var(--radius) * 1.5); background: var(--color-surface); color: var(--color-text); font: 400 0.9375rem / 1.4 var(--font-body); }
${PLAIN}
.picture { position: relative; display: grid; align-items: end; min-block-size: 15rem; background: var(--color-border); color: var(--color-background); }
.picture > core-media-image { position: absolute; inset: 0; }
.words { position: relative; display: grid; gap: s(2); padding: s(12) s(4) s(4); background: linear-gradient(transparent, ${SHADE} s(11)); --color-text-muted: currentcolor; }
h3 { font-size: clamp(1.375rem, 1rem + 2cqi, 2.25rem); }
ul { display: grid; align-content: center; margin: 0; padding: s(2) s(4); list-style: none; }
li { display: grid; grid-template-columns: 4.5rem minmax(0, 1fr) auto; align-items: center; gap: s(3); padding-block: s(3); }
li + li { border-block-start: 1px solid var(--color-border); }
.small { overflow: hidden; border-radius: var(--radius); background: var(--color-border); }
.about a { color: inherit; text-decoration: none; }
b { display: block; }
@media (hover: hover) { .about a:hover { text-decoration: underline; } button:hover { filter: brightness(1.08); } }
button { display: grid; place-items: center; inline-size: 44px; block-size: 44px; padding: 0; border: 0; border-radius: 50%; background: var(--color-primary); color: var(--color-on-primary); cursor: pointer; }
${linked('button')}
${linked()}
@wide { aside { grid-template-columns: 1.3fr 1fr; } .picture { min-block-size: 24rem; } ul { padding: s(4) s(6); } }`,
      },
    },
  };
});

export const ADS = {
  'display-ad': displayAd,
  'native-ad': nativeAd,
  interstitial,
  'video-ad': videoAd,
  'shoppable-ad': shoppableAd,
};
