import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideSourceCatalogFakes } from '@marketplace/platform/source-catalog/testing';
import { AvailableSourcesPage } from '../available-sources-page/available-sources-page';
import { AvailableSourcesRow } from '../read-available-sources';

describe(AvailableSourcesPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Larder' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Stockroom' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Larder' });

    await userEvent.type(screen.getByRole('searchbox'), 'Stockroom');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Larder' }))
      .toBeNull();
    expect(screen.getByRole('rowheader', { name: 'Stockroom' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Markets' }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['Quill', 'Larder', 'Stockroom']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Larder' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Larder' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Larder' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('rowheader', { name: 'Larder' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  const PATH =
    'markets/wheels/settings/platform/source-catalog/available-sources';
  const ROWS: readonly AvailableSourcesRow[] = [
    {
      id: 'row-1',
      source: 'Larder',
      gives: 'Orders and customers',
      markets: 41,
      since: '2025-03-01',
    },
    {
      id: 'row-2',
      source: 'Stockroom',
      gives: 'Listings and prices',
      markets: 88,
      since: '2025-01-10',
    },
    {
      id: 'row-3',
      source: 'Quill',
      gives: 'Guides and texts',
      markets: 23,
      since: '2025-06-05',
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideSourceCatalogFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(AvailableSourcesPage);
    return api;
  }
});
