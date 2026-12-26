import { NgTemplateOutlet } from '@angular/common';
import {
  ApplicationConfig,
  Component,
  EnvironmentProviders,
  REQUEST,
  Type,
  inject,
  input,
  inputBinding,
  provideAppInitializer,
  provideEnvironmentInitializer,
  signal,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  bootstrapApplication,
  provideClientHydration,
} from '@angular/platform-browser';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ListingType,
  MarketStore,
  OF_THE_LISTING,
  PageConfiguration,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { ErrorReporter } from '@marketplace/core/errors/util';
import {
  LayoutItem,
  LayoutRegistry,
  LayoutSlots,
  ListingTypeLoader,
} from '@marketplace/core/layout/util';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import {
  WidgetRegistryFake,
  provideWidgetRegistryFake,
} from '@marketplace/core/widgets/testing';
import { injectWidget } from '@marketplace/core/widgets/util';
import { FrameLayout } from '../frame-layout/frame-layout';
import { signIn } from '@marketplace/core/session/testing';
import { Slot } from '../slot/slot';
import { PageLayout } from './page-layout';

const GALLERY = { widget: 'listing/details/gallery' };
const PRICE = { widget: 'listing/pricing/price', label: 'What it costs' };
const SIMILAR = { widget: 'discovery/recommendations/similar-listings' };
const NOTHING = { widget: 'listing/details/documents' };
const EMPTY = { widget: 'purchase/auctions/countdown' };
const GONE = { widget: 'product/gone/gone' };

const SEATS = { widget: 'product/seating/seat-map' };

/** A kind of listing that brings something for two slots. */
const TICKET: ListingType = {
  label: 'Ticket',
  attributes: [],
  slots: {
    main: [{ arrange: 'tabs', widgets: [SEATS] }],
    side: [{ arrange: 'tabs', widgets: [PRICE] }],
  },
};

const GONE_ALONE = { arrange: 'tabs', widgets: [GONE] };

type Slots = PageConfiguration['slots'];

interface BlocksOptions {
  readonly replaces?: readonly string[];
  readonly slots: Slots;
  readonly isGone?: boolean;
  readonly hasForm?: boolean;
  readonly listingType?: string;
}

