import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { PayoutExample } from './payout-example';

describe(PayoutExample, () => {
  it('starts with half of what it is worth', async () => {
    mountExample();

    expect((await valueOf('The insurance pays'))?.textContent).toBe('€350');
    expect((await valueOf('You pay'))?.textContent).toBe('€150');
  });

  it('says when a cover doesn’t pay for something', async () => {
    mountExample();

    await userEvent.selectOptions(
      screen.getByRole('combobox'),
      await screen.findByRole('option', {
        name: 'A replacement while it is repaired',
      }),
    );

    await screen.findByText('This cover doesn’t pay for that.');
    expect((await valueOf('You pay'))?.textContent).toBe('€500');
  });

  const valueOf = async (label: string) =>
    (await screen.findByText(label)).nextElementSibling;

  function mountExample() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels', language: 'en', currency: 'EUR' }),
      ],
    });
    TestBed.createComponent(PayoutExample, {
      bindings: [
        inputBinding('choice', () => ({
          cover: 'Comfort',
          kind: 'device',
          worth: 1000,
          claims: 0,
          excess: 150,
        })),
      ],
    });
  }
});
