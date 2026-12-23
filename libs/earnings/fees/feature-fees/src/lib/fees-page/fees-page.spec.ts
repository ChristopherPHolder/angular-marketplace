import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideFeesFakes } from '@marketplace/earnings/fees/testing';
import { FeesPage } from '../fees-page/fees-page';
import { FeesRow } from '../read-fees';

describe(FeesPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Selling fee' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Payment fee' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Selling fee' });

    await userEvent.type(screen.getByRole('searchbox'), 'Payment fee');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Selling fee' }))
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'Payment fee' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'At least' }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['Payment fee', 'Selling fee', 'Boost']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Selling fee' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Selling fee' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Selling fee' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'Selling fee' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH = 'markets/wheels/settings/earnings/fees/fees';
  const ROWS: readonly FeesRow[] = [
    {
      id: 'row-1',
      what: 'Selling fee',
      when: 'When something is sold',
      share: '7%',
      least: 0.5,
    },
    {
      id: 'row-2',
      what: 'Payment fee',
      when: 'For each payment',
      share: '1.4%',
      least: 0.25,
    },
    {
      id: 'row-3',
      what: 'Boost',
      when: 'While it runs',
      share: '–',
      least: 1,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideFeesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(FeesPage);
    return api;
  }
});
