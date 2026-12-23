import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ContractAddition } from './contract-addition';

describe(ContractAddition, () => {
  it('sends what somebody wrote', async () => {
    const { added } = await openAddition();

    await userEvent.type(
      await screen.findByLabelText('What should be in it as well?'),
      ' With both keys ',
    );
    await send();

    expect(added).toHaveBeenCalledExactlyOnceWith('With both keys');
  });

  it('asks for words instead of sending none', async () => {
    const { added } = await openAddition();

    await send();

    expect(await screen.findByText('Write what you agreed on')).toBeInstanceOf(
      HTMLElement,
    );
    expect(added).not.toHaveBeenCalled();
  });
});

const send = async () =>
  userEvent.click(
    await screen.findByRole('button', { name: 'Put it in the contract' }),
  );

async function openAddition() {
  const added = vi.fn();
  TestBed.configureTestingModule({
    providers: [provideMarket({ market: 'wheels' })],
  });
  TestBed.createComponent(ContractAddition, {
    bindings: [outputBinding('added', added)],
  });
  await userEvent.click(
    await screen.findByRole('button', { name: 'Something is missing' }),
  );
  return { added };
}
