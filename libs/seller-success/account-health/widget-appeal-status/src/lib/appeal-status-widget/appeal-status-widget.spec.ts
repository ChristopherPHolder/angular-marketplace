import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { AppealStatusWidget } from '../appeal-status-widget/appeal-status-widget';

describe(AppealStatusWidget, () => {
  it('numbers the steps in their order', async () => {
    mountAppealStatus();

    const steps = await screen.findAllByRole('listitem');
    expect(steps).toHaveLength(3);
    expect(steps[1].textContent).toMatch(/^\s*2\s*We look/);
  });

  it('says what matters', async () => {
    mountAppealStatus();

    expect((await screen.findAllByText('You appeal')).length).toBeGreaterThan(
      0,
    );
  });

  function mountAppealStatus(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(AppealStatusWidget);
  }
});
