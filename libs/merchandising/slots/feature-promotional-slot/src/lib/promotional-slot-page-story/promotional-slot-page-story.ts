import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  PROMOTION_STATUSES,
  Promotion,
  PromotionStatus,
} from '@marketplace/entities/promotion/model';

const WAY: readonly PromotionStatus[] = ['draft', 'planned', 'active', 'ended'];

/** What there is to know about this promotion. */
@Component({
  selector: 'merchandising-promotional-slot-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="promotion().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (promotion().terms; as terms) {
      <section>
        <h2>{{ 'Terms' | text }}</h2>
        <p>{{ terms }}</p>
      </section>
    } `,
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
export class PromotionalSlotPageStory {
  readonly promotion = input.required<Promotion>();

  protected readonly statuses = PROMOTION_STATUSES;
  protected readonly way = WAY;
}
