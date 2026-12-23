import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { rentalTitle } from '@marketplace/entities/rental/model';
import {
  RentalRepositoryFake,
  rentalMother,
} from '@marketplace/entities/rental/testing';
import {
  AssetReturnsSeed,
  provideAssetReturnsFakes,
} from '@marketplace/rentals/asset-returns/testing';
import { AssetsToCheckInPage } from '../assets-to-check-in-page/assets-to-check-in-page';

describe(AssetsToCheckInPage, () => {
  it('shows what there is', async () => {
    const rentals = rentalMother.list(3, {});
    await openPage({ rentals });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Assets to check in',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(rentalTitle(rentals[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ rentals: rentalMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const rentals = rentalMother.list(1, {});
    await openPage({ rentals }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(RentalRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(rentalTitle(rentals[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ rentals: rentalMother.list(2, { status: 'out' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send it back (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(RentalRepositoryFake)
          .getRentals()
          .map(({ status }) => status),
      )
      .toEqual(['returned', 'returned']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = rentalMother.list(2);
    await openPage(
      {
        rentals: [
          { ...first, status: 'reserved' },
          { ...second, status: 'out' },
        ],
      },
      '?status=out',
    );

    expect(
      (await screen.findAllByText(rentalTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(rentalTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: AssetReturnsSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideAssetReturnsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: AssetsToCheckInPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(RentalRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
