import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideWidget } from '@marketplace/core/widgets/util';
import { Promotion } from '@marketplace/entities/promotion/model';
import {
  PromotionRepositoryFake,
  promotionMother,
} from '@marketplace/entities/promotion/testing';
import { providePromotionsFakes } from '@marketplace/selling/promotions/testing';
import { PromotionStatusOptions } from '../promotion-status-options';
import { PromotionStatusWidget } from './promotion-status-widget';

const inDays = (days: number) =>
  new Date(Date.now() + days * 86_400_000).toISOString();
const promotion = (
  id: string,
  name: string,
  status: Promotion['status'],
  from: number,
  to: number,
) =>
  promotionMother.build({
    id,
    name,
    status,
    startsAt: inDays(from),
    endsAt: inDays(to),
  });

describe(PromotionStatusWidget, () => {
  it('shows the one that ends first, and what comes after', async () => {
    mount([
      promotion('demo:1', 'Clearance', 'active', -9, 12),
      promotion('demo:2', 'Free week', 'active', -3, 4),
      promotion('demo:3', 'Summer', 'planned', 20, 30),
    ]);

    expect(
      await screen.findByRole('link', { name: 'Free week' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Running as well: 1')).toBeInstanceOf(HTMLElement);
    expect(screen.getByText(/^Next: Summer, from/)).toBeInstanceOf(HTMLElement);
  });

  it('pauses it', async () => {
    const fake = mount([promotion('demo:1', 'Clearance', 'active', -9, 12)]);

    await userEvent.click(await screen.findByRole('button', { name: 'Pause' }));

    expect(await screen.findByText('No promotion is running')).toBeInstanceOf(
      HTMLElement,
    );
    expect(fake.getPromotions()).toMatchObject([{ status: 'paused' }]);
  });

  it('hides when nothing runs, if the market wants that', async () => {
    mount([], { whenEmpty: 'hide' });

    await expect
      .poll(() =>
        document
          .querySelector<HTMLElement>('[id^=root]')
          ?.hasAttribute('hidden'),
      )
      .toBe(true);
  });

  function mount(
    promotions: readonly Promotion[],
    options: Partial<PromotionStatusOptions> = {},
  ) {
    TestBed.configureTestingModule({
      providers: [
        providePromotionsFakes({ promotions }),
        provideRouter([]),
        provideWidget({ options }),
      ],
    });
    TestBed.createComponent(PromotionStatusWidget);
    return TestBed.inject(PromotionRepositoryFake);
  }
});
