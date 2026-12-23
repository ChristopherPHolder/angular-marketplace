import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ContractSignature } from './contract-signature';

describe(ContractSignature, () => {
  it('counts a name and a place as a signature', async () => {
    const { signed } = mountSignature();

    await userEvent.type(await screen.findByLabelText('Place'), 'Eastmere');
    await sign();

    expect(signed).toHaveBeenCalledExactlyOnceWith({
      name: 'Ada Buyer',
      place: 'Eastmere',
    });
  });

  it('takes a picture of the hand along', async () => {
    const { signed } = mountSignature();

    await userEvent.type(await screen.findByLabelText('Place'), 'Eastmere');
    await userEvent.type(
      screen.getByLabelText('Or let us write a name for you'),
      'Ada',
    );
    await sign();

    expect(signed).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        picture: expect.stringMatching(/^data:image\/svg\+xml,/),
      }),
    );
  });

  it('says what is missing', async () => {
    const { signed } = mountSignature();

    await userEvent.clear(await screen.findByLabelText('Your full name'));
    await sign();

    expect(await screen.findByText('Say who signs')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.getByText('Say where you are')).toBeInstanceOf(HTMLElement);
    expect(signed).not.toHaveBeenCalled();
  });
});

const sign = async () =>
  userEvent.click(
    await screen.findByRole('button', { name: 'Sign the contract' }),
  );

function mountSignature() {
  const signed = vi.fn();
  TestBed.configureTestingModule({
    providers: [provideMarket({ market: 'wheels' })],
  });
  TestBed.createComponent(ContractSignature, {
    bindings: [
      inputBinding('suggested', () => 'Ada Buyer'),
      outputBinding('signed', signed),
    ],
  });
  return { signed };
}
