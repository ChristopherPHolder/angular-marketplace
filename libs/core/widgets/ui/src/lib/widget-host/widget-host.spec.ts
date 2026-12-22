import { Component, inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Screen, WidgetPlacement } from '@marketplace/core/configuration/util';
import { ErrorReporter, messageOf } from '@marketplace/core/errors/util';
import {
  TrackerFake,
  provideTrackerFake,
} from '@marketplace/core/tracking/testing';
import { PageContext, injectWidget } from '@marketplace/core/widgets/util';
import {
  WidgetRegistryFake,
  provideWidgetRegistryFake,
} from '@marketplace/core/widgets/testing';
import { WidgetHost } from './widget-host';

describe(WidgetHost, () => {
  afterEach(() => vi.unstubAllGlobals());

  it('gives the widget its design for this screen and what the page is about', async () => {
    mountHost({
      widget: 'listing/details/gallery',
      design: { phone: 'swiper', desktop: 'grid' },
    });

    await expect.poll(readPage).toBe('grid of demo:1, opened 0 times');
  });

  it('starts a new widget when the page is about something else', async () => {
    const { context } = mountHost({ widget: 'listing/details/gallery' });
    await userEvent.click(await screen.findByRole('button'));
    await expect.poll(readPage).toContain('demo:1, opened 1 times');

    context.set({ listingId: 'demo:2' });

    await expect.poll(readPage).toContain('demo:2, opened 0 times');
  });

  it('keeps the widget when nothing really changed', async () => {
    const { context, size } = mountHost({ widget: 'listing/details/gallery' });
    await userEvent.click(await screen.findByRole('button'));

    context.set({ listingId: 'demo:1' });
    size.set('phone');

    await userEvent.click(await screen.findByRole('button'));
    await expect.poll(readPage).toContain('demo:1, opened 2 times');
  });

  it('leaves out a widget meant for the other screen', async () => {
    const { size } = mountHost({
      widget: 'listing/details/gallery',
      only: 'phone',
    });
    expect(readPage()).toBe('');

    size.set('phone');

    await expect.poll(readPage).toContain('demo:1');
  });

  it('reports a widget that breaks and shows nothing instead', async () => {
    const { reported } = mountHost({ widget: 'listing/details/broken' });

    await expect
      .poll(() => reported)
      .toEqual(['widget listing/details/broken: No pictures']);
    expect(readPage()).toBe('');
  });

  it('counts a view once somebody can see it', async () => {
    const scrollIntoView = stubVisibility();
    mountHost({ widget: 'listing/details/gallery', design: 'grid' });
    const { events } = TestBed.inject(TrackerFake);

    await expect.poll(scrollIntoView).toBe(true);

    expect(events()).toEqual([
      {
        type: 'widget-view',
        widget: 'listing/details/gallery',
        design: 'grid',
      },
    ]);
  });

  function readPage() {
    return screen.getByTestId('page').textContent.trim();
  }

  function mountHost(placement: WidgetPlacement) {
    const reported: string[] = [];
    TestBed.configureTestingModule({
      rethrowApplicationErrors: false,
      providers: [
        provideWidgetRegistryFake(),
        provideTrackerFake(),
        {
          provide: ErrorReporter,
          useValue: {
            report: (error: unknown, where: string) =>
              reported.push(`${where}: ${messageOf(error)}`),
          },
        },
      ],
    });
    TestBed.inject(WidgetRegistryFake).setWidgets({
      'listing/details/gallery': Gallery,
      'listing/details/broken': Broken,
    });
    const context = signal<PageContext>({ listingId: 'demo:1' });
    const size = signal<Screen>('desktop');
    const { nativeElement } = TestBed.createComponent(WidgetHost, {
      bindings: [
        inputBinding('placement', () => placement),
        inputBinding('context', context),
        inputBinding('screen', size),
      ],
    });
    nativeElement.dataset['testid'] = 'page';
    return { context, size, reported };
  }

  /** jsdom has no layout, so the test says when something is visible. */
  function stubVisibility() {
    let show: (() => void) | undefined;
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(tell: (entries: unknown[]) => void) {
          show = () => tell([{ isIntersecting: true }]);
        }
        observe = () => undefined;
        disconnect = () => undefined;
      },
    );
    return () => {
      show?.();
      return show !== undefined;
    };
  }
});

@Component({
  selector: 'core-gallery',
  template: `<button type="button" (click)="opened.set(opened() + 1)">
    {{ widget.design }} of {{ widget.context['listingId'] }}, opened
    {{ opened() }} times
  </button>`,
})
class Gallery {
  protected readonly widget = injectWidget();
  protected readonly opened = signal(0);
}

@Component({ selector: 'core-broken', template: '' })
class Broken {
  constructor() {
    throw new Error('No pictures');
  }
}
