import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { mountArrangement } from '@marketplace/core/layout/testing';
import { ScrollScenes } from './scroll-scenes';

describe(ScrollScenes, () => {
  it('takes people to any chapter', async () => {
    mountArrangement(ScrollScenes, ['origin', 'craft', 'owners']);

    await userEvent.click(
      await screen.findByRole('button', { name: 'owners' }),
    );

    await expect.poll(getCurrentChapter).toBe('owners');
    expect(document.activeElement).toBe(
      screen.getByRole('region', { name: 'owners' }),
    );
  });

  it('follows the scene that scrolls into view', async () => {
    const { scrollTo } = setUpIntersections();
    mountArrangement(ScrollScenes, ['origin', 'craft', 'owners']);
    await expect.poll(getCurrentChapter).toBe('origin');

    scrollTo(screen.getByRole('region', { name: 'craft' }));

    await expect.poll(getCurrentChapter).toBe('craft');
  });

  it('leads from one scene to the next', async () => {
    mountArrangement(ScrollScenes, ['origin', 'craft']);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Next: craft' }),
    );

    expect(document.activeElement).toBe(
      screen.getByRole('region', { name: 'craft' }),
    );
    expect(screen.queryByRole('button', { name: /^Next: origin/ })).toBeNull();
  });

  it('shows only the scenes when the market wants no guide', async () => {
    mountArrangement(ScrollScenes, ['origin', 'craft'], {
      options: { guide: false },
    });

    expect(await screen.findAllByText(/^the /)).toHaveLength(2);
    expect(screen.queryByRole('button')).toBeNull();
  });

  function getCurrentChapter() {
    return screen.queryByRole('button', { current: true })?.textContent.trim();
  }

  /** jsdom has no layout, so the test says what is in view. */
  function setUpIntersections() {
    const observers = new Map<Element, IntersectionObserverCallback>();
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(private readonly callback: IntersectionObserverCallback) {}
        observe(element: Element) {
          observers.set(element, this.callback);
        }
        disconnect() {
          observers.clear();
        }
      },
    );
    onTestFinished(() => void vi.unstubAllGlobals());
    return {
      scrollTo: (element: Element) =>
        observers.get(element)?.(
          [{ isIntersecting: true } as IntersectionObserverEntry],
          {} as IntersectionObserver,
        ),
    };
  }
});
