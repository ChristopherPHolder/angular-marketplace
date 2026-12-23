import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { MyDelegationWidget } from '../my-delegation-widget/my-delegation-widget';

describe(MyDelegationWidget, () => {
  it('counts what somebody ticks off', async () => {
    mountMyDelegation();
    await screen.findByText('0 of 3');

    await userEvent.click(
      screen.getByRole('checkbox', { name: 'Name a cover' }),
    );

    expect(await screen.findByText('1 of 3')).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountMyDelegation();

    expect((await screen.findAllByText('Name a cover')).length).toBeGreaterThan(
      0,
    );
  });

  function mountMyDelegation(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(MyDelegationWidget);
  }
});
