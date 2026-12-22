import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { EscrowExplainerWidget } from '../escrow-explainer-widget/escrow-explainer-widget';

describe(EscrowExplainerWidget, () => {
  it('numbers the steps in their order', async () => {
    mountEscrowExplainer();

    const steps = await screen.findAllByRole('listitem');
    expect(steps).toHaveLength(3);
    expect(steps[1].textContent).toMatch(/^\s*2\s*You have a look/);
  });

  it('says what matters', async () => {
    mountEscrowExplainer();

    expect((await screen.findAllByText('You pay us')).length).toBeGreaterThan(
      0,
    );
  });

  function mountEscrowExplainer(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(EscrowExplainerWidget);
  }
});