describe(PageLayout, () => {
  it("puts the market's sections after what the page brings", async () => {
    mountPage({
      main: [
        { arrange: 'tabs', widgets: [GONE] },
        { arrange: 'tabs', widgets: [GONE, GALLERY, PRICE] },
      ],
      side: [{ arrange: 'tabs', widgets: [GONE] }],
    });

    await expect
      .poll(() => read('main'))
      .toBe('Comet [Gallery: demo:1] [What it costs: demo:1 price]');
    expect(screen.queryByTestId('side')).toBeNull();
  });

  it('shows everything below each other when a layout is missing or breaks', async () => {
    const { reported } = mountPage(
      { main: [{ arrange: 'broken', widgets: [GALLERY, PRICE] }] },
      'spiral',
    );

    await expect
      .poll(() => read('page'))
      .toMatch(/^Comet demo:1 ?demo:1 price$/);
    expect(reported).toEqual(['layout arrangement/broken']);
  });

  it('makes room for what the market chose instead', async () => {
    const chosen = [{ arrange: 'tabs', widgets: [PRICE] }];
    mountBlocks({ slots: { main: chosen, detail: [GONE_ALONE] } });

    await expect
      .poll(() => read('main'))
      .toBe('Comet [What it costs: demo:1 price]');
    expect(read('detail')).toBe('Facts');
  });

  it('shows only what the market chose where it says so', async () => {
    const chosen = [{ arrange: 'tabs', widgets: [PRICE] }];
    mountBlocks({ slots: { main: chosen }, replaces: ['main', 'detail'] });

    await expect.poll(() => read('main')).toBe('[What it costs: demo:1 price]');
    expect(read('detail')).toBe('Facts');
  });

  it('puts what a template has no slot for into the main one', async () => {
    mountBlocks({ slots: {} });

    await expect.poll(() => read('main')).toBe('Comet About it');
    expect(read('page')).toBe('Comet About it Facts');
  });

  it('can end with something of its own, after what the market chose', async () => {
    mountBlocks({
      slots: { main: [{ arrange: 'tabs', widgets: [PRICE] }] },
      hasForm: true,
    });

    await expect
      .poll(() => read('main'))
      .toBe('Comet [What it costs: demo:1 price] Buy it');
  });

  it('shows nothing else when there is nothing to have a page about', async () => {
    mountBlocks({
      slots: { detail: [{ arrange: 'tabs', widgets: [PRICE] }] },
      isGone: true,
    });

    await expect.poll(() => read('page')).toBe('Gone');
  });

  it('keeps widgets as they are while other code loads', async () => {
    const { registry, market } = mountPage({
      main: [{ arrange: 'tabs', widgets: [GALLERY] }],
    });
    await userEvent.click(await screen.findByRole('button'));

    registry.setWidgets({ ...WIDGETS, 'purchase/bag/buy-box': Price });
    market.use({ ...market.configuration(), texts: { Gallery: 'Bilder' } });

    await expect.poll(() => read('main')).toBe('Comet [Bilder: opened]');
  });

  it('keeps what is for one kind of screen in the page, for the CSS to hide', async () => {
    mountPage({
      main: [
        { arrange: 'tabs', widgets: [{ ...GALLERY, only: 'desktop' }, PRICE] },
      ],
      side: [{ arrange: 'tabs', widgets: [{ ...PRICE, only: 'phone' }] }],
    });

    await expect
      .poll(() => read('main'))
      .toBe('Comet [Gallery (desktop): demo:1] [What it costs: demo:1 price]');
    expect(namesOf('main')).toEqual(['', 'core-only-desktop', '']);
    expect(namesOf('side')).toEqual(['core-only-phone', 'core-only-phone']);
    expect(screen.getByTestId('main').dataset['only']).toBeUndefined();
    expect(screen.getByTestId('side').dataset['only']).toBe('phone');
  });

  it('shows what the kind of listing brings where the market made room', async () => {
    mountPage(
      {
        main: [
          { arrange: OF_THE_LISTING, widgets: [] },
          { arrange: 'tabs', widgets: [GALLERY] },
        ],
      },
      'two-columns',
      'ticket',
    );

    await expect
      .poll(() => read('main'))
      .toBe('Comet [Seat map: Row 4] [Gallery: demo:1]');
    expect(read('side')).toBe('[What it costs: demo:1 price]');
  });

  it('keeps what the page itself brings next to it', async () => {
    mountBlocks({ slots: {}, listingType: 'ticket' });

    await expect
      .poll(() => read('main'))
      .toBe('Comet About it [Seat map: Row 4] [What it costs: demo:1 price]');
  });

  it('shows what somebody adds to a kind of listing while they look at it', async () => {
    const { market } = mountPage({}, 'two-columns', 'ticket');
    await expect.poll(() => read('main')).toBe('Comet [Seat map: Row 4]');

    const { ticket } = market.configuration().catalog;
    const main = [{ arrange: 'boxes', widgets: [PRICE] }];
    market.use({
      ...market.configuration(),
      catalog: { ticket: { ...ticket, slots: { main } } },
    });

    await expect.poll(() => read('main')).toBe('Comet demo:1 price');
  });

  it('draws sections inside of a section, such as columns in a tab', async () => {
    mountPage({
      main: [
        {
          arrange: 'tabs',
          widgets: [GALLERY],
          sections: [
            { arrange: 'boxes', label: 'All of it', widgets: [PRICE, SEATS] },
            { arrange: 'tabs', widgets: [GONE] },
          ],
        },
      ],
    });

    await expect
      .poll(() => read('main'))
      .toMatch(
        /^Comet \[Gallery: demo:1\] \[All of it: demo:1 price ?Row 4\]$/,
      );
  });

  it('shows what is for somebody once they sign in, and leaves the rest alone', async () => {
    mountPage({
      main: [
        {
          arrange: 'tabs',
          widgets: [{ ...PRICE, when: { signedIn: true } }, GALLERY],
        },
      ],
    });
    await userEvent.click(await screen.findByRole('button'));
    await expect.poll(() => read('main')).toBe('Comet [Gallery: opened]');

    signIn();

    await expect
      .poll(() => read('main'))
      .toBe('Comet [What it costs: demo:1 price] [Gallery: opened]');
  });

  it('shows what stands in for a widget this app does not have', async () => {
    mountPage({
      main: [{ arrange: 'tabs', widgets: [{ ...GONE, fallback: PRICE }] }],
    });

    await expect.poll(() => read('main')).toContain('demo:1 price');
  });

  it('marks what comes first on a phone, for the CSS to move it', async () => {
    mountPage({
      main: [
        { arrange: 'boxes', widgets: [GALLERY] },
        { arrange: 'boxes', widgets: [PRICE], onPhone: 'first' },
      ],
    });

    await expect.poll(() => read('main')).toMatch(/demo:1 ?demo:1 price$/);
    expect(namesOf('main')).toEqual(['', '', 'core-first-on-phone', '']);
  });

  it.each([
    ['a widget that hides itself', NOTHING],
    ['a widget with a hidden frame', EMPTY],
  ])('leaves no gap for %s', async (_, nothing) => {
    mountPage({
      main: [{ arrange: 'boxes', widgets: [nothing, PRICE] }],
      side: [{ arrange: 'boxes', widgets: [nothing] }],
    });

    await expect.poll(() => read('main')).toContain('demo:1 price');
    expect(displayOfBoxes('main')).toEqual(['none', 'block']);
    expect(getComputedStyle(screen.getByTestId('side')).display).toBe('none');
    expect(getComputedStyle(screen.getByTestId('main')).display).toBe('block');
  });

  it('says no title twice where the template has one for a single thing', async () => {
    mountPage({
      side: [{ arrange: 'boxes', widgets: [SIMILAR] }],
      detail: [{ arrange: 'boxes', widgets: [SIMILAR, PRICE] }],
    });

    await expect.poll(() => read('detail')).toContain('Similar');
    expect(displayOfHeading('side')).toBe('none');
    expect(displayOfHeading('detail')).toBe('block');
  });

  it('is the same page on every device, from the server to a resized window', async () => {
    const warnings = vi.spyOn(console, 'warn');
    const matchMedia = vi.fn();
    vi.stubGlobal('matchMedia', matchMedia);
    onTestFinished(() => void vi.unstubAllGlobals());
    const html = await drawOnServer('iPhone; Mobile');
    expect(await drawOnServer('Macintosh')).toBe(html);
    const drawn = new DOMParser().parseFromString(html, 'text/html');
    document.body.replaceChildren(...drawn.body.childNodes);
    const [price] = screen.getAllByText('demo:1 price');
    const seats = screen.getByText('Row 4');

    const app = await bootstrapApplication(TicketPage, configure());
    onTestFinished(() => app.destroy());
    await app.whenStable();

    expect(screen.getAllByText('demo:1 price')[0]).toBe(price);
    expect(screen.getByText('Row 4')).toBe(seats);
    expect(read('frame')).toBe(
      'Frame: Comet [Gallery (desktop): demo:1] demo:1 price [Seat map: Row 4] [What it costs: demo:1 price]',
    );

    const changes = new MutationObserver(() => undefined);
    const everything = { attributes: true, childList: true, subtree: true };
    changes.observe(document.body, everything);
    vi.stubGlobal('innerWidth', 390);
    window.dispatchEvent(new Event('resize'));
    await app.whenStable();

    expect(changes.takeRecords()).toEqual([]);
    expect(matchMedia).not.toHaveBeenCalled();
    expect(warnings.mock.calls).toEqual([]);
  });

  async function drawOnServer(userAgent: string) {
    const { renderApplication, provideServerRendering } = await import(
      '@angular/platform-server'
    );
    // The server platform switches this on for everything, but only once.
    vi.stubGlobal('ngServerMode', true);
    onTestFinished(() => void vi.stubGlobal('ngServerMode', false));
    const request = new Request('https://demo.test/', {
      headers: { 'user-agent': userAgent },
    });
    const config = configure(provideServerRendering());
    const html = await renderApplication(
      (context) => bootstrapApplication(TicketPage, config, context),
      {
        document: '<core-ticket-page></core-ticket-page>',
        url: '/',
        platformProviders: [{ provide: REQUEST, useValue: request }],
      },
    );
    vi.stubGlobal('ngServerMode', false);
    return html;
  }

  /** An app with a page in it, for the server or the browser. */
  function configure(...providers: EnvironmentProviders[]): ApplicationConfig {
    const slots: Slots = {
      main: [
        { arrange: 'tabs', widgets: [{ ...GALLERY, only: 'desktop' }] },
        { arrange: 'missing', widgets: [PRICE] },
      ],
    };
    return {
      providers: [
        ...providers,
        provideClientHydration(),
        // Pages do that before they open.
        provideAppInitializer(() => inject(ListingTypeLoader).loadDrawn()),
        ...providePage(slots, 'two-columns'),
      ],
    };
  }

  function mountPage(
    slots: Slots,
    template = 'two-columns',
    listingType?: string,
  ) {
    const reported: string[] = [];
    TestBed.configureTestingModule({
      rethrowApplicationErrors: false,
      providers: providePage(slots, template, reported),
    });
    TestBed.createComponent(ListingPage, {
      bindings: [inputBinding('listingType', () => listingType)],
    });
    return {
      registry: TestBed.inject(WidgetRegistryFake),
      market: TestBed.inject(MarketStore),
      reported,
    };
  }

  function mountBlocks({
    slots,
    isGone = false,
    hasForm = false,
    listingType,
    replaces,
  }: BlocksOptions) {
    TestBed.configureTestingModule({
      providers: providePage(slots, 'workspace/two-columns', [], replaces),
    });
    TestBed.createComponent(BlocksPage, {
      bindings: [
        inputBinding('isGone', () => isGone),
        inputBinding('hasForm', () => hasForm),
        inputBinding('listingType', () => listingType),
      ],
    });
  }

  function providePage(
    slots: Slots,
    template: string,
    reported: string[] = [],
    replaces?: readonly string[],
  ) {
    const report = (_: unknown, where: string) => reported.push(where);
    return [
      provideWidgetRegistryFake(),
      provideTrackerFake(),
      { provide: LayoutRegistry, useClass: LoadedLayouts },
      { provide: ErrorReporter, useValue: { report } },
      provideEnvironmentInitializer(() => {
        inject(WidgetRegistryFake).setWidgets(WIDGETS);
        const pages = { 'listing-details': { template, slots, replaces } };
        inject(MarketStore).use(
          mergeConfiguration({ pages, catalog: { ticket: TICKET } }),
        );
      }),
    ];
  }

  function read(name: string) {
    const text = screen.queryByTestId(name)?.textContent;
    return text?.replace(/\s+/g, ' ').replaceAll(' ]', ']').trim();
  }

  /** Whether the boxes around the widgets of a slot take any room. */
  function displayOfBoxes(slot: string) {
    const boxes = screen.getByTestId(slot).querySelectorAll('.box');
    return [...boxes].map((box) => getComputedStyle(box).display);
  }

  function displayOfHeading(slot: string) {
    const heading = within(screen.getByTestId(slot)).getByText('Similar');
    return getComputedStyle(heading).display;
  }

  /** Of the sections in a slot, each followed by its widgets. */
  function namesOf(slot: string) {
    const parts = screen
      .getByTestId(slot)
      .querySelectorAll('core-section, core-widget-host');
    return [...parts].map(({ className }) => className);
  }
});

