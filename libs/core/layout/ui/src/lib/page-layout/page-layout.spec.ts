import { NgTemplateOutlet } from '@angular/common';
import {
  ApplicationConfig,
  Component,
  EnvironmentProviders,
  Type,
  inject,
  input,
  provideEnvironmentInitializer,
  signal,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  bootstrapApplication,
  provideClientHydration,
} from '@angular/platform-browser';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  MarketStore,
  PageConfiguration,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { ErrorReporter } from '@marketplace/core/errors/util';
import {
  LayoutItem,
  LayoutRegistry,
  LayoutSlots,
  ScreenSize,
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

const GALLERY = { widget: 'listing/details/gallery' };
const PRICE = { widget: 'listing/pricing/price', label: 'What it costs' };
const GONE = { widget: 'kits/gone/gone' };

describe(PageLayout, () => {
  it("puts the market's sections after what the page brings", async () => {
    mountPage({
      template: 'two-columns',
      slots: {
        main: [{ arrange: 'tabs', widgets: [GALLERY, PRICE] }],
        side: [{ arrange: 'tabs', widgets: [PRICE] }],
      },
    });

    await expect
      .poll(() => read('main'))
      .toBe('Comet [Gallery: demo:1] [What it costs: demo:1 price]');
    expect(read('side')).toBe('[What it costs: demo:1 price]');
  });

  it('draws nothing for a section without widgets', async () => {
    mountPage({
      template: 'two-columns',
      slots: {
        main: [
          { arrange: 'tabs', widgets: [GONE] },
          { arrange: 'tabs', widgets: [GONE, PRICE] },
        ],
        side: [{ arrange: 'tabs', widgets: [GONE] }],
      },
    });

    await expect
      .poll(() => read('main'))
      .toBe('Comet [What it costs: demo:1 price]');
    expect(screen.queryByTestId('side')).toBeNull();
  });

  it('shows everything below each other when a layout is missing or breaks', async () => {
    const { reported } = mountPage({
      template: 'spiral',
      slots: { main: [{ arrange: 'broken', widgets: [GALLERY, PRICE] }] },
    });

    await expect
      .poll(() => screen.getByTestId('page').textContent.trim())
      .toMatch(/^Comet\s+demo:1\s*demo:1 price$/);
    expect(reported).toEqual(['layout arrangement/broken']);
  });

  it('keeps widgets as they are while other code loads', async () => {
    const { registry } = mountPage({
      template: 'two-columns',
      slots: { main: [{ arrange: 'tabs', widgets: [GALLERY] }] },
    });
    const main = within(await screen.findByTestId('main'));
    await userEvent.click(main.getByRole('button'));

    registry.setWidgets({
      [GALLERY.widget]: Gallery,
      [PRICE.widget]: Price,
      'purchase/bag/buy-box': Price,
    });
    TestBed.inject(MarketStore).use({
      ...TestBed.inject(MarketStore).configuration(),
      texts: { Gallery: 'Bilder' },
    });

    await expect.poll(() => read('main')).toBe('Comet [Bilder: opened]');
  });

  it('takes the other version when the screen changes', async () => {
    mountPage({
      template: { desktop: 'two-columns', phone: 'compact' },
      slots: { side: [{ arrange: 'tabs', widgets: [PRICE] }] },
    });
    await expect.poll(() => read('side')).toContain('price');

    TestBed.inject(ScreenSize).use('phone');

    await expect
      .poll(() => read('page'))
      .toBe('Phone: Comet [What it costs: demo:1 price]');
  });

  it('takes over what the server drew, without drawing it again', async () => {
    const warnings = vi.spyOn(console, 'warn');
    const page: PageConfiguration = {
      template: 'two-columns',
      slots: {
        main: [
          { arrange: 'tabs', widgets: [GALLERY] },
          { arrange: 'missing', widgets: [PRICE] },
        ],
      },
    };
    // The server platform switches this on, for everything.
    onTestFinished(() => void vi.stubGlobal('ngServerMode', false));
    const { renderApplication, provideServerRendering } = await import(
      '@angular/platform-server'
    );
    const html = await renderApplication(
      (context) =>
        bootstrapApplication(
          ListingPage,
          configure(page, provideServerRendering()),
          context,
        ),
      { document: '<core-listing-page></core-listing-page>', url: '/' },
    );
    vi.stubGlobal('ngServerMode', false);
    const drawn = new DOMParser().parseFromString(html, 'text/html');
    document.body.replaceChildren(...drawn.body.childNodes);
    const price = screen.getByText('demo:1 price');

    const app = await bootstrapApplication(ListingPage, configure(page));
    onTestFinished(() => app.destroy());
    await app.whenStable();

    expect(screen.getByText('demo:1 price')).toBe(price);
    expect(read('frame')).toBe('Phone: Comet [Gallery: demo:1] demo:1 price');
    expect(warnings.mock.calls).toEqual([]);
  });

  /** An app with the page in it, for the server or the browser. */
  function configure(
    page: PageConfiguration,
    ...providers: EnvironmentProviders[]
  ): ApplicationConfig {
    return {
      providers: [
        ...providers,
        provideClientHydration(),
        ...pageProviders(),
        provideEnvironmentInitializer(() => arrange(page)),
      ],
    };
  }

  function read(name: string) {
    return screen
      .queryByTestId(name)
      ?.textContent.replace(/\s+/g, ' ')
      .replaceAll(' ]', ']')
      .trim();
  }

  function mountPage(page: PageConfiguration) {
    const reported: string[] = [];
    TestBed.configureTestingModule({
      rethrowApplicationErrors: false,
      providers: pageProviders(reported),
    });
    TestBed.runInInjectionContext(() => arrange(page));
    TestBed.createComponent(ListingPage);
    return { registry: TestBed.inject(WidgetRegistryFake), reported };
  }

  function pageProviders(reported: string[] = []) {
    return [
      provideWidgetRegistryFake(),
      provideTrackerFake(),
      { provide: LayoutRegistry, useClass: LoadedLayouts },
      {
        provide: ErrorReporter,
        useValue: {
          report: (_: unknown, where: string) => reported.push(where),
        },
      },
    ];
  }

  function arrange(page: PageConfiguration) {
    inject(WidgetRegistryFake).setWidgets({
      [GALLERY.widget]: Gallery,
      [PRICE.widget]: Price,
    });
    inject(MarketStore).use(
      mergeConfiguration({ pages: { 'listing-details': page } }),
    );
  }
});

@Component({
  selector: 'core-listing-page',
  imports: [FrameLayout, PageLayout, Slot],
  template: `<core-frame-layout data-testid="frame">
    <ng-template coreSlot="main">
      <core-page-layout
        data-testid="page"
        page="listing-details"
        [context]="{ listingId: 'demo:1' }"
      >
        <ng-template coreSlot="main">Comet </ng-template>
      </core-page-layout>
    </ng-template>
  </core-frame-layout>`,
})
class ListingPage {}

@Component({
  selector: 'core-two-columns',
  imports: [NgTemplateOutlet],
  template: `
    @for (name of ['main', 'side']; track name) {
      @if (slots()[name]; as slot) {
        <div [attr.data-testid]="name">
          <ng-container [ngTemplateOutlet]="slot" />
        </div>
      }
    }
  `,
})
class TwoColumns {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input({});
}

@Component({
  selector: 'core-compact',
  imports: [NgTemplateOutlet],
  template: `Phone:
    <ng-container [ngTemplateOutlet]="slots()['main'] ?? null" />
    <ng-container [ngTemplateOutlet]="slots()['side'] ?? null" />`,
})
class Compact {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input({});
}

@Component({
  selector: 'core-tabs',
  imports: [NgTemplateOutlet],
  template: `@for (item of items(); track item.id) {
    [{{ item.label }}: <ng-container [ngTemplateOutlet]="item.content" />]
  }`,
})
class Tabs {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input({});
}

@Component({ selector: 'core-broken', template: '' })
class Broken {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input({});
  constructor() {
    throw new Error('Broken');
  }
}

@Component({
  selector: 'core-gallery',
  template: `<button type="button" (click)="state.set('opened')">
    {{ state() }}
  </button>`,
})
class Gallery {
  protected readonly state = signal(injectWidget().context['listingId']);
}

@Component({
  selector: 'core-price',
  template: `{{ widget.context['listingId'] }} price`,
})
class Price {
  protected readonly widget = injectWidget();
}

class LoadedLayouts extends LayoutRegistry {
  async load() {
    return TwoColumns;
  }
  find(kind: string, name: string) {
    const layouts: Readonly<Record<string, Type<unknown>>> = {
      'frame/header-and-footer': Compact,
      'details/two-columns': TwoColumns,
      'details/compact': Compact,
      'arrangement/tabs': Tabs,
      'arrangement/broken': Broken,
    };
    return layouts[`${kind}/${name}`];
  }
}
