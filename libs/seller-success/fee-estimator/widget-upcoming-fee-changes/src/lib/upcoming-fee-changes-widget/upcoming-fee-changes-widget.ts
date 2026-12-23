import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Accordion, AccordionItem } from '@marketplace/design-system/accordion';
import {
  UpcomingFeeChangesOptions,
  readUpcomingFeeChangesOptions,
} from '../upcoming-fee-changes-options';

/** What is different from next month. */
@Component({
  selector: 'seller-success-upcoming-fee-changes-widget',
  imports: [Accordion, AccordionItem, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    <ds-accordion single>
      @for (topic of options.topics; track $index) {
        <ds-accordion-item [heading]="topic.title | text" [open]="$first">
          <p>{{ topic.text | text }}</p>
        </ds-accordion-item>
      }
    </ds-accordion>`,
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
    p {
      margin: 0;
      text-wrap: pretty;
    }
  `,
})
export class UpcomingFeeChangesWidget {
  private readonly widget = injectWidget<UpcomingFeeChangesOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readUpcomingFeeChangesOptions(
    this.widget.options,
  );
}
