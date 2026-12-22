import {
  Directive,
  Type,
  ViewContainerRef,
  effect,
  inject,
  input,
  inputBinding,
  output,
  outputBinding,
} from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';

/** Draws the form a widget brings, which has `options` and `optionsChange`. */
@Directive({ selector: 'ng-container[studioSettings]' })
export class SettingsOutlet {
  readonly studioSettings = input.required<Type<unknown>>();
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  constructor() {
    const container = inject(ViewContainerRef);
    effect((onCleanup) => {
      container.createComponent(this.studioSettings(), {
        bindings: [
          inputBinding('options', this.options),
          outputBinding<Options>('optionsChange', (options) =>
            this.optionsChange.emit(options),
          ),
        ],
      });
      onCleanup(() => container.clear());
    });
  }
}
