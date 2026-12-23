import { InjectionToken, Provider, inject } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { PageContext } from './widget-definition';

/** What a widget was placed with. It never changes: a new placement is a new widget. */
export interface PlacedWidget<O extends object = Options> {
  /** Its name in the registry. */
  readonly name?: string;
  readonly design: string | undefined;
  readonly options: Partial<O>;
  readonly context: PageContext;
  /** What a tab or a title around it says already, so it leaves out its own heading. */
  readonly label?: string;
}

const PLACED_WIDGET = new InjectionToken<PlacedWidget>('PlacedWidget');

/** For the widget itself. Available from the start, so it can load its data at once. */
export function injectWidget<O extends object = Options>(): PlacedWidget<O> {
  return inject(PLACED_WIDGET) as PlacedWidget<O>;
}

/** For whoever places the widget, and for tests. */
export function provideWidget(placed: Partial<PlacedWidget>): Provider {
  return {
    provide: PLACED_WIDGET,
    useValue: { design: undefined, options: {}, context: {}, ...placed },
  };
}
