import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { GateInstructionsWidget } from '../gate-instructions-widget/gate-instructions-widget';

describe(GateInstructionsWidget, () => {
  it('opens what somebody wants to read', async () => {
    mountGateInstructions();
    const heading = await screen.findByText('Where to report');
    expect(heading.closest('details')?.open).toBe(false);

    await userEvent.click(heading);

    await expect.poll(() => heading.closest('details')?.open).toBe(true);
  });

  it('says what matters', async () => {
    mountGateInstructions();

    expect(
      (await screen.findAllByText('Opening hours')).length,
    ).toBeGreaterThan(0);
  });

  function mountGateInstructions(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(GateInstructionsWidget);
  }
});
