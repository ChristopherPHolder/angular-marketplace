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
import { promotionTitle } from '@marketplace/entities/promotion/model';
import {
  PromotionRepositoryFake,
  promotionMother,
} from '@marketplace/entities/promotion/testing';
import {
  VouchersSeed,
  provideVouchersFakes,
} from '@marketplace/purchase/vouchers/testing';
import { VouchersPage } from '../vouchers-page/vouchers-page';

describe(VouchersPage, () => {
  it('shows what there is', async () => {
    const promotions = promotionMother.list(3, { status: 'active' });
    await openPage({ promotions });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Vouchers' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(promotionTitle(promotions[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      promotions: [
        promotionMother.build({
          id: 'demo:1',
          name: 'Lantern',
          status: 'active',
        }),
        promotionMother.build({
          id: 'demo:2',
          name: 'Compass',
          status: 'active',
        }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { promotions: promotionMother.list(2, { status: 'active' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const promotions = promotionMother.list(1, { status: 'active' });
    await openPage({ promotions }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(PromotionRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(promotionTitle(promotions[0]))).length,
    ).toBeGreaterThan(0);
  });

  async function openPage(seed: VouchersSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideVouchersFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: VouchersPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(PromotionRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
