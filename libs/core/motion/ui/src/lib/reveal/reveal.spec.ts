import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Reveal } from './reveal';

describe(Reveal, () => {
  afterEach(() => vi.unstubAllGlobals());

  it('moves something in when it is scrolled to', async () => {
    const { scroll, played } = await mountStory();

    scroll({ isVisible: false });
    scroll({ isVisible: true });

    expect(played).toHaveBeenCalledTimes(1);
  });

  it('leaves alone what was visible from the start', async () => {
    const { scroll, played, isWatched } = await mountStory();

    scroll({ isVisible: true });

    expect(isWatched()).toBe(false);
    expect(played).not.toHaveBeenCalled();
  });

  it('works without the browser API behind it', async () => {
    TestBed.createComponent(Story);

    expect(await screen.findByText('Once upon a time')).toBeTruthy();
  });

  async function mountStory() {
    let tell: IntersectionObserverCallback | undefined;
    /** jsdom has no layout, so the test says what is visible. */
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: IntersectionObserverCallback) {
          tell = callback;
        }
        observe = () => undefined;
        disconnect = () => (tell = undefined);
      },
    );
    TestBed.createComponent(Story);
    const played = vi.fn<HTMLElement['animate']>();
    (await screen.findByText('Once upon a time')).animate = played;
    await expect.poll(() => tell).toBeDefined();
    return {
      played,
      isWatched: () => tell !== undefined,
      scroll: ({ isVisible }: { isVisible: boolean }) =>
        tell?.(
          [{ isIntersecting: isVisible } as IntersectionObserverEntry],
          {} as IntersectionObserver,
        ),
    };
  }
});

@Component({
  selector: 'core-story',
  imports: [Reveal],
  template: `<p coreReveal="slide">Once upon a time</p>`,
})
class Story {}
