import { Location } from '@angular/common';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, RouterOutlet, provideRouter } from '@angular/router';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { fakeMediaQueries } from '@marketplace/toolkit/testing';
import { ChangingPageChoice } from '../changing-page';
import { withPageTransitions } from './page-transitions';

describe(withPageTransitions, () => {
  it('slides the next page in, and the other way when going back', async () => {
    const { router, readMoves } = await startApp('slide');

    await router.navigateByUrl('/chairs');
    await expect
      .poll(readMoves)
      .toEqual([
        '::view-transition-old(root) to -4rem',
        '::view-transition-new(root) to 0',
      ]);

    TestBed.inject(Location).back();
    await expect
      .poll(readMoves)
      .toEqual([
        '::view-transition-old(root) to -4rem',
        '::view-transition-new(root) to 0',
        '::view-transition-old(root) to 4rem',
        '::view-transition-new(root) to 0',
      ]);
  });

  it('does not move when only the filters change', async () => {
    const { router, skipped } = await startApp('slide');
    await router.navigateByUrl('/chairs');
    expect(skipped).not.toHaveBeenCalled();

    await router.navigateByUrl('/chairs?color=red');

    expect(skipped).toHaveBeenCalledOnce();
  });

  it('does not move for people who want less movement', async () => {
    onTestFinished(fakeMediaQueries('(prefers-reduced-motion: reduce)'));
    const { router, skipped } = await startApp('fade');

    await router.navigateByUrl('/chairs');

    expect(skipped).toHaveBeenCalledOnce();
  });

  async function startApp(choice: ChangingPageChoice) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(
          [
            { path: '', component: Empty },
            { path: 'chairs', component: Empty },
          ],
          withPageTransitions(),
        ),
      ],
    });
    TestBed.inject(MarketStore).use(
      mergeConfiguration({ interactions: { 'changing-page': choice } }),
    );
    const { skipped, readMoves } = setUpViewTransitions();
    TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    router.initialNavigation();
    await router.navigateByUrl('/');
    return { router, skipped, readMoves };
  }

  /** jsdom has no view transitions and can't animate. */
  function setUpViewTransitions() {
    const skipped = vi.fn();
    const moves: string[] = [];
    Object.assign(document, {
      startViewTransition: (update: () => Promise<void>) => {
        const updated = Promise.resolve().then(update);
        return {
          ready: updated,
          finished: updated,
          updateCallbackDone: updated,
          skipTransition: skipped,
        };
      },
    });
    document.documentElement.animate = (keyframes, options) => {
      const { pseudoElement } = options as KeyframeAnimationOptions;
      const last = (keyframes as Keyframe[])[1]['translate'];
      moves.push(`${pseudoElement} to ${last}`);
      return {} as Animation;
    };
    onTestFinished(() => {
      Reflect.deleteProperty(document, 'startViewTransition');
      Reflect.deleteProperty(document.documentElement, 'animate');
    });
    return { skipped, readMoves: () => moves };
  }
});

@Component({ selector: 'interaction-empty', template: '' })
class Empty {}

@Component({
  selector: 'interaction-app',
  imports: [RouterOutlet],
  template: '<router-outlet />',
})
class App {}
