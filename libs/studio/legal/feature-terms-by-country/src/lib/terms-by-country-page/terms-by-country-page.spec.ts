import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideLegalFakes } from '@marketplace/studio/legal/testing';
import { TermsByCountryRow } from '../read-terms-by-country';
import { TermsByCountryPage } from '../terms-by-country-page/terms-by-country-page';

describe(TermsByCountryPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Austria' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'France' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Austria' });

    await userEvent.type(screen.getByRole('searchbox'), 'France');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Austria' }))
      .toBeNull();
    expect(screen.getByRole('rowheader', { name: 'France' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Days to return' }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['Austria', 'France', 'Norway']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Austria' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Austria' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Austria' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('rowheader', { name: 'Austria' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  const PATH = 'markets/wheels/settings/studio/legal/terms-by-country';
  const ROWS: readonly TermsByCountryRow[] = [
    {
      id: 'row-1',
      country: 'Austria',
      version: '4',
      since: '2026-01-01',
      daysReturn: 14,
    },
    {
      id: 'row-2',
      country: 'France',
      version: '3',
      since: '2025-07-01',
      daysReturn: 14,
    },
    {
      id: 'row-3',
      country: 'Norway',
      version: '1',
      since: '2025-11-15',
      daysReturn: 14,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideLegalFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(TermsByCountryPage);
    return api;
  }
});
