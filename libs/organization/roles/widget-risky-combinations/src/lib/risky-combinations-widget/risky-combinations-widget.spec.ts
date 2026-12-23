import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { RiskyCombinationsWidget } from '../risky-combinations-widget/risky-combinations-widget';

describe(RiskyCombinationsWidget, () => {
  it('opens what somebody wants to read', async () => {
    mountRiskyCombinations();
    const heading = await screen.findByText('Add suppliers and pay them');
    expect(heading.closest('details')?.open).toBe(false);

    await userEvent.click(heading);

    await expect.poll(() => heading.closest('details')?.open).toBe(true);
  });

  it('says what matters', async () => {
    mountRiskyCombinations();

    expect(
      (await screen.findAllByText('Order and approve')).length,
    ).toBeGreaterThan(0);
  });

  function mountRiskyCombinations(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(RiskyCombinationsWidget);
  }
});
