import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SellingRules } from '@marketplace/core/configuration/util';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { CheckoutStepsPage } from './checkout-steps-page';

describe(CheckoutStepsPage, () => {
  it('changes a step without losing what the others ask', async () => {
    openPage();

    const name = await screen.findByLabelText('Step 3');
    await userEvent.clear(name);
    await userEvent.type(name, 'How it comes{Tab}');

    const { checkout } = (await saved()) ?? {};
    expect(checkout?.steps?.map((step) => step.name)).toEqual([
      'You',
      'Address',
      'How it comes',
      'Payment',
    ]);
  });

  it('takes a question to another step with the keyboard', async () => {
    openPage({
      checkout: {
        steps: [
          { name: 'You', asks: [{ name: 'fullName' }, { name: 'phone' }] },
          { name: 'Pay', asks: [{ name: 'wantPay' }] },
        ],
      },
    });

    const phone = await screen.findByRole('button', { name: 'Move Phone' });
    phone.focus();
    await userEvent.keyboard(' {ArrowDown} ');

    const { checkout } = (await saved()) ?? {};
    expect(checkout?.steps).toEqual([
      { name: 'You', asks: [{ name: 'fullName' }] },
      { name: 'Pay', asks: [{ name: 'phone' }, { name: 'wantPay' }] },
    ]);
  });

  it('warns when nobody is asked for an address', async () => {
    openPage({
      checkout: { steps: [{ name: 'All', asks: [{ name: 'city' }] }] },
    });

    await screen.findByText(/Nobody is asked for an address/);
  });

  it('closes the shop for guests and takes fewer payments', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('switch', {
        name: 'People can buy without an account',
      }),
    );
    await userEvent.click(screen.getByRole('checkbox', { name: 'Card' }));

    expect((await saved())?.checkout).toEqual({
      guests: false,
      payments: ['Bank transfer', 'Wallet', 'Installments'],
    });
  });

  const saved = async () => {
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the draft' }),
    );
    const backend = TestBed.inject(StudioBackendFake);
    await expect.poll(() => backend.saved.selling).toBeTruthy();
    return backend.saved.selling;
  };

  function openPage(selling?: SellingRules) {
    TestBed.configureTestingModule({
      providers: [
        provideMarketsFakes({ configuration: { selling } }),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(CheckoutStepsPage);
  }
});
