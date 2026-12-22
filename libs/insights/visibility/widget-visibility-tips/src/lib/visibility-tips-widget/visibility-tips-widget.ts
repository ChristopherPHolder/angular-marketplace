import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Accordion, AccordionItem } from '@marketplace/design-system/accordion';
import {
  VisibilityTipsOptions,
  readVisibilityTipsOptions,
} from '../visibility-tips-options';

/** What makes a listing come up more often. */
@Component({
  selector: 'insights-visibility-tips-widget',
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
export class VisibilityTipsWidget {
  private readonly widget = injectWidget<VisibilityTipsOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readVisibilityTipsOptions(this.widget.options);
}
