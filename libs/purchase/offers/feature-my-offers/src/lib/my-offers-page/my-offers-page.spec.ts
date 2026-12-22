import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { offerTitle } from '@marketplace/entities/offer/model';
import {
  OfferRepositoryFake,
  offerMother,
} from '@marketplace/entities/offer/testing';
import {
  OffersSeed,
  provideOffersFakes,
} from '@marketplace/purchase/offers/testing';
import { MyOffersPage } from '../my-offers-page/my-offers-page';

describe(MyOffersPage, () => {
  it('shows what there is', async () => {
    const offers = offerMother.list(3, {});
    await openPage({ offers });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'My offers' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(offerTitle(offers[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ offers: offerMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const offers = offerMother.list(1, {});
    await openPage({ offers }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(OfferRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(offerTitle(offers[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ offers: offerMother.list(2, { status: 'open' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask for more (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(OfferRepositoryFake)
          .getOffers()
          .map(({ status }) => status),
      )
      .toEqual(['countered', 'countered']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = offerMother.list(2);
    await openPage(
      {
        offers: [
          { ...first, status: 'open' },
          { ...second, status: 'countered' },
        ],
      },
      '?status=countered',
    );

    expect(
      (await screen.findAllByText(offerTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(offerTitle(first))).toEqual([]);
  });

  async function openPage(seed: OffersSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideOffersFakes(seed),
        provideRouter(
          [{ path: 'page', component: MyOffersPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(OfferRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
