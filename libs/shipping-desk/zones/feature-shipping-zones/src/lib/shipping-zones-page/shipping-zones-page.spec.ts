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
import { rateCardTitle } from '@marketplace/entities/rate-card/model';
import {
  RateCardRepositoryFake,
  rateCardMother,
} from '@marketplace/entities/rate-card/testing';
import {
  ZonesSeed,
  provideZonesFakes,
} from '@marketplace/shipping-desk/zones/testing';
import { ShippingZonesPage } from '../shipping-zones-page/shipping-zones-page';

describe(ShippingZonesPage, () => {
  it('shows what there is', async () => {
    const rateCards = rateCardMother.list(3, {});
    await openPage({ rateCards });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Shipping zones' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(rateCardTitle(rateCards[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      rateCards: [
        rateCardMother.build({ id: 'demo:1', name: 'Lantern' }),
        rateCardMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ rateCards: rateCardMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const rateCards = rateCardMother.list(1, {});
    await openPage({ rateCards }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(RateCardRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(rateCardTitle(rateCards[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = rateCardMother.list(2);
    await openPage(
      {
        rateCards: [
          { ...first, status: 'draft' },
          { ...second, status: 'active' },
        ],
      },
      '?status=active',
    );

    expect(
      (await screen.findAllByText(rateCardTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(rateCardTitle(first))).toEqual([]);
  });

  async function openPage(seed: ZonesSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideZonesFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: ShippingZonesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(RateCardRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
