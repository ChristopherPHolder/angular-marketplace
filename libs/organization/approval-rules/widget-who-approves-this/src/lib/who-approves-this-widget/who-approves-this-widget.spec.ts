import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { WhoApprovesThisWidget } from '../who-approves-this-widget/who-approves-this-widget';

describe(WhoApprovesThisWidget, () => {
  it('numbers the steps in their order', async () => {
    mountWhoApprovesThis();

    const steps = await screen.findAllByRole('listitem');
    expect(steps).toHaveLength(3);
    expect(steps[1].textContent).toMatch(/^\s*2\s*Above the limit/);
  });

  it('says what matters', async () => {
    mountWhoApprovesThis();

    expect(
      (await screen.findAllByText('Below the limit')).length,
    ).toBeGreaterThan(0);
  });

  function mountWhoApprovesThis(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(WhoApprovesThisWidget);
  }
});
