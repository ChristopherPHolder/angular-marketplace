import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountArrangement,
  readVisible,
} from '@marketplace/core/layout/testing';
import { StickyBar } from './sticky-bar';

describe(StickyBar, () => {
  it('keeps what a phone has no room for behind a button', async () => {
    mountArrangement(StickyBar, ['price', 'buy', 'seller'], {
      options: { shownOnPhone: 2 },
      screen: 'phone',
    });
    const more = await screen.findByRole('button', { name: 'More' });
    expect(readVisible()).toEqual(['price', 'buy', 'seller']);
    expect(isExtra('buy')).toBe(false);
    expect(isExtra('seller')).toBe(true);

    await userEvent.click(more);

    expect(
      await screen.findByRole('button', { name: 'Less', expanded: true }),
    ).toBeTruthy();
  });

  it('goes away when someone closes it', async () => {
    mountArrangement(StickyBar, ['price'], { options: { closable: true } });

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect.poll(readVisible).toEqual([]);
  });

  it('sticks to the bottom until its own place is in view', async () => {
    const { scrollToPlace } = setUpIntersections();
    mountArrangement(StickyBar, ['price']);
    await expect.poll(isStuck).toBe(true);

    scrollToPlace({ intersectionRatio: 1, top: 500 });

    await expect.poll(isStuck).toBe(false);
  });

  it('sticks to the top only after its place has scrolled away', async () => {
    const { scrollToPlace } = setUpIntersections();
    mountArrangement(StickyBar, ['price'], { options: { edge: 'top' } });
    await expect.poll(isStuck).toBe(false);

    scrollToPlace({ intersectionRatio: 0, top: -300 });

    await expect.poll(isStuck).toBe(true);
  });

  function isStuck() {
    return screen.getByText('the price').closest('.stuck') !== null;
  }

  function isExtra(label: string) {
    return screen.getByText(`the ${label}`).closest('.extra') !== null;
  }

  /** jsdom has no layout, so the test says where the bar's place is. */
  function setUpIntersections() {
    let notify: IntersectionObserverCallback | undefined;
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe = vi.fn();
        disconnect = vi.fn();
        constructor(callback: IntersectionObserverCallback) {
          notify = callback;
        }
      },
    );
    onTestFinished(() => void vi.unstubAllGlobals());
    return {
      scrollToPlace: (at: { intersectionRatio: number; top: number }) =>
        notify?.(
          [
            {
              intersectionRatio: at.intersectionRatio,
              boundingClientRect: { top: at.top },
            } as IntersectionObserverEntry,
          ],
          {} as IntersectionObserver,
        ),
    };
  }
});
