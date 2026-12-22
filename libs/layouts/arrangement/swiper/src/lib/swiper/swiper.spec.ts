import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountArrangement,
  readVisible,
} from '@marketplace/core/layout/testing';
import { Swiper } from './swiper';

describe(Swiper, () => {
  it('shows all widgets in order, each once', async () => {
    mountArrangement(Swiper, ['one', 'two', 'three']);

    await expect.poll(readVisible).toEqual(['one', 'two', 'three']);
    expect(screen.getByRole('region', { name: '3 items' })).toBeTruthy();
  });

  it('goes to the next widget and back with buttons', async () => {
    mountArrangement(Swiper, ['one', 'two']);

    await userEvent.click(await screen.findByRole('button', { name: 'Next' }));
    await expect.poll(getDisabledButtons).toEqual(['Next']);
    await userEvent.click(screen.getByRole('button', { name: 'Previous' }));

    await expect.poll(getDisabledButtons).toEqual(['Previous']);
  });

  it('can be paused when it moves by itself', async () => {
    mountArrangement(Swiper, ['one', 'two', 'three'], {
      options: { everySeconds: 5 },
    });

    await userEvent.click(await screen.findByRole('button', { name: 'Pause' }));

    expect(await screen.findByRole('button', { name: 'Play' })).toBeTruthy();
  });

  function getDisabledButtons() {
    return screen
      .getAllByRole('button', { name: /Next|Previous/ })
      .filter((button) => button.getAttribute('aria-disabled') === 'true')
      .map((button) => button.getAttribute('aria-label'));
  }
});
