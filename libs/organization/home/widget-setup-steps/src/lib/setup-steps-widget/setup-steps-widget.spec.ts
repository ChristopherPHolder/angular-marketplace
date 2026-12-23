import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { SetupStepsWidget } from '../setup-steps-widget/setup-steps-widget';

describe(SetupStepsWidget, () => {
  it('counts what somebody ticks off', async () => {
    mountSetupSteps();
    await screen.findByText('0 of 4');

    await userEvent.click(
      screen.getByRole('checkbox', { name: 'Add your units' }),
    );

    expect(await screen.findByText('1 of 4')).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountSetupSteps();

    expect(
      (await screen.findAllByText('Add your units')).length,
    ).toBeGreaterThan(0);
  });

  function mountSetupSteps(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(SetupStepsWidget);
  }
});
