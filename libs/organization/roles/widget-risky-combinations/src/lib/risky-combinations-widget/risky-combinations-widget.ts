import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Accordion, AccordionItem } from '@marketplace/design-system/accordion';
import {
  RiskyCombinationsOptions,
  readRiskyCombinationsOptions,
} from '../risky-combinations-options';

/** Two permissions that should not meet in one person. */
@Component({
  selector: 'organization-risky-combinations-widget',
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
export class RiskyCombinationsWidget {
  private readonly widget = injectWidget<RiskyCombinationsOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readRiskyCombinationsOptions(
    this.widget.options,
  );
}
