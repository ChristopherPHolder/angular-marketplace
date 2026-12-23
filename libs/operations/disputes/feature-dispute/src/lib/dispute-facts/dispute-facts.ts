import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Fact } from '@marketplace/operations/disputes/util';

const SPEAKS = {
  buyer: { label: 'For the buyer', tone: 'primary' },
  seller: { label: 'For the seller', tone: 'success' },
  nobody: { label: 'For neither', tone: 'neutral' },
} as const;

/** What we know ourselves, and whom it speaks for. */
@Component({
  selector: 'operations-dispute-facts',
  imports: [Badge, DatePipe, TextPipe],
  template: `<ul>
    @for (fact of facts(); track fact.id) {
      <li>
        <ds-badge size="small" [tone]="speaks[fact.speaksFor].tone">{{
          speaks[fact.speaksFor].label | text
        }}</ds-badge>
        <span>
          {{ fact.label | text: fact.values }}
          @if (fact.at; as at) {
            <time [attr.datetime]="at">({{ at | date }})</time>
          }
        </span>
      </li>
    } @empty {
      <li>{{ 'We know no more than what both of them say.' | text }}</li>
    }
  </ul>`,
  styles: `
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: var(--space) calc(var(--space) * 2);
    }
    time {
      color: var(--color-text-muted);
    }
  `,
})
export class DisputeFacts {
  readonly facts = input.required<readonly Fact[]>();
  protected readonly speaks = SPEAKS;
}
