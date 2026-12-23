import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { AboutTheShopWidget } from '../about-the-shop-widget/about-the-shop-widget';

describe(AboutTheShopWidget, () => {
  it('opens what somebody wants to read', async () => {
    mountAboutTheShop();
    const heading = await screen.findByText('What we stand for');
    expect(heading.closest('details')?.open).toBe(false);

    await userEvent.click(heading);

    await expect.poll(() => heading.closest('details')?.open).toBe(true);
  });

  it('says what matters', async () => {
    mountAboutTheShop();

    expect((await screen.findAllByText('How it began')).length).toBeGreaterThan(
      0,
    );
  });

  function mountAboutTheShop(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(AboutTheShopWidget);
  }
});
