import { Component, inject, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { ActionParams, Actions } from '@marketplace/core/actions/util';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { ErrorReporter, messageOf } from '@marketplace/core/errors/util';
import { Session } from '@marketplace/core/session/util';
import { BrowserStorage, MemoryStorage } from '@marketplace/core/storage/util';
import {
  TrackerFake,
  provideTrackerFake,
} from '@marketplace/core/tracking/testing';
import { provideActions } from './provide-actions';

describe(provideActions, () => {
  it('runs the handler where it can inject, and counts it', async () => {
    const { actions, handled } = createActions();

    const params = { listing: 'demo:1', listingId: 'demo:1' };
    await actions.run({ name: 'compare.add', params });

    expect(handled).toEqual(['compare.add demo:1 on /']);
    expect(TestBed.inject(TrackerFake).events()).toEqual([
      { type: 'click', target: 'compare.add', listing: 'demo:1' },
    ]);
  });

  it('does not offer what is switched off, unknown or not allowed', () => {
    const { actions, signIn } = createActions();
    signIn();

    expect(actions.isAvailable('compare.add')).toBe(true);
    expect(actions.isAvailable('offers.send')).toBe(false);
    expect(actions.isAvailable('listing.explode')).toBe(false);
    expect(actions.isAvailable('compare.publish')).toBe(false);
  });

  it('knows what is on, but only of somebody who is signed in', async () => {
    const { actions, signIn, isSaved } = createActions();
    const save = { name: 'saved.add', params: { listing: 'demo:1' } };
    isSaved.set(true);
    expect(actions.isOn(save)).toBe(false);

    signIn();
    await expect.poll(() => actions.isOn(save)).toBe(true);
    // Whoever takes something back doesn't want it once more.
    await actions.run(save);
    expect(TestBed.inject(TrackerFake).events()).toEqual([]);

    isSaved.set(false);
    expect(actions.isOn(save)).toBe(false);
  });

  it('reports a failure and carries on', async () => {
    const { actions, reported } = createActions();

    await actions.run({ name: 'compare.break' });
    await actions.run({ name: 'listing.explode' });

    expect(reported).toEqual([
      'action compare.break: Offline',
      'action listing.explode: There is no action "listing.explode"',
    ]);
  });

  it('asks to sign in first and continues once, back on the same page', async () => {
    const { actions, handled, signIn, router } = createActions();
    await router.navigateByUrl('/homes/search?rooms=3');

    await actions.run({ name: 'saved.add', params: { listing: 'demo:1' } });
    expect(router.url).toBe(
      '/homes/sign-in?returnTo=%2Fhomes%2Fsearch%3Frooms%3D3',
    );
    signIn();
    await router.navigateByUrl('/homes/search?rooms=3');

    await expect
      .poll(() => handled)
      .toEqual(['saved.add demo:1 on /homes/search?rooms=3']);
    await router.navigateByUrl('/homes');
    await router.navigateByUrl('/homes/search?rooms=3');
    expect(handled).toHaveLength(1);
  });

  function createActions() {
    const handled: string[] = [];
    const reported: string[] = [];
    const isSaved = signal(false);
    const define = (name: string, module = 'discovery/compare') => ({
      name,
      module,
      load: async () => (params: ActionParams) => {
        handled.push(`${name} ${params['listing']} on ${inject(Router).url}`);
      },
    });
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: '**', component: Page }]),
        provideTrackerFake(),
        { provide: BrowserStorage, useClass: MemoryStorage },
        {
          provide: ErrorReporter,
          useValue: {
            report: (error: unknown, where: string) =>
              reported.push(`${where}: ${messageOf(error)}`),
          },
        },
        provideActions([
          define('compare.add'),
          { ...define('compare.publish'), permission: 'listing.publish' },
          {
            ...define('compare.break'),
            load: () => Promise.reject(new Error('Offline')),
          },
        ]),
        provideActions([
          {
            ...define('saved.add', 'discovery/saved'),
            signedIn: true,
            loadState: async () => () => isSaved,
          },
          define('offers.send', 'purchase/offers'),
        ]),
      ],
    });
    TestBed.inject(MarketStore).use(
      mergeConfiguration({
        modules: ['discovery/compare', 'discovery/saved'],
      }),
    );
    return {
      actions: TestBed.inject(Actions),
      router: TestBed.inject(Router),
      handled,
      reported,
      isSaved,
      signIn: () =>
        TestBed.inject(Session).use({ id: '1', name: 'Ada', permissions: [] }),
    };
  }
});

@Component({ selector: 'core-page', template: '' })
class Page {}
