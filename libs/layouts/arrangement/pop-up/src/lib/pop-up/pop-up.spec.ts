import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { mountArrangement } from '@marketplace/core/layout/testing';
import { PopUp } from './pop-up';

describe(PopUp, () => {
  it('opens with its widgets, and closes on Escape or with its button', async () => {
    mountArrangement(PopUp, ['newsletter'], {
      options: { label: 'Stay in touch' },
    });
    const trigger = await screen.findByRole('button', {
      name: 'Stay in touch',
    });
    expect(screen.queryByRole('dialog')).toBeNull();

    await userEvent.click(trigger);
    const dialog = await screen.findByRole('dialog', { name: 'Stay in touch' });
    expect(dialog.contains(screen.getByText('the newsletter'))).toBe(true);
    await userEvent.keyboard('{Escape}');
    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('opens by itself after a while, and only once', async () => {
    const { wait } = setUpClock();
    mountArrangement(PopUp, ['newsletter'], {
      options: { opens: 'by-itself', delay: 5 },
    });
    await wait(4900);
    expect(screen.queryByRole('dialog')).toBeNull();

    await wait(200);
    screen.getByRole<HTMLButtonElement>('button', { name: 'Close' }).click();
    await wait(60_000);

    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('never opens by itself over another dialog', async () => {
    const { wait } = setUpClock();
    const other = document.createElement('dialog');
    other.setAttribute('open', '');
    document.body.append(other);
    onTestFinished(() => other.remove());
    mountArrangement(PopUp, ['newsletter'], {
      options: { opens: 'by-itself', delay: 1 },
    });

    await wait(3000);

    expect(screen.getAllByRole('dialog')).toEqual([other]);
    expect(screen.getByRole('button', { name: 'newsletter' })).toBeTruthy();
  });

  function setUpClock() {
    vi.useFakeTimers();
    onTestFinished(() => void vi.useRealTimers());
    return {
      wait: (milliseconds: number) => vi.advanceTimersByTimeAsync(milliseconds),
    };
  }
});
