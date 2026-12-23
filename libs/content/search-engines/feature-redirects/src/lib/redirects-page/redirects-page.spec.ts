import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideSearchEnginesFakes } from '@marketplace/content/search-engines/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { RedirectsRow } from '../read-redirects';
import { RedirectsPage } from '../redirects-page/redirects-page';

describe(RedirectsPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: '/bikes-old' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: '/summer' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: '/bikes-old' });

    await userEvent.type(screen.getByRole('searchbox'), '/summer');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: '/bikes-old' }))
      .toBeNull();
    expect(screen.getByRole('rowheader', { name: '/summer' })).toBeInstanceOf(
      HTMLElement,
    );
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
      .toEqual(['/summer', '/bikes-old', '/help/shipping.html']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove /bikes-old' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: '/bikes-old' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove /bikes-old' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: '/bikes-old' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH = 'markets/wheels/settings/content/search-engines/redirects';
  const ROWS: readonly RedirectsRow[] = [
    {
      id: 'row-1',
      oldAddress: '/bikes-old',
      newAddress: '/search?type=bicycle',
      since: '2026-09-02',
      visits: 418,
    },
    {
      id: 'row-2',
      oldAddress: '/summer',
      newAddress: '/collections',
      since: '2026-10-01',
      visits: 96,
    },
    {
      id: 'row-3',
      oldAddress: '/help/shipping.html',
      newAddress: '/help',
      since: '2026-04-17',
      visits: 1203,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideSearchEnginesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(RedirectsPage);
    return api;
  }
});
