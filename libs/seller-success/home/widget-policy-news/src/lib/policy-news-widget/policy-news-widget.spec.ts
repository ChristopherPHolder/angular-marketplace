import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { PolicyNewsWidget } from '../policy-news-widget/policy-news-widget';

describe(PolicyNewsWidget, () => {
  it('opens what somebody wants to read', async () => {
    mountPolicyNews();
    const heading = await screen.findByText('Returns');
    expect(heading.closest('details')?.open).toBe(false);

    await userEvent.click(heading);

    await expect.poll(() => heading.closest('details')?.open).toBe(true);
  });

  it('says what matters', async () => {
    mountPolicyNews();

    expect(
      (await screen.findAllByText('Shipping times')).length,
    ).toBeGreaterThan(0);
  });

  function mountPolicyNews(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(PolicyNewsWidget);
  }
});
