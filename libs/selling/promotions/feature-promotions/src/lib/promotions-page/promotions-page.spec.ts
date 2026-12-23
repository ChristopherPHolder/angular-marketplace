import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  provideSignedInUser,
  userMother,
} from '@marketplace/core/session/testing';
import { Promotion } from '@marketplace/entities/promotion/model';
import {
  PromotionRepositoryFake,
  promotionMother,
} from '@marketplace/entities/promotion/testing';
import { providePromotionsFakes } from '@marketplace/selling/promotions/testing';
import { PromotionsPage } from './promotions-page';

const inDays = (days: number) =>
  new Date(Date.now() + days * 86_400_000).toISOString();
const promotion = (
  id: string,
  name: string,
  status: Promotion['status'],
  changes: Partial<Promotion> = {},
) =>
  promotionMother.build({
    id,
    name,
    status,
    startsAt: inDays(-5),
    endsAt: inDays(5),
    limit: undefined,
    ...changes,
  });

describe(PromotionsPage, () => {
  it('shows on a calendar what runs and what will', async () => {
    await openPage([
      promotion('demo:1', 'Clearance', 'active'),
      promotion('demo:2', 'Free week', 'planned', { startsAt: inDays(2) }),
      promotion('demo:3', 'Over', 'ended', { endsAt: inDays(-1) }),
    ]);

    const calendar = await screen.findByRole('region', {
      name: 'The next weeks',
    });
    expect(await within(calendar).findByText('Clearance')).toBeInstanceOf(
      HTMLElement,
    );
    expect(within(calendar).getByText('Free week')).toBeInstanceOf(HTMLElement);
    expect(within(calendar).queryByText('Over')).toBeNull();
  });

  it('pauses one and goes on', async () => {
    const fake = await openPage([promotion('demo:1', 'Clearance', 'active')]);

    await press('Pause');
    await press('Continue');

    await expect
      .poll(() => fake.getPromotions())
      .toMatchObject([{ status: 'active' }]);
  });

  it('asks before it ends one for good', async () => {
    const fake = await openPage([promotion('demo:1', 'Clearance', 'active')]);

    await press('End it');
    expect(fake.getPromotions()).toMatchObject([{ status: 'active' }]);
    await press('Yes, go on');

    await expect
      .poll(() => fake.getPromotions())
      .toMatchObject([{ status: 'ended' }]);
    expect(
      await screen.findByRole('link', { name: 'Do it again' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says when the limit is close', async () => {
    await openPage([
      promotion('demo:1', 'Clearance', 'active', { used: 90, limit: 100 }),
    ]);

    expect(
      (await screen.findByRole('meter', { name: 'Used' })).getAttribute(
        'aria-valuetext',
      ),
    ).toBe('90 of 100');
  });

  it('changes nothing for somebody who may only look', async () => {
    await openPage([promotion('demo:1', 'Clearance', 'active')], ['view']);

    await screen.findByText('All of them');
    await screen.findAllByText('Clearance');

    expect(screen.queryByRole('button', { name: 'Pause' })).toBeNull();
    expect(
      screen.queryByRole('link', { name: 'Create a promotion' }),
    ).toBeNull();
  });

  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));

  async function openPage(
    promotions: readonly Promotion[],
    may = ['view', 'manage'],
  ) {
    TestBed.configureTestingModule({
      providers: [
        providePromotionsFakes({ promotions }),
        provideSignedInUser(
          userMother.seller({
            permissions: may.map((what) => `selling.promotions.${what}`),
          }),
        ),
        provideRouter([{ path: '**', component: PromotionsPage }]),
      ],
    });
    await RouterTestingHarness.create('/');
    return TestBed.inject(PromotionRepositoryFake);
  }
});