@Component({
  selector: 'core-listing-page',
  imports: [FrameLayout, PageLayout, Slot],
  template: `<core-frame-layout data-testid="frame">
    <ng-template coreSlot="main">
      <core-page-layout
        data-testid="page"
        page="listing-details"
        [context]="{ listingId: 'demo:1' }"
        [listingType]="listingType()"
      >
        <ng-template coreSlot="main">Comet </ng-template>
      </core-page-layout>
    </ng-template>
  </core-frame-layout>`,
})
class ListingPage {
  readonly listingType = input<string>();
}

/** A page about a kind of listing that brings something. */
@Component({
  selector: 'core-ticket-page',
  imports: [ListingPage],
  template: `<core-listing-page listingType="ticket" />`,
})
class TicketPage {}

/** It brings something for several slots. A workspace has none called `summary`. */
@Component({
  selector: 'core-blocks-page',
  imports: [PageLayout, Slot],
  template: `<core-page-layout
    data-testid="page"
    page="listing-details"
    [context]="{ listingId: 'demo:1' }"
    [listingType]="listingType()"
  >
    <ng-template coreSlot="summary">Comet </ng-template>
    <ng-template coreSlot="main" use="default">About it </ng-template>
    <ng-template coreSlot="detail" use="default">Facts</ng-template>
    @if (hasForm()) {
      <ng-template coreSlot="main" use="last">Buy it</ng-template>
    }
    @if (isGone()) {
      <ng-template coreSlot="main" use="alone">Gone</ng-template>
    }
  </core-page-layout>`,
})
class BlocksPage {
  readonly isGone = input(false);
  readonly hasForm = input(false);
  readonly listingType = input<string>();
}

