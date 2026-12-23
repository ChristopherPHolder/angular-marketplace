import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideOutletsFakes } from '@marketplace/product-data/outlets/testing';
import { WhereItemsAppearRow } from '../read-where-items-appear';
import { WhereItemsAppearPage } from '../where-items-appear-page/where-items-appear-page';

describe(WhereItemsAppearPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Our shop' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Price portal' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Our shop' });

    await userEvent.type(screen.getByRole('searchbox'), 'Price portal');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Our shop' }))
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'Price portal' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(await screen.findByRole('button', { name: 'Items' }));

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['Printed catalogue', 'Price portal', 'Our shop']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Our shop' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Our shop' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Our shop' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('rowheader', { name: 'Our shop' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('switches one on or off', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Our shop: On' }),
    );

    await expect
      .poll(() => api.writes)
      .toMatchObject([
        { body: { rows: [{ id: 'row-1', on: false }, {}, {}] } },
      ]);
  });

  const PATH =
    'markets/wheels/settings/product-data/outlets/where-items-appear';
  const ROWS: readonly WhereItemsAppearRow[] = [
    {
      id: 'row-1',
      place: 'Our shop',
      items: 4180,
      errors: 0,
      lastSent: '2026-12-23',
      on: true,
    },
    {
      id: 'row-2',
      place: 'Price portal',
      items: 2950,
      errors: 14,
      lastSent: '2026-12-22',
      on: true,
    },
    {
      id: 'row-3',
      place: 'Printed catalogue',
      items: 610,
      errors: 2,
      lastSent: '2026-11-30',
      on: false,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideOutletsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(WhereItemsAppearPage);
    return api;
  }
});
