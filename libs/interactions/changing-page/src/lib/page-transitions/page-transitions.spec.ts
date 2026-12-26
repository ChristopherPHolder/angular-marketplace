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
  it('says what the market chose, and when people go back', async () => {
    const { router, played } = await startApp('slide');

    await router.navigateByUrl('/chairs');
    await expect.poll(played).toEqual([['slide']]);

    TestBed.inject(Location).back();
    await expect.poll(played).toEqual([['slide'], ['slide', 'back']]);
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
    const { skipped, played } = setUpViewTransitions();
    TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    router.initialNavigation();
    await router.navigateByUrl('/');
    return { router, skipped, played };
  }

  /** jsdom has no view transitions. */
  function setUpViewTransitions() {
    const skipped = vi.fn();
    const transitions: Set<string>[] = [];
    Object.assign(document, {
      startViewTransition: (update: () => Promise<void>) => {
        const updated = Promise.resolve().then(update);
        const types = new Set<string>();
        transitions.push(types);
        return {
          types,
          ready: updated,
          finished: updated,
          updateCallbackDone: updated,
          skipTransition: skipped,
        };
      },
    });
    onTestFinished(() => {
      Reflect.deleteProperty(document, 'startViewTransition');
    });
    return {
      skipped,
      played: () =>
        transitions.map((types) => [...types]).filter(({ length }) => length),
    };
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
