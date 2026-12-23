import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { providePlansFakes } from '@marketplace/selling/plans/testing';
import { SellerPlansRow } from '../read-seller-plans';
import { SellerPlansPage } from '../seller-plans-page/seller-plans-page';

describe(SellerPlansPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Starter' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Regular' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Starter' });

    await userEvent.type(screen.getByRole('searchbox'), 'Regular');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Starter' }))
      .toBeNull();
    expect(screen.getByRole('rowheader', { name: 'Regular' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Listings' }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['Starter', 'Regular', 'Large']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Starter' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Starter' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Starter' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('rowheader', { name: 'Starter' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  const PATH = 'markets/wheels/settings/selling/plans/seller-plans';
  const ROWS: readonly SellerPlansRow[] = [
    {
      id: 'row-1',
      plan: 'Starter',
      listings: 20,
      feePerSale: '9%',
      perMonth: 0,
    },
    {
      id: 'row-2',
      plan: 'Regular',
      listings: 200,
      feePerSale: '7%',
      perMonth: 29,
    },
    {
      id: 'row-3',
      plan: 'Large',
      listings: 5000,
      feePerSale: '5%',
      perMonth: 149,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        providePlansFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(SellerPlansPage);
    return api;
  }
});
