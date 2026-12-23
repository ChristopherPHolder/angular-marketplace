import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Chip, ChipGroup } from '@marketplace/design-system/chip';
import {
  QuickRepliesOptions,
  readQuickRepliesOptions,
} from '../quick-replies-options';

/** Answers sellers give often, ready to be taken. */
@Component({
  selector: 'communication-quick-replies-widget',
  imports: [Chip, ChipGroup, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    <ds-chip-group [label]="options.title | text">
      @for (tag of options.tags; track tag.name) {
        <ds-chip>{{ tag.name | text }}</ds-chip>
      }
    </ds-chip-group>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
})
export class QuickRepliesWidget {
  private readonly widget = injectWidget<QuickRepliesOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readQuickRepliesOptions(this.widget.options);
}
