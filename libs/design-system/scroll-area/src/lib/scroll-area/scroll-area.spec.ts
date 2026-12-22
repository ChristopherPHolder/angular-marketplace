import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { ScrollArea } from './scroll-area';

describe(ScrollArea, () => {
  it('asks for more once the end is close', async () => {
    const { reachedEndSpy, scrollTo } = await mountMessages(1000);
    reachedEndSpy.mockClear();

    scrollTo(500);
    expect(reachedEndSpy).not.toHaveBeenCalled();
    scrollTo(650);
    scrollTo(700);

    expect(reachedEndSpy).toHaveBeenCalledOnce();
  });

  it('asks again after the content grew', async () => {
    const { grow, reachedEndSpy, scrollTo } = await mountMessages(1000);
    scrollTo(700);
    reachedEndSpy.mockClear();

    grow(2000);
    scrollTo(710);
    expect(reachedEndSpy).not.toHaveBeenCalled();
    scrollTo(1700);

    expect(reachedEndSpy).toHaveBeenCalledOnce();
  });

  it('is a stop for the keyboard only while there is something to scroll', async () => {
    const { grow, scrollTo, viewport } = await mountMessages(300);
    scrollTo(0);
    expect(viewport.tabIndex).toBe(-1);

    grow(1000);
    scrollTo(0);

    await expect.poll(() => viewport.tabIndex).toBe(0);
  });
});

/** jsdom has no layout, so the test says how long the content is. */
async function mountMessages(initialLength: number) {
  const reachedEndSpy = vi.fn<() => void>();
  let length = initialLength;

  TestBed.createComponent(ScrollArea, {
    bindings: [
      inputBinding('label', () => 'Messages'),
      inputBinding('endMargin', () => 50),
      outputBinding('reachedEnd', reachedEndSpy),
    ],
  });
  const viewport = await screen.findByRole('region', { name: 'Messages' });
  Object.defineProperties(viewport, {
    clientHeight: { get: () => 300 },
    scrollHeight: { get: () => length },
  });

  return {
    reachedEndSpy,
    viewport,
    grow: (newLength: number) => {
      length = newLength;
    },
    scrollTo: (position: number) => {
      viewport.scrollTop = position;
      fireEvent.scroll(viewport);
    },
  };
}
