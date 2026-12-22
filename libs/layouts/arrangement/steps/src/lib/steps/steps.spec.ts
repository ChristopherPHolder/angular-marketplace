import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountArrangement,
  readVisible,
} from '@marketplace/core/layout/testing';
import { Steps } from './steps';

describe(Steps, () => {
  it('goes forward and back, and moves the focus to the step', async () => {
    mountArrangement(Steps, ['address', 'delivery', 'payment']);
    await expect.poll(readVisible).toEqual(['address']);
    expect(screen.queryByRole('button', { name: 'Back' })).toBeNull();

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));

    await expect.poll(readVisible).toEqual(['delivery']);
    await expect
      .poll(() => document.activeElement?.textContent.trim())
      .toBe('delivery');
    await userEvent.click(screen.getByRole('button', { name: 'Back' }));
    await expect.poll(readVisible).toEqual(['address']);
  });

  it('only lets people jump to steps they have seen', async () => {
    mountArrangement(Steps, ['address', 'delivery', 'payment']);
    await expect.poll(getOpenSteps).toEqual(['address']);

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));

    await expect.poll(getOpenSteps).toEqual(['address', 'delivery']);
    await userEvent.click(screen.getByRole('button', { name: 'address' }));
    await expect.poll(readVisible).toEqual(['address']);
    expect(getOpenSteps()).toEqual(['address', 'delivery']);
  });

  it('lets people start anywhere when the market allows it', async () => {
    mountArrangement(Steps, ['address', 'delivery', 'payment'], {
      options: { order: 'free' },
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'payment' }),
    );

    await screen.findByRole('button', { name: 'payment', current: 'step' });
    expect(readVisible()).toEqual(['payment']);
    expect(screen.queryByRole('button', { name: 'Next' })).toBeNull();
  });

  it('leaves out the steps a phone does not have', async () => {
    mountArrangement(Steps, ['map', 'address', 'floor plan', 'payment'], {
      only: {
        map: 'desktop',
        'floor plan': 'desktop',
      },
      screen: 'phone',
    });
    await screen.findByRole('heading', { name: 'address' });
    expect(screen.queryByRole('button', { name: 'Back' })).toBeNull();

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));

    await screen.findByRole('heading', { name: 'payment' });
    expect(screen.queryByRole('button', { name: 'Next' })).toBeNull();
    expect(getOpenSteps()).toEqual(['address', 'payment']);
  });

  function getOpenSteps() {
    return within(screen.getByRole('navigation', { name: 'Steps' }))
      .getAllByRole<HTMLButtonElement>('button')
      .filter((button) => !button.disabled)
      .map((button) => button.textContent.replace(/\s+/g, ' ').trim());
  }
});
