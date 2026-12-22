import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { useMarket } from '@marketplace/core/configuration/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import {
  answerSearch,
  createSearchResult,
} from '@marketplace/core/search/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import {
  ResultsSeed,
  provideResultsFakes,
} from '@marketplace/search/results/testing';
import { ResultCalendarOptions } from '../result-calendar-options';
import { ResultCalendarSettings } from '../result-calendar-settings/result-calendar-settings';
import { ResultCalendarWidget } from '../result-calendar-widget/result-calendar-widget';

const listings = [
  listingMother.build({
    id: 'demo:1',
    title: 'Harbour loft',
    categoryName: 'Homes',
    sellerId: 'demo:4',
    sellerName: 'Studio Orrin',
    price: { amount: 80, currency: 'EUR' },
    endsAt: '2026-03-12T10:00:00Z',
  }),
  listingMother.build({
    id: 'demo:2',
    title: 'Blue tandem',
    categoryName: 'Bikes',
    sellerId: 'demo:5',
    sellerName: 'Harbour Supply',
    price: { amount: 420, currency: 'EUR' },
    endsAt: '2026-03-14T10:00:00Z',
  }),
  listingMother.build({
    id: 'demo:3',
    title: 'Garden room',
    categoryName: 'Homes',
    sellerId: 'demo:4',
    sellerName: 'Studio Orrin',
    price: { amount: 950, currency: 'EUR' },
    endsAt: '2026-03-14T12:00:00Z',
  }),
];

describe(ResultCalendarWidget, () => {
  it('shows what is on the day somebody chose', async () => {
    const api = mountResultCalendar({ design: 'month' });
    api.onGet('markets/wheels/search', answerSearch(listings));
    await screen.findByText(/Harbour loft/);

    await userEvent.click(screen.getByRole('button', { name: /14/ }));

    expect(await screen.findByText(/Garden room/)).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText(/Harbour loft/)).toBeNull();
  });

  it('goes by the date the catalog asks for', async () => {
    const api = mountResultCalendar({ design: 'agenda' });
    useMarket({
      market: 'wheels',
      catalog: {
        concert: {
          label: 'Concerts',
          attributes: [{ name: 'starts', label: 'Starts', type: 'date' }],
        },
      },
    });
    api.onGet(
      'markets/wheels/search',
      createSearchResult([
        listingMother.build({
          title: 'Night train',
          type: 'concert',
          attributes: { starts: '2026-05-04' },
        }),
      ]),
    );

    await screen.findByText(/Night train/);
    expect(document.querySelector('time')?.dateTime).toBe('2026-05-04');
  });

  it('leaves the page to “no results” when nothing fits', async () => {
    const api = mountResultCalendar();
    api.onGet('markets/wheels/search', createSearchResult([]));

    const words = await screen.findByText(
      'Nothing fits what you are looking for',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when the search failed', async () => {
    const api = mountResultCalendar();
    api.fail('GET', 'markets/wheels/search', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    api.onGet('markets/wheels/search', answerSearch(listings));
    await userEvent.click(again);

    expect((await screen.findAllByText(/Harbour loft/)).length).toBeGreaterThan(
      0,
    );
  });

  it.each(['month', 'agenda'])('says what matters as “%s”', async (design) => {
    mountResultCalendar({ design });

    expect((await screen.findAllByText(/Harbour loft/)).length).toBeGreaterThan(
      0,
    );
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ 'When there is nothing to show': 'say' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ whenEmpty: 'say' });
  });

  function mountResultCalendar({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ResultsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideResultsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideBrowserStorageFake(),
        provideApiClientFake(),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    api.onGet('markets/wheels/search', answerSearch(listings, { pageSize: 2 }));
    TestBed.createComponent(ResultCalendarWidget);
    return api;
  }

  function mountSettings(options: Partial<ResultCalendarOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<ResultCalendarOptions>) => void>();
    TestBed.createComponent(ResultCalendarSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
