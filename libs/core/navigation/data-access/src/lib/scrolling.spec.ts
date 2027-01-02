import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Router, provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideScrolling } from './scrolling';

describe(provideScrolling, () => {
  it('scrolls to the part of the page in the address, after the router did', async () => {
    const { router, readScrolled } = await startApp();

    await router.navigateByUrl('/offer#dates');

    await expect.poll(readScrolled).toEqual(['dates after 1']);
  });

  it('stays where it is for a part the page doesn’t have', async () => {
    const { router, readScrolled } = await startApp();

    await router.navigateByUrl('/offer#gone');
    await router.navigateByUrl('/offer#dates');

    await expect.poll(readScrolled).toHaveLength(1);
  });

  it('shows another page from its top at once', async () => {
    const { router, scrolledByRouter } = await startApp();
    await router.navigateByUrl('/offers');
    scrolledByRouter.mockClear();

    await router.navigateByUrl('/offer');

    // The router itself scrolls only a moment after this.
    await expect.poll(() => scrolledByRouter.mock.calls.length).toBe(1);
  });

  it('stays where it is when only filters change', async () => {
    const { router, scrolledByRouter } = await startApp();
    await router.navigateByUrl('/offers');
    scrolledByRouter.mockClear();

    await router.navigateByUrl('/offers?color=red');

    expect(scrolledByRouter).not.toHaveBeenCalled();
  });

  it('keeps people where they were while the page they came back to grows', async () => {
    let grow = () => undefined as void;
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(grown: () => void) {
          grow = grown;
        }
        observe = vi.fn();
        disconnect = () => (grow = () => undefined);
      },
    );
    onTestFinished(() => void vi.unstubAllGlobals());
    const { router, scrolledByRouter } = await startApp();
    await router.navigateByUrl('/offers');
    await router.navigateByUrl('/offer');
    const isBack = () => router.url === '/offers';
    history.back();
    await expect.poll(isBack).toBe(true);
    scrolledByRouter.mockClear();

    await expect
      .poll(() => {
        grow();
        return scrolledByRouter.mock.calls.length;
      })
      .toBeGreaterThan(0);
    window.dispatchEvent(new Event('wheel'));
    scrolledByRouter.mockClear();
    grow();

    expect(scrolledByRouter).not.toHaveBeenCalled();
  });

  /** A whole app, because the router only scrolls once one has started. */
  async function startApp() {
    const root = document.createElement('core-root');
    document.body.append(root);
    const byRouter = vi.spyOn(window, 'scrollTo').mockReturnValue();
    const app = await bootstrapApplication(Root, {
      providers: [
        provideRouter(
          [{ path: '**', children: [] }],
          withInMemoryScrolling({ anchorScrolling: 'enabled' }),
        ),
        provideScrolling(),
      ],
    });
    const scrolled: string[] = [];
    const part = document.getElementById('dates');
    if (part) {
      part.scrollIntoView = () =>
        scrolled.push(`${part.id} after ${byRouter.mock.calls.length}`);
    }
    onTestFinished(() => {
      app.destroy();
      root.remove();
      vi.restoreAllMocks();
    });
    return {
      router: app.injector.get(Router),
      readScrolled: () => scrolled,
      scrolledByRouter: byRouter,
    };
  }
});

@Component({
  selector: 'core-root',
  template: `<section id="dates">Until Friday</section>`,
})
class Root {}
