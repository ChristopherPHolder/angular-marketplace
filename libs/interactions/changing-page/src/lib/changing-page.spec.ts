import { Component, inputBinding, input, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  Router,
  RouterOutlet,
  ViewTransitionInfo,
  provideRouter,
  withViewTransitions,
} from '@angular/router';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import {
  controlledPromise,
  fakeMediaQueries,
} from '@marketplace/toolkit/testing';
import { screen } from '@testing-library/dom';
import { ChangingPageChoice, pictureName } from './changing-page';
import { playPageTransition } from './page-transition';
import { SharedPicture } from './shared-picture';

describe(pictureName, () => {
  it('gives every id its own name', () => {
    expect(pictureName('shop:12')).toBe('picture-shop_3a_12');
    expect(pictureName('shop.12')).toBe('picture-shop_2e_12');
  });
});

describe(playPageTransition, () => {
  it('says how to move while the page changes', async () => {
    const { router, finish, readPage } = await startApp('slide');

    await router.navigateByUrl('/chairs');
    expect(readPage()).toEqual({ changingPage: 'slide', direction: 'forward' });

    finish();
    await expect.poll(readPage).toEqual({});
  });

  it('does not move when only the filters change', async () => {
    const { router, skipped } = await startApp('slide');
    await router.navigateByUrl('/chairs');

    await router.navigateByUrl('/chairs?color=red');

    expect(skipped).toHaveBeenCalledOnce();
  });

  it('does not move for people who want less movement', async () => {
    onTestFinished(fakeMediaQueries('(prefers-reduced-motion: reduce)'));
    const { router, skipped, readPage } = await startApp('fade');

    await router.navigateByUrl('/chairs');

    expect(skipped).toHaveBeenCalledOnce();
    expect(readPage()).toEqual({});
  });

  async function startApp(choice: ChangingPageChoice) {
    const finished = controlledPromise();
    const skipped = vi.fn();
    setUpViewTransitions({
      finished: finished.promise,
      skipTransition: skipped,
    });
    TestBed.configureTestingModule({
      providers: [
        provideRouter(
          [
            { path: '', component: Empty },
            { path: 'chairs', component: Empty },
          ],
          withViewTransitions({
            skipInitialTransition: true,
            onViewTransitionCreated: playPageTransition,
          }),
        ),
      ],
    });
    useChoice(choice);
    TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    return {
      router,
      skipped,
      finish: finished.resolve,
      readPage: () => ({ ...document.documentElement.dataset }),
    };
  }

  /** jsdom has no view transitions. */
  function setUpViewTransitions(
    transition: Partial<ViewTransitionInfo['transition']>,
  ) {
    Object.assign(document, {
      startViewTransition: (update: () => Promise<void>) => {
        const updated = Promise.resolve().then(update);
        return {
          ready: Promise.resolve(),
          updateCallbackDone: updated,
          ...transition,
        };
      },
    });
    onTestFinished(() => {
      Reflect.deleteProperty(document, 'startViewTransition');
      delete document.documentElement.dataset['changingPage'];
      delete document.documentElement.dataset['direction'];
    });
  }
});

describe(SharedPicture, () => {
  it('names a listing once, however often it is on the page', async () => {
    const { ids } = mountPictures(['shop:1', 'shop:1', 'shop:2']);
    await expect
      .poll(readNames)
      .toEqual(['picture-shop_3a_1', '', 'picture-shop_3a_2']);

    ids.set(['shop:2']);
    await expect.poll(readNames).toEqual(['picture-shop_3a_2']);
  });

  const readNames = () =>
    screen
      .queryAllByRole('img')
      .map((picture) => picture.style.getPropertyValue('view-transition-name'));

  function mountPictures(initial: string[]) {
    useChoice('picture-grows-into-the-next-page');
    const ids = signal(initial);
    TestBed.createComponent(Pictures, { bindings: [inputBinding('ids', ids)] });
    return { ids };
  }
});

function useChoice(choice: ChangingPageChoice) {
  TestBed.inject(MarketStore).use(
    mergeConfiguration({ interactions: { 'changing-page': choice } }),
  );
}

@Component({ selector: 'interaction-empty', template: '' })
class Empty {}

@Component({
  selector: 'interaction-app',
  imports: [RouterOutlet],
  template: '<router-outlet />',
})
class App {}

@Component({
  selector: 'interaction-pictures',
  imports: [SharedPicture],
  template: `@for (id of ids(); track $index) {
    <img [interactionSharedPicture]="id" [alt]="id" />
  }`,
})
class Pictures {
  readonly ids = input.required<string[]>();
}
