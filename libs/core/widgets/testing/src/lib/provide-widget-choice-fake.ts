import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { WidgetPlacement } from '@marketplace/core/configuration/util';
import { WidgetChoice } from '@marketplace/core/widgets/data-access';

/** Somebody who always chooses this widget, or never any. */
export function provideWidgetChoiceFake(
  placement?: WidgetPlacement,
): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: WidgetChoice,
      useValue: {
        isThere: () => true,
        ask: async () => placement,
      } satisfies Pick<WidgetChoice, 'isThere' | 'ask'>,
    },
  ]);
}
