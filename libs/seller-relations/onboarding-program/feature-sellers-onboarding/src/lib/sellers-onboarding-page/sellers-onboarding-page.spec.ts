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
import { sellerTitle } from '@marketplace/entities/seller/model';
import {
  SellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import {
  OnboardingProgramSeed,
  provideOnboardingProgramFakes,
} from '@marketplace/seller-relations/onboarding-program/testing';
import { SellersOnboardingPage } from '../sellers-onboarding-page/sellers-onboarding-page';

describe(SellersOnboardingPage, () => {
  it('shows what there is', async () => {
    const sellers = sellerMother.list(3, {});
    await openPage({ sellers });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Sellers onboarding',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(sellerTitle(sellers[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      sellers: [
        sellerMother.build({ id: 'demo:1', name: 'Lantern' }),
        sellerMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ sellers: sellerMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const sellers = sellerMother.list(1, {});
    await openPage({ sellers }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(SellerRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(sellerTitle(sellers[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ sellers: sellerMother.list(2, { status: 'pending' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Make active (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(SellerRepositoryFake)
          .getSellers()
          .map(({ status }) => status),
      )
      .toEqual(['active', 'active']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = sellerMother.list(2);
    await openPage(
      {
        sellers: [
          { ...first, status: 'pending' },
          { ...second, status: 'active' },
        ],
      },
      '?status=active',
    );

    expect(
      (await screen.findAllByText(sellerTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(sellerTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: OnboardingProgramSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideOnboardingProgramFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: SellersOnboardingPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(SellerRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
