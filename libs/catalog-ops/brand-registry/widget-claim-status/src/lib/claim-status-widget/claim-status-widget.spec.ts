import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { Answer } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ClaimStatusWidget } from '../claim-status-widget/claim-status-widget';

describe(ClaimStatusWidget, () => {
  it('numbers the steps in their order', async () => {
    mountClaimStatus();

    const steps = await screen.findAllByRole('listitem');
    expect(steps).toHaveLength(3);
    expect(steps[1].textContent).toMatch(/^\s*2\s*Answer/);
  });

  it('says what matters', async () => {
    mountClaimStatus();

    expect((await screen.findAllByText('Claim')).length).toBeGreaterThan(0);
  });

  function mountClaimStatus(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ClaimStatusWidget);
  }
});
