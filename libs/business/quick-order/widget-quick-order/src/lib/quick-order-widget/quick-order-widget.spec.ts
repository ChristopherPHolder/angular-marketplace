import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  QuickOrderSeed,
  provideQuickOrderFakes,
} from '@marketplace/business/quick-order/testing';
import {
  ActionsFake,
  provideActionsFake,
} from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { QuickOrderWidget } from '../quick-order-widget/quick-order-widget';

describe(QuickOrderWidget, () => {
  it('sends the answers, and thanks for them', async () => {
    mountQuickOrder();
    await screen.findByLabelText(/^Item number/);

    await fillInForm({ 'Item number': 'Something of our own', 'How many': 12 });
    await userEvent.click(
      screen.getByRole('button', { name: 'Add to the bag' }),
    );

    expect(await screen.findByText('It is in your bag')).toBeInstanceOf(
      HTMLElement,
    );
    expect(TestBed.inject(ActionsFake).ran()).toMatchObject([
      { name: 'bag.add' },
    ]);
  });

  it('sends nothing before it has what it needs', async () => {
    mountQuickOrder();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add to the bag' }),
    );

    expect(
      await screen.findByLabelText(/^Item number/, {
        selector: '[aria-invalid="true"]',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('It is in your bag')).toBeNull();
  });

  function mountQuickOrder({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: QuickOrderSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideQuickOrderFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
        provideActionsFake(),
      ],
    });
    TestBed.createComponent(QuickOrderWidget);
  }
});
