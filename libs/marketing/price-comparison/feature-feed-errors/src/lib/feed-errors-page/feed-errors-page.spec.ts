import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { providePriceComparisonFakes } from '@marketplace/marketing/price-comparison/testing';
import { FeedErrorsPage } from '../feed-errors-page/feed-errors-page';
import { FeedErrorsRow } from '../read-feed-errors';

describe(FeedErrorsPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'City bike, green' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Garden shed' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'City bike, green' });

    await userEvent.type(screen.getByRole('searchbox'), 'Garden shed');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'City bike, green' }))
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'Garden shed' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove City bike, green' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'City bike, green' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove City bike, green' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'City bike, green' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH = 'markets/wheels/settings/marketing/price-comparison/feed-errors';
  const ROWS: readonly FeedErrorsRow[] = [
    {
      id: 'row-1',
      listing: 'City bike, green',
      site: 'Pricewise',
      problem: 'No picture large enough',
      since: '2026-12-18',
    },
    {
      id: 'row-2',
      listing: 'Garden shed',
      site: 'Comparo',
      problem: 'Price is missing its currency',
      since: '2026-12-20',
    },
    {
      id: 'row-3',
      listing: 'Sail dinghy',
      site: 'Pricewise',
      problem: 'Title is longer than allowed',
      since: '2026-12-21',
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        providePriceComparisonFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(FeedErrorsPage);
    return api;
  }
});
