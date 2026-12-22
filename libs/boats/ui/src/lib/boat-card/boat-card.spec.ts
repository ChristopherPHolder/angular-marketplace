import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { BoatCard } from './boat-card';

describe(BoatCard, () => {
  it('shows the size and price', async () => {
    mountBoatCard();

    expect(await screen.findByText('22 ft · €18,000')).toBeTruthy();
  });

  it('asks to buy the boat', async () => {
    const { buy } = mountBoatCard();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add to bag' }),
    );

    expect(buy).toHaveBeenCalledOnce();
  });

  function mountBoatCard() {
    const buy = vi.fn();
    TestBed.createComponent(BoatCard, {
      bindings: [
        inputBinding('name', () => 'Blue Heron'),
        inputBinding('lengthFt', () => 22),
        inputBinding('price', () => 18000),
        outputBinding('buy', buy),
      ],
    });
    return { buy };
  }
});
