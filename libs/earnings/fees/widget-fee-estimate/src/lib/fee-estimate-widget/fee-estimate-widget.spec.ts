import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { FeeEstimateWidget } from '../fee-estimate-widget/fee-estimate-widget';

describe(FeeEstimateWidget, () => {
  it('answers what somebody typed in', async () => {
    mountFeeEstimate();

    await userEvent.type(await screen.findByRole('textbox'), '250{Enter}');

    expect((await screen.findByRole('status')).textContent).toContain(
      'We keep 8 percent of 250',
    );
  });

  it('answers an example somebody picks', async () => {
    mountFeeEstimate();

    await userEvent.click(await screen.findByRole('button', { name: '250' }));

    expect(
      ((await screen.findByRole('textbox')) as HTMLInputElement).value,
    ).toBe('250');
    expect((await screen.findByRole('status')).textContent).toContain(
      'We keep 8 percent of 250',
    );
  });

  it('also says when it knows nothing like it', async () => {
    mountFeeEstimate();

    await userEvent.type(await screen.findByRole('textbox'), 'zzz{Enter}');

    expect((await screen.findByRole('status')).textContent).toContain(
      'Type a price as a number, not zzz',
    );
  });

  function mountFeeEstimate(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(FeeEstimateWidget);
  }
});
