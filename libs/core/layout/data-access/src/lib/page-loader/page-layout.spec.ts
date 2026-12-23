import { Component, Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import {
  Condition,
  ConfigurationLayer,
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { ErrorReporter } from '@marketplace/core/errors/util';
import {
  LayoutKind,
  LayoutRegistry,
  PageStart,
} from '@marketplace/core/layout/util';
import {
  WidgetRegistryFake,
  provideWidgetRegistryFake,
} from '@marketplace/core/widgets/testing';
import { provideLayouts } from '../registry/provide-layouts';
import { pageLayout } from './page-layout';

const LISTING_PAGE: ConfigurationLayer = {
  frame: 'bottom-tabs',
  pages: {
    'listing-details': {
      template: 'tabs',
      slots: {
        main: [
          {
            arrange: 'swiper',
            widgets: [
              { widget: 'listing/details/gallery' },
              { widget: 'listing/location/map', only: 'desktop' },
            ],
          },
        ],
      },
    },
  },
};

describe(pageLayout, () => {
  it('loads everything the page needs on any screen before the page opens', async () => {
    const { openPage, downloads, widgets } = setUpPage(LISTING_PAGE);

    await openPage();

    expect(downloads).toEqual([
      'frame/bottom-tabs',
      'details/tabs',
      'arrangement/swiper',
    ]);
    expect(widgets.getPreloaded()).toEqual([
      'listing/details/gallery',
      'listing/location/map',
    ]);
    expect(TestBed.inject(LayoutRegistry).find('details', 'tabs')).toBe(Layout);
  });

  it('opens the page without a layout that does not exist, and reports it', async () => {
    const { openPage, reported } = setUpPage({
      pages: { 'listing-details': { template: 'details/spiral', slots: {} } },
    });

    await openPage();

    expect(reported).toEqual(['layout details/spiral']);
    expect(TestBed.inject(Router).url).toBe('/');
  });

  it('downloads a layout once', async () => {
    const { downloads, layouts } = setUpPage({});

    await Promise.all([
      layouts.load('arrangement', 'swiper'),
      layouts.load('arrangement', 'swiper'),
    ]);

    expect(downloads).toEqual(['arrangement/swiper']);
  });

  it('loads what a page starts with, until the market arranges it', async () => {
    const { openPage, downloads, widgets } = setUpPage(
      { frame: 'bottom-tabs' },
      {
        template: 'tabs',
        slots: {
          main: [{ arrange: 'swiper', widgets: [{ widget: 'a/b/history' }] }],
        },
      },
    );

    await openPage();

    expect(downloads).toContain('details/tabs');
    expect(widgets.getPreloaded()).toEqual(['a/b/history']);
  });

  it('leaves out what a page starts with once the market arranged it', async () => {
    const { openPage, widgets } = setUpPage(LISTING_PAGE, {
      template: 'tabs',
      slots: {
        main: [{ arrange: 'swiper', widgets: [{ widget: 'a/b/history' }] }],
      },
    });

    await openPage();

    expect(widgets.getPreloaded()).not.toContain('a/b/history');
  });

  it('does not load what is not for the person who looks', async () => {
    const page = (when: Condition): ConfigurationLayer => ({
      pages: {
        'listing-details': {
          template: 'tabs',
          slots: {
            main: [
              {
                arrange: 'swiper',
                widgets: [{ widget: 'a/b/history', when }, { widget: 'a/b/c' }],
              },
            ],
          },
        },
      },
    });
    const { openPage, widgets } = setUpPage(page({ signedIn: true }));

    await openPage();

    expect(widgets.getPreloaded()).toEqual(['a/b/c']);
  });

  function setUpPage(market: ConfigurationLayer, startWith?: PageStart) {
    const downloads: string[] = [];
    const reported: string[] = [];
    const define = (kind: LayoutKind, name: string) => ({
      kind,
      name,
      load: async (): Promise<Type<unknown>> => {
        downloads.push(`${kind}/${name}`);
        return Layout;
      },
    });
    TestBed.configureTestingModule({
      providers: [
        provideWidgetRegistryFake(),
        provideLayouts([
          define('frame', 'bottom-tabs'),
          define('frame', 'header-and-footer'),
          define('personal', 'tabs'),
          define('details', 'tabs'),
          define('arrangement', 'swiper'),
        ]),
        provideRouter([
          {
            path: '',
            resolve: { page: pageLayout('listing-details', startWith) },
            component: Layout,
          },
        ]),
        {
          provide: ErrorReporter,
          useValue: {
            report: (_: unknown, where: string) => reported.push(where),
          },
        },
      ],
    });
    TestBed.inject(MarketStore).use(mergeConfiguration(market));
    return {
      downloads,
      reported,
      layouts: TestBed.inject(LayoutRegistry),
      widgets: TestBed.inject(WidgetRegistryFake),
      openPage: () => TestBed.inject(Router).navigateByUrl('/'),
    };
  }
});

@Component({ selector: 'core-layout', template: '' })
class Layout {}