@Component({
  selector: 'core-two-columns',
  imports: [NgTemplateOutlet],
  template: `
    @for (name of ['main', 'side', 'detail']; track name) {
      @if (slots()[name]; as slot) {
        <div
          [class.core-titled]="slot.isSingle"
          [attr.data-testid]="name"
          [attr.data-only]="slot.only"
        >
          <ng-container [ngTemplateOutlet]="slot.content" />
        </div>
      }
    }
  `,
})
class TwoColumns {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input({});
}

@Component({
  selector: 'core-frame',
  imports: [NgTemplateOutlet],
  template: `Frame:
    <ng-container [ngTemplateOutlet]="slots()['main']?.content" />`,
})
class Frame {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input({});
}

@Component({
  selector: 'core-tabs',
  imports: [NgTemplateOutlet],
  template: `@for (item of items(); track item.id) {
    [{{ item.label }}{{ item.only ? ' (' + item.only + ')' : '' }}:
    <ng-container [ngTemplateOutlet]="item.content" />]
  }`,
})
class Tabs {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input({});
}

@Component({
  selector: 'core-boxes',
  imports: [NgTemplateOutlet],
  template: `@for (item of items(); track item.id) {
    <div class="box">
      <ng-container [ngTemplateOutlet]="item.content" />
    </div>
  }`,
})
class Boxes extends Tabs {}

