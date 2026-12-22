import { NgComponentOutlet } from '@angular/common';
import {
  Component,
  ElementRef,
  Injector,
  Type,
  afterRenderEffect,
  computed,
  inject,
  input,
} from '@angular/core';
import {
  Screen,
  WidgetPlacement,
  forScreen,
} from '@marketplace/core/configuration/util';
import { Tracker } from '@marketplace/core/tracking/util';
import {
  PageContext,
  WidgetRegistry,
  provideWidget,
} from '@marketplace/core/widgets/util';
import { ReportFailure } from '../report-failure/report-failure';

interface Placed {
  readonly component: Type<unknown>;
  readonly placement: WidgetPlacement;
  readonly design: string | undefined;
  readonly context: PageContext;
}

/**
 * Draws one widget by name, at once, so it has to be loaded before. Draws
 * nothing when the widget is missing, switched off, breaks, or belongs on the
 * other screen.
 */
@Component({
  selector: 'core-widget-host',
  imports: [NgComponentOutlet, ReportFailure],
  template: `
    @for (widget of widgets(); track widget.injector) {
      @boundary {
        <ng-container
          [ngComponentOutlet]="widget.component"
          [ngComponentOutletInjector]="widget.injector"
        />
      }
      @error {
        <ng-container
          [coreReportFailure]="'widget ' + widget.name"
          [error]="$error"
        />
      }
    }
  `,
  styles: ':host { display: block; min-width: 0; }',
})
export class WidgetHost {
  private readonly registry = inject(WidgetRegistry);
  private readonly injector = inject(Injector);
  private readonly tracker = inject(Tracker);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly placement = input.required<WidgetPlacement>();
  readonly context = input<PageContext>({});
  readonly screen = input.required<Screen>();

  private readonly placed = computed<Placed | undefined>(
    () => {
      const placement = this.placement();
      const { widget, design, only } = placement;
      const screen = this.screen();
      const component =
        only && only !== screen ? undefined : this.registry.find(widget);
      return (
        component && {
          component,
          placement,
          design: design && forScreen(design, screen),
          context: this.context(),
        }
      );
    },
    { equal: isSameWidget },
  );

  /** One or none. A list, because a changed widget has to start all over. */
  protected readonly widgets = computed(() => {
    const placed = this.placed();
    if (!placed) return [];
    const { component, placement, design, context } = placed;
    const { widget: name, options } = placement;
    const injector = Injector.create({
      parent: this.injector,
      providers: [provideWidget({ design, options: options ?? {}, context })],
    });
    return [{ name, component, injector }];
  });

  constructor() {
    afterRenderEffect((onCleanup) => {
      const placed = this.placed();
      if (!placed || typeof IntersectionObserver === 'undefined') return;
      const observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        this.tracker.track({
          type: 'widget-view',
          widget: placed.placement.widget,
          design: placed.design,
        });
      });
      observer.observe(this.element.nativeElement);
      onCleanup(() => observer.disconnect());
    });
  }
}

/** Pages often make a new context with the same values, which isn't a change. */
function isSameWidget(a: Placed | undefined, b: Placed | undefined): boolean {
  if (!a || !b) return a === b;
  const keys = Object.keys(a.context);
  return (
    a.component === b.component &&
    a.placement === b.placement &&
    a.design === b.design &&
    keys.length === Object.keys(b.context).length &&
    keys.every((key) => a.context[key] === b.context[key])
  );
}
