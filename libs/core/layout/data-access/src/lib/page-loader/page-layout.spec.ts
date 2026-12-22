import { Component, Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import {
  ConfigurationLayer,
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { ErrorReporter } from '@marketplace/core/errors/util';
import {
  LayoutKind,
  LayoutRegistry,
  ScreenSize,
} from '@marketplace/core/layout/util';
import {
  WidgetRegistryFake,
  provideWidgetRegistryFake,
} from '@marketplace/core/widgets/testing';
import { provideLayouts } from '../registry/provide-layouts';
import { pageLayout } from './page-layout';

const LISTING_PAGE: ConfigurationLayer = {
  frame: { phone: 'bottom-tabs', desktop: 'header-and-footer' },
  pages: {
    'listing-details': {
      template: 'tabs',
      slots: {
        main: [
          {
            arrange: { phone: 'swiper', desktop: 'columns' },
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
  it('loads everything this screen needs before the page opens', async () => {
    const { openPage, downloads, widgets } = setUpPage(LISTING_PAGE);
    TestBed.inject(ScreenSize).use('phone');

    await openPage();

    expect(downloads).toEqual([
      'frame/bottom-tabs/phone',
      'details/tabs/phone',
      'arrangement/swiper/phone',
    ]);
    expect(widgets.getPreloaded()).toEqual(['listing/details/gallery']);
    expect(
      TestBed.inject(LayoutRegistry).find('details', 'tabs', 'phone'),
    ).toBe(Layout);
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
      layouts.load('arrangement', 'swiper', 'phone'),
      layouts.load('arrangement', 'swiper', 'phone'),
    ]);

    expect(downloads).toEqual(['arrangement/swiper/phone']);
  });

  function setUpPage(market: ConfigurationLayer) {
    const downloads: string[] = [];
    const reported: string[] = [];
    const define = (kind: LayoutKind, name: string) => {
      const load = (screen: string) => async (): Promise<Type<unknown>> => {
        downloads.push(`${kind}/${name}/${screen}`);
        return Layout;
      };
      return {
        kind,
        name,
        load: { phone: load('phone'), desktop: load('desktop') },
      };
    };
    TestBed.configureTestingModule({
      providers: [
        provideWidgetRegistryFake(),
        provideLayouts([
          define('frame', 'bottom-tabs'),
          define('frame', 'header-and-footer'),
          define('personal', 'tabs'),
          define('details', 'tabs'),
          define('arrangement', 'swiper'),
          define('arrangement', 'columns'),
        ]),
        provideRouter([
          {
            path: '',
            resolve: { page: pageLayout('listing-details') },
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
