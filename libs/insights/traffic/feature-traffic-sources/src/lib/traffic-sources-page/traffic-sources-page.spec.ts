import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideTrafficFakes } from '@marketplace/insights/traffic/testing';
import { TrafficSourcesRow } from '../read-traffic-sources';
import { TrafficSourcesPage } from '../traffic-sources-page/traffic-sources-page';

describe(TrafficSourcesPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Search on this market' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Collections' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Search on this market' });

    await userEvent.type(screen.getByRole('searchbox'), 'Collections');

    await expect
      .poll(() =>
        screen.queryByRole('rowheader', { name: 'Search on this market' }),
      )
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'Collections' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Visits' }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual([
        'Ads',
        'Links from elsewhere',
        'Collections',
        'Search on this market',
      ]);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Remove Search on this market',
      }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Search on this market' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Remove Search on this market',
      }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'Search on this market' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH = 'markets/wheels/settings/insights/traffic/traffic-sources';
  const ROWS: readonly TrafficSourcesRow[] = [
    {
      id: 'row-1',
      source: 'Search on this market',
      visits: 4120,
      share: '52%',
      bought: 88,
    },
    {
      id: 'row-2',
      source: 'Collections',
      visits: 1310,
      share: '17%',
      bought: 31,
    },
    {
      id: 'row-3',
      source: 'Links from elsewhere',
      visits: 960,
      share: '12%',
      bought: 9,
    },
    {
      id: 'row-4',
      source: 'Ads',
      visits: 740,
      share: '9%',
      bought: 21,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideTrafficFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(TrafficSourcesPage);
    return api;
  }
});
