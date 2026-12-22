import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { HorseCard } from './horse-card';

describe(HorseCard, () => {
  it('shows the size and price', async () => {
    mountHorseCard();

    expect(await screen.findByText('168 cm · €18,000')).toBeTruthy();
  });

  it('asks to buy the horse', async () => {
    const { buy } = mountHorseCard();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add to bag' }),
    );

    expect(buy).toHaveBeenCalledOnce();
  });

  function mountHorseCard() {
    const buy = vi.fn();
    TestBed.createComponent(HorseCard, {
      bindings: [
        inputBinding('name', () => 'Comet'),
        inputBinding('heightCm', () => 168),
        inputBinding('price', () => 18000),
        outputBinding('buy', buy),
      ],
    });
    return { buy };
  }
});
