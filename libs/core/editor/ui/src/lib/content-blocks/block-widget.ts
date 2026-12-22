import { Component, inject, input, resource } from '@angular/core';
import { WidgetPlacement } from '@marketplace/core/configuration/util';
import { WidgetHost } from '@marketplace/core/widgets/ui';
import { WidgetRegistry } from '@marketplace/core/widgets/util';

/**
 * A widget in the middle of a text. It is loaded once the text names it, and
 * one that is switched off in this market leaves no gap.
 */
@Component({
  selector: 'core-block-widget',
  imports: [WidgetHost],
  template: `@if (loaded.hasValue()) {
    <core-widget-host [placement]="loaded.value()" />
  }`,
  styles: `
    :host {
      display: block;
    }
    :host(:empty) {
      display: none;
    }
  `,
})
export class BlockWidget {
  readonly placement = input.required<WidgetPlacement>();

  private readonly registry = inject(WidgetRegistry);
  protected readonly loaded = resource({
    params: this.placement,
    loader: async ({ params }) => {
      await this.registry.preload([params.widget]);
      return params;
    },
  });
}
