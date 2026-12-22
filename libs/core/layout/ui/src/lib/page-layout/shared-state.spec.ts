import {
  ApplicationConfig,
  Component,
  EnvironmentProviders,
  computed,
  inject,
  input,
  inputBinding,
  provideEnvironmentInitializer,
  signal,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  bootstrapApplication,
  provideClientHydration,
} from '@angular/platform-browser';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import {
  contributeToPage,
  pageKey,
  pageList,
  readFromPage,
  shareWithPage,
} from '@marketplace/core/page-state/util';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import {
  WidgetRegistryFake,
  provideWidgetRegistryFake,
} from '@marketplace/core/widgets/testing';
import { PageLayout } from './page-layout';

const SEATS = pageKey<number>('seats');
const COSTS = pageList<{ readonly amount: number }>('costs');

const SEAT_MAP = { widget: 'product/seating/seat-map' };
const PRICE = { widget: 'listing/pricing/price' };
const INSURANCE = { widget: 'purchase/checkout/insurance' };

describe('what the widgets of a page share', () => {
  it('reaches every widget of the page, and none of another page', async () => {
    TestBed.configureTestingModule({ providers: providePage() });
    TestBed.createComponent(TwoPages);

    await userEvent.click((await screen.findAllByText('One more seat'))[0]);

    await expect.poll(prices).toEqual(['2 seats: 23', '1 seats: 13']);
  });

  it('starts anew with another listing', async () => {
    const listing = signal('demo:1');
    TestBed.configureTestingModule({ providers: providePage() });
    TestBed.createComponent(ListingPage, {
      bindings: [inputBinding('listingId', listing)],
    });
    await userEvent.click(await screen.findByText('One more seat'));
    await expect.poll(prices).toEqual(['2 seats: 23']);

    listing.set('demo:2');
    await expect.poll(prices).toEqual(['1 seats: 13']);

    listing.set('demo:1');
    await expect.poll(prices).toEqual(['2 seats: 23']);
  });

  it('is the same from the server to the browser', async () => {
    const warnings = vi.spyOn(console, 'warn');
    const html = await drawOnServer();
    const drawn = new DOMParser().parseFromString(html, 'text/html');
    document.body.replaceChildren(...drawn.body.childNodes);
    const [price] = screen.getAllByText(/seats:/);
    // The price comes before the insurance, and still counts it.
    expect(prices()).toEqual(['1 seats: 13']);

    const app = await bootstrapApplication(ListingPage, configure());
    onTestFinished(() => app.destroy());
    await app.whenStable();

    expect(screen.getAllByText(/seats:/)).toEqual([price]);
    expect(prices()).toEqual(['1 seats: 13']);
    expect(warnings.mock.calls).toEqual([]);
  });

  async function drawOnServer() {
    const { renderApplication, provideServerRendering } = await import(
      '@angular/platform-server'
    );
    // The server platform switches this on for everything, but only once.
    vi.stubGlobal('ngServerMode', true);
    onTestFinished(() => void vi.stubGlobal('ngServerMode', false));
    const config = configure(provideServerRendering());
    const html = await renderApplication(
      (context) => bootstrapApplication(ListingPage, config, context),
      { document: '<core-listing-page></core-listing-page>', url: '/' },
    );
    vi.stubGlobal('ngServerMode', false);
    return html;
  }

  function configure(...providers: EnvironmentProviders[]): ApplicationConfig {
    return {
      providers: [...providers, provideClientHydration(), ...providePage()],
    };
  }

  function providePage() {
    return [
      provideWidgetRegistryFake(),
      provideTrackerFake(),
      { provide: LayoutRegistry, useClass: NoLayouts },
      provideEnvironmentInitializer(() => {
        inject(WidgetRegistryFake).setWidgets({
          [SEAT_MAP.widget]: SeatMap,
          [PRICE.widget]: Price,
          [INSURANCE.widget]: Insurance,
        });
        const widgets = [PRICE, SEAT_MAP, INSURANCE];
        const slots = { main: [{ arrange: 'stack', widgets }] };
        const pages = { 'listing-details': { template: '', slots } };
        inject(MarketStore).use(mergeConfiguration({ pages }));
      }),
    ];
  }

  function prices() {
    return screen
      .queryAllByText(/seats:/)
      .map(({ textContent }) => textContent?.trim());
  }
});

@Component({
  selector: 'core-listing-page',
  imports: [PageLayout],
  template: `<core-page-layout
    page="listing-details"
    [context]="{ listingId: listingId() }"
  />`,
})
class ListingPage {
  readonly listingId = input('demo:1');
}

@Component({
  selector: 'core-two-pages',
  imports: [ListingPage],
  template: `<core-listing-page /><core-listing-page listingId="demo:2" />`,
})
class TwoPages {}

@Component({
  selector: 'core-seat-map',
  template: `<button type="button" (click)="seats.set((seats() ?? 1) + 1)">
    One more seat
  </button>`,
})
class SeatMap {
  protected readonly seats = shareWithPage(SEATS);
}

@Component({ selector: 'core-insurance', template: 'Insured' })
class Insurance {
  constructor() {
    contributeToPage(COSTS, 'insurance', () => ({ amount: 3 }));
  }
}

@Component({
  selector: 'core-price',
  template: `<p>{{ seats() ?? 1 }} seats: {{ total() }}</p>`,
})
class Price {
  protected readonly seats = readFromPage(SEATS);
  private readonly costs = readFromPage(COSTS);
  protected readonly total = computed(() =>
    this.costs().reduce(
      (sum, { amount }) => sum + amount,
      (this.seats() ?? 1) * 10,
    ),
  );
}

/** Everything is below each other then. */
class NoLayouts extends LayoutRegistry {
  load = () => Promise.reject(new Error('There are none'));
  find = () => undefined;
}
