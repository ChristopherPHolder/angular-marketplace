import { NgTemplateOutlet } from '@angular/common';
import {
  ApplicationConfig,
  Component,
  Type,
  input,
  provideEnvironmentInitializer,
  inject,
} from '@angular/core';
import {
  bootstrapApplication,
  provideClientHydration,
} from '@angular/platform-browser';
import {
  provideServerRendering,
  renderApplication,
} from '@angular/platform-server';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { ErrorReporter } from '@marketplace/core/errors/util';
import {
  LayoutItem,
  LayoutRegistry,
  LayoutSlots,
} from '@marketplace/core/layout/util';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import {
  WidgetRegistryFake,
  provideWidgetRegistryFake,
} from '@marketplace/core/widgets/testing';
import { injectWidget } from '@marketplace/core/widgets/util';
import { FrameLayout } from '../frame-layout/frame-layout';
import { Slot } from '../slot/slot';
import { PageLayout } from './page-layout';

describe('hydration', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('takes over what the server drew, without drawing it again', async () => {
    const errors = vi.spyOn(console, 'error');
    const warnings = vi.spyOn(console, 'warn');
    const html = await renderApplication(
      (context) => bootstrapApplication(App, configure(), context),
      { document: '<body><core-app></core-app></body>', url: '/' },
    );
    const drawn = new DOMParser().parseFromString(html, 'text/html');
    document.body.replaceChildren(...drawn.body.childNodes);
    const text = document.querySelector('core-app')?.textContent;
    const widget = document.querySelector('core-price');
    expect(widget?.textContent).toBe('demo:1');

    // Importing the server platform switched this on for everything.
    vi.stubGlobal('ngServerMode', false);
    const app = await bootstrapApplication(App, configure());
    await app.whenStable();

    expect(document.querySelector('core-price')).toBe(widget);
    expect(document.querySelector('core-app')?.textContent).toBe(text);
    expect(errors.mock.calls).toEqual([]);
    expect(warnings.mock.calls).toEqual([]);
    app.destroy();
  });

  function configure(): ApplicationConfig {
    return {
      providers: [
        provideServerRendering(),
        provideClientHydration(),
        provideWidgetRegistryFake(),
        provideTrackerFake(),
        { provide: LayoutRegistry, useClass: LoadedLayouts },
        { provide: ErrorReporter, useValue: { report: console.error } },
        provideEnvironmentInitializer(() => {
          inject(WidgetRegistryFake).setWidgets({
            'listing/pricing/price': Price,
          });
          inject(MarketStore).use(
            mergeConfiguration({
              pages: {
                'listing-details': {
                  template: 'compact',
                  slots: {
                    main: [
                      {
                        arrange: 'list',
                        widgets: [{ widget: 'listing/pricing/price' }],
                      },
                      {
                        arrange: 'missing',
                        widgets: [{ widget: 'listing/pricing/price' }],
                      },
                    ],
                  },
                },
              },
            }),
          );
        }),
      ],
    };
  }
});

@Component({
  selector: 'core-app',
  imports: [FrameLayout, PageLayout, Slot],
  template: `<core-frame-layout>
    <ng-template coreSlot="main">
      <core-page-layout
        page="listing-details"
        [context]="{ listingId: 'demo:1' }"
      >
        <ng-template coreSlot="main"><h1>Comet</h1></ng-template>
      </core-page-layout>
    </ng-template>
  </core-frame-layout>`,
})
class App {}

@Component({
  selector: 'core-main-only',
  imports: [NgTemplateOutlet],
  template: `<main>
    <ng-container [ngTemplateOutlet]="slots()['main'] ?? null" />
  </main>`,
})
class MainOnly {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input({});
}

@Component({
  selector: 'core-list',
  imports: [NgTemplateOutlet],
  template: `<ul>
    @for (item of items(); track item.id) {
      <li [id]="item.id">
        <ng-container [ngTemplateOutlet]="item.content" />
      </li>
    }
  </ul>`,
})
class List {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input({});
}

@Component({ selector: 'core-price', template: `{{ listing }}` })
class Price {
  protected readonly listing = injectWidget().context['listingId'];
}

class LoadedLayouts extends LayoutRegistry {
  async load() {
    return MainOnly;
  }
  find(_: string, name: string) {
    const layouts: Readonly<Record<string, Type<unknown>>> = {
      'header-and-footer': MainOnly,
      compact: MainOnly,
      list: List,
    };
    return layouts[name];
  }
}
