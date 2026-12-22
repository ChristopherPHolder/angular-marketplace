import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountArrangement,
  readVisible,
} from '@marketplace/core/layout/testing';
import { StickyPair } from './sticky-pair';

describe(StickyPair, () => {
  it('lets people unpin what is in the way', async () => {
    mountArrangement(StickyPair, ['photo', 'story']);
    const pin = await screen.findByRole('button', {
      name: 'Keep photo in view',
    });
    expect(pin.getAttribute('aria-pressed')).toBe('true');

    await userEvent.click(pin);

    await expect.poll(() => pin.getAttribute('aria-pressed')).toBe('false');
  });

  it('keeps the last widget last, with its share of the width', async () => {
    mountArrangement(StickyPair, ['story', 'facts', 'photo'], {
      options: { sticky: 'last', share: 35 },
    });

    await expect.poll(readVisible).toEqual(['story', 'facts', 'photo']);
    expect(
      screen.getByRole('button', { name: 'Keep photo in view' }),
    ).toBeTruthy();
    const pair = screen.getByText('the photo').closest('.pair');
    expect((pair as HTMLElement).style.getPropertyValue('--tracks')).toBe(
      'minmax(0, 65fr) minmax(0, 35fr)',
    );
  });
});
