import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ConfigurationCheckWidget } from '../configuration-check-widget/configuration-check-widget';

describe(ConfigurationCheckWidget, () => {
  it('counts what somebody ticks off', async () => {
    mountConfigurationCheck();
    await screen.findByText('0 of 3');

    await userEvent.click(
      screen.getByRole('checkbox', { name: 'Parts fit together' }),
    );

    expect(await screen.findByText('1 of 3')).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountConfigurationCheck();

    expect(
      (await screen.findAllByText('Parts fit together')).length,
    ).toBeGreaterThan(0);
  });

  function mountConfigurationCheck(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ConfigurationCheckWidget);
  }
});
