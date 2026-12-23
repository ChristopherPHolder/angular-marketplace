import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ExpiringConsentWidget } from '../expiring-consent-widget/expiring-consent-widget';

describe(ExpiringConsentWidget, () => {
  it('opens what somebody wants to read', async () => {
    mountExpiringConsent();
    const heading = await screen.findByText('No answer');
    expect(heading.closest('details')?.open).toBe(false);

    await userEvent.click(heading);

    await expect.poll(() => heading.closest('details')?.open).toBe(true);
  });

  it('says what matters', async () => {
    mountExpiringConsent();

    expect((await screen.findAllByText('After a year')).length).toBeGreaterThan(
      0,
    );
  });

  function mountExpiringConsent(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ExpiringConsentWidget);
  }
});
