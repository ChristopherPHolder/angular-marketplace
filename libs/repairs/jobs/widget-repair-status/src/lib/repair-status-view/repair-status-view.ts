import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import { Link } from '@marketplace/design-system/link';
import {
  REPAIR_STATUSES,
  Repair,
  RepairStatus,
} from '@marketplace/entities/repair/model';
import { RepairTitlePipe } from '@marketplace/entities/repair/ui';

/** What happens now, in words. */
const NEXT: Readonly<Partial<Record<RepairStatus, string>>> = {
  received: 'Somebody looks at it soon.',
  diagnosed: 'We know what is wrong. The repair comes next.',
  working: 'It is on the bench right now.',
  ready: 'Come and pick it up.',
};

/** Every state on its way, when it got there, and what happens next. */
@Component({
  selector: 'repairs-repair-status-view',
  imports: [Link, MarketLink, RepairTitlePipe, StatusWay, TextPipe],
  template: `<div class="head">
      <strong>{{ one() | repairTitle }}</strong>
      <a dsLink [coreMarketLink]="'repairs/jobs/repair/' + one().id">{{
        'See the repair' | text
      }}</a>
    </div>
    <core-status-way
      [status]="one().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (next(); as words) {
      <p>{{ words | text }}</p>
    } `,
  styles: `
    .head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: calc(var(--space) * 3);
      margin-block-end: calc(var(--space) * 3);
    }
    p {
      margin-block: calc(var(--space) * 3);
    }
  `,
})
export class RepairStatusView {
  readonly one = input.required<Repair>();

  protected readonly statuses = REPAIR_STATUSES;
  protected readonly way: readonly RepairStatus[] = [
    'received',
    'diagnosed',
    'working',
    'ready',
    'returned',
  ];
  protected readonly next = computed(() => NEXT[this.one().status]);
}
