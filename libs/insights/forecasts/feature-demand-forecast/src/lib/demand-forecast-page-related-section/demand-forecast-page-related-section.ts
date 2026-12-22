import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';

/** What to do about it. */
@Component({
  selector: 'insights-demand-forecast-page-related-section',
  imports: [Alert, TextPipe],
  template: ` <ds-alert>
    <strong>{{ 'How sure we are' | text }}</strong>
    {{
      'Quite sure for two weeks, a good guess for six. Weather and holidays are in it.'
        | text
    }}
  </ds-alert>`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
      margin-block-start: calc(var(--space) * 6);
    }
  `,
})
export class DemandForecastPageRelatedSection {}
