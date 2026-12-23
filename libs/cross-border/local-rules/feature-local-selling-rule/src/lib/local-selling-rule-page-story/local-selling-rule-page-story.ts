import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  POLICY_STATUSES,
  Policy,
  PolicyStatus,
} from '@marketplace/entities/policy/model';

const WAY: readonly PolicyStatus[] = [
  'draft',
  'review',
  'published',
  'retired',
];

/** What there is to know about this policy. */
@Component({
  selector: 'cross-border-local-selling-rule-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="policy().status"
      [statuses]="statuses"
      [way]="way"
    />
    <section>
      <h2>{{ 'In short' | text }}</h2>
      <p>{{ policy().summary }}</p>
    </section> `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class LocalSellingRulePageStory {
  readonly policy = input.required<Policy>();

  protected readonly statuses = POLICY_STATUSES;
  protected readonly way = WAY;
}
