import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { MyAcknowledgementsWidget } from '../my-acknowledgements-widget/my-acknowledgements-widget';

describe(MyAcknowledgementsWidget, () => {
  it('counts what somebody ticks off', async () => {
    mountMyAcknowledgements();
    await screen.findByText('0 of 3');

    await userEvent.click(
      screen.getByRole('checkbox', { name: 'Terms of selling' }),
    );

    expect(await screen.findByText('1 of 3')).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountMyAcknowledgements();

    expect(
      (await screen.findAllByText('Terms of selling')).length,
    ).toBeGreaterThan(0);
  });

  function mountMyAcknowledgements(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(MyAcknowledgementsWidget);
  }
});
