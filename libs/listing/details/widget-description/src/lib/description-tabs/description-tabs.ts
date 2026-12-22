import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Tab, Tabs } from '@marketplace/design-system/tabs';
import { DescriptionOptions } from '../description-options';

/** Beside what the market says about delivery and returns. */
@Component({
  selector: 'listing-description-tabs',
  imports: [Tab, Tabs, TextPipe],
  template: `<ds-tabs [label]="options().title | text">
    <ds-tab value="description" [label]="'Description' | text">
      @for (paragraph of paragraphs(); track $index) {
        <p>{{ paragraph }}</p>
      }
    </ds-tab>
    @if (options().delivery) {
      <ds-tab value="delivery" [label]="'Delivery' | text"
        ><p>{{ options().delivery | text }}</p></ds-tab
      >
    }
    @if (options().returns) {
      <ds-tab value="returns" [label]="'Returns' | text"
        ><p>{{ options().returns | text }}</p></ds-tab
      >
    }
  </ds-tabs>`,
  styles: `
    p {
      max-inline-size: 65ch;
      margin: 0 0 calc(var(--space) * 3);
      line-height: 1.6;
      text-wrap: pretty;
      overflow-wrap: anywhere;
    }
  `,
})
export class DescriptionTabs {
  readonly options = input.required<DescriptionOptions>();
  readonly description = input.required<string>();

  protected readonly paragraphs = computed(() =>
    this.description().split(/\n+/).filter(Boolean),
  );
}
