import { inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { LivePreview } from './live-preview';

describe(LivePreview, () => {
  it('opens the real market, and says that it is a preview', () => {
    const { frame } = mountPreview();

    expect(frame.getAttribute('src')).toBe('/sneakers/search/results?preview');
  });

  it('can only lead to a page of ours', () => {
    const { frame } = mountPreview('../../\\evil.example/?x=//');

    const { origin, pathname } = new URL(frame.src);
    expect(origin).toBe(location.origin);
    expect(pathname).toMatch(/^\/sneakers\//);
  });

  it('tells the market about every change', async () => {
    const { changes, sent } = mountPreview();
    await expect.poll(() => sent()).toContainEqual({ name: 'Old' });

    changes.set({ name: 'New' });

    await expect.poll(() => sent().at(-1)).toEqual({ name: 'New' });
  });

  it('says which page somebody went to', async () => {
    const { frame, opened } = mountPreview();
    await TestBed.tick();

    say({ page: 'a/b/c' }, frame.contentWindow);
    say({ page: 'from/another/window' }, window);

    expect(opened.mock.calls).toEqual([['a/b/c']]);
  });

  function say(message: object, source: Window | null) {
    window.dispatchEvent(
      new MessageEvent('message', {
        data: { type: 'studio:opened', ...message },
        origin: location.origin,
        source,
      }),
    );
  }

  function mountPreview(path = 'search/results') {
    const changes = signal<object>({ name: 'Old' });
    const opened = vi.fn<(page: string) => void>();
    TestBed.createComponent(LivePreview, {
      bindings: [
        inputBinding('market', () => 'sneakers'),
        inputBinding('path', () => path),
        inputBinding('changes', changes),
        outputBinding('opened', opened),
      ],
    });
    TestBed.tick();
    const frame = screen.getByTitle<HTMLIFrameElement>('Preview of the market');
    const target = frame.contentWindow as Window;
    const post = vi.spyOn(target, 'postMessage').mockReturnValue();
    const sent = () =>
      post.mock.calls.map(
        ([message]) => (message as { changes: object }).changes,
      );
    changes.set({ name: 'Old' });
    return { frame, changes, opened, sent };
  }
});