@Component({ selector: 'core-broken', template: '' })
class Broken extends Tabs {
  constructor() {
    super();
    throw new Error('Broken');
  }
}

@Component({
  selector: 'core-gallery',
  template: `<button type="button" (click)="state.set('opened')">
    {{ state() }}
  </button>`,
})
class Gallery {
  protected readonly state = signal(injectWidget().context['listingId']);
}

@Component({
  selector: 'core-price',
  template: `<span>{{ widget.context['listingId'] }} price</span>`,
})
class Price {
  protected readonly widget = injectWidget();
}

@Component({ selector: 'core-similar', template: `<h2>Similar</h2>` })
class Similar {}

@Component({ selector: 'core-seats', template: 'Row 4' })
class Seats {}

/** It hides itself, because there is nothing to show. */
@Component({
  selector: 'core-nothing',
  template: '',
  host: { hidden: '' },
})
class Nothing {}

/** Its frame does, as most widgets have one. */
@Component({
  selector: 'core-empty-frame',
  template: '<div hidden>Nothing yet</div>',
})
class EmptyFrame {}

const WIDGETS = {
  [GALLERY.widget]: Gallery,
  [PRICE.widget]: Price,
  [SIMILAR.widget]: Similar,
  [NOTHING.widget]: Nothing,
  [EMPTY.widget]: EmptyFrame,
  [SEATS.widget]: Seats,
};
const LAYOUTS: Readonly<Record<string, Type<unknown>>> = {
  'frame/header-and-footer': Frame,
  'details/two-columns': TwoColumns,
  'workspace/two-columns': TwoColumns,
  'arrangement/tabs': Tabs,
  'arrangement/boxes': Boxes,
  'arrangement/broken': Broken,
};

class LoadedLayouts extends LayoutRegistry {
  load = async () => TwoColumns;
  find = (kind: string, name: string) => LAYOUTS[`${kind}/${name}`];
}
