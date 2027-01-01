import { Component, TransferState, makeStateKey } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { ErrorReporter } from '@marketplace/core/errors/util';
import { WidgetRegistry } from '@marketplace/core/widgets/util';
import { provideWidgets } from './provide-widgets';

describe(provideWidgets, () => {
  it('finds a widget at once after loading it', async () => {
    const { widgets } = createRegistry();
    expect(widgets.find('listing/details/gallery')).toBeUndefined();

    await widgets.preload(['listing/details/gallery']);

    expect(widgets.find('listing/details/gallery')).toBe(Gallery);
  });

  it('skips a widget that is switched off, and hides it when that happens later', async () => {
    const { widgets, switchOn, reported } = createRegistry();
    await widgets.preload(['purchase/bag/buy-box', 'listing/details/gallery']);
    expect(widgets.find('purchase/bag/buy-box')).toBeUndefined();

    switchOn();

    expect(widgets.find('listing/details/gallery')).toBeUndefined();
    expect(reported).toEqual([]);
  });

  it('reports a name that does not exist, and loads the others', async () => {
    const { widgets, reported } = createRegistry();

    await widgets.preload(['listing/details/gone', 'listing/details/gallery']);

    expect(reported).toEqual(['widget listing/details/gone']);
    expect(widgets.find('listing/details/gallery')).toBe(Gallery);
  });

  it('tries a failed download again the next time', async () => {
    const { widgets, reported } = createRegistry();

    await widgets.preload(['listing/details/flaky']);
    expect(reported).toEqual(['widget listing/details/flaky']);
    await widgets.preload(['listing/details/flaky']);

    expect(widgets.find('listing/details/flaky')).toBe(Gallery);
  });

  it('downloads a widget once', async () => {
    const { widgets, downloads } = createRegistry();

    await Promise.all([
      widgets.preload(['listing/details/gallery']),
      widgets.preload(['listing/details/gallery', 'listing/details/gallery']),
    ]);

    expect(downloads).toEqual(['gallery']);
  });

  it('begins with what the server drew, before anybody asks', async () => {
    const { widgets, downloads } = createRegistry(['listing/details/gallery']);

    await expect
      .poll(() => widgets.find('listing/details/gallery'))
      .toBe(Gallery);
    expect(downloads).toEqual(['gallery']);
  });

  it('finds another widget behind a preset, and what it starts with', async () => {
    const { widgets } = createRegistry();

    await widgets.preload([
      'listing/details/buy-box',
      'listing/details/gallery',
    ]);

    expect(widgets.find('listing/details/buy-box')).toBe(Gallery);
    expect(widgets.optionsOf('listing/details/buy-box')).toEqual({ count: 3 });
    expect(widgets.optionsOf('listing/details/gallery')).toEqual({});
  });

  it('reports a preset of a widget that does not exist', async () => {
    const { widgets, reported } = createRegistry();

    await widgets.preload(['listing/details/orphan']);

    expect(widgets.find('listing/details/orphan')).toBeUndefined();
    expect(reported).toEqual(['widget listing/details/orphan']);
  });

  function createRegistry(drawn: readonly string[] = []) {
    const reported: string[] = [];
    const downloads: string[] = [];
    let isOffline = true;
    TestBed.configureTestingModule({
      providers: [
        {
          provide: TransferState,
          useFactory: () => {
            const state = new TransferState();
            state.set(makeStateKey<readonly string[]>('core-widgets'), drawn);
            return state;
          },
        },
        {
          provide: ErrorReporter,
          useValue: {
            report: (_: unknown, where: string) => reported.push(where),
          },
        },
        provideWidgets([
          {
            name: 'listing/details/gallery',
            load: async () => {
              downloads.push('gallery');
              return Gallery;
            },
          },
          {
            name: 'listing/details/flaky',
            load: async () => {
              if (!isOffline) return Gallery;
              isOffline = false;
              throw new Error('Offline');
            },
          },
        ]),
        provideWidgets([
          {
            name: 'listing/details/buy-box',
            // Of a domain that is switched off.
            load: async () => ({
              like: 'purchase/bag/buy-box',
              options: { count: 3 },
            }),
          },
          {
            name: 'listing/details/orphan',
            load: async () => ({ like: 'listing/details/gone', options: {} }),
          },
          { name: 'purchase/bag/buy-box', load: async () => Gallery },
        ]),
      ],
    });
    const switchOn = (...modules: string[]) =>
      TestBed.inject(MarketStore).use(mergeConfiguration({ modules }));
    switchOn('listing/details');
    return {
      widgets: TestBed.inject(WidgetRegistry),
      switchOn,
      reported,
      downloads,
    };
  }
});

@Component({ selector: 'core-gallery', template: '' })
class Gallery {}
