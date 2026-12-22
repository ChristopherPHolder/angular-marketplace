import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Card } from '@marketplace/design-system/card';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideSummary } from '@marketplace/entities/guide/ui';

/** The facts, beside the page or below it where there is little room. */
@Component({
  selector: 'discovery-guide-topic-page-summary',
  imports: [Card, GuideSummary, TextPipe],
  template: `<ds-card>
    <h2>{{ 'At a glance' | text }}</h2>
    <entity-guide-summary [guide]="guide()" />
  </ds-card>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font-family: var(--font-heading);
      font-size: 1.125rem;
    }
  `,
})
export class GuideTopicPageSummary {
  readonly guide = input.required<Guide>();
}
