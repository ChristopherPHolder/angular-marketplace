import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ShopPoliciesWidget } from '../shop-policies-widget/shop-policies-widget';

describe(ShopPoliciesWidget, () => {
  it('opens what somebody wants to read', async () => {
    mountShopPolicies();
    const heading = await screen.findByText('Delivery');
    expect(heading.closest('details')?.open).toBe(false);

    await userEvent.click(heading);

    await expect.poll(() => heading.closest('details')?.open).toBe(true);
  });

  it('says what matters', async () => {
    mountShopPolicies();

    expect((await screen.findAllByText('Returns')).length).toBeGreaterThan(0);
  });

  function mountShopPolicies(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ShopPoliciesWidget);
  }
});
