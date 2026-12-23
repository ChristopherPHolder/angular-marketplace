import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Timeline, TimelineItem } from '@marketplace/design-system/timeline';
import {
  SupplierConcentrationOptions,
  readSupplierConcentrationOptions,
} from '../supplier-concentration-options';

/** When a category depends on too few suppliers. */
@Component({
  selector: 'sourcing-supplier-concentration-widget',
  imports: [TextPipe, Timeline, TimelineItem],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    <ds-timeline [label]="options.title | text" orientation="horizontal">
      @for (step of options.steps; track $index) {
        <ds-timeline-item state="upcoming" [heading]="step.title | text">
          <b slot="icon">{{ $index + 1 }}</b>
          {{ step.text | text }}
        </ds-timeline-item>
      }
    </ds-timeline>`,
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
    b {
      color: var(--color-primary);
      font-size: 0.875rem;
    }
  `,
})
export class SupplierConcentrationWidget {
  private readonly widget = injectWidget<SupplierConcentrationOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readSupplierConcentrationOptions(
    this.widget.options,
  );
}
