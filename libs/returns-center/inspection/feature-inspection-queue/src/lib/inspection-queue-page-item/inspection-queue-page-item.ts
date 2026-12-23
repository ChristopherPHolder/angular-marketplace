import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Task } from '@marketplace/entities/task/model';
import { TaskTitlePipe } from '@marketplace/entities/task/ui';

/** Tells one of the tasks from the others. */
@Component({
  selector: 'returns-center-inspection-queue-page-item',
  imports: [Icon, MarketLink, TaskTitlePipe],
  template: `<span class="mark"><ds-icon name="check" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'returns-center/inspection/inspection-result/' + task().id
        "
        >{{ task() | taskTitle }}</a
      >
      <small>
        @if (task().assigneeId) {
          <span>{{ task().assigneeName }}</span>
        }
        <span>{{ task().createdByName }}</span>
      </small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
  `,
})
export class InspectionQueuePageItem {
  readonly task = input.required<Task>();
}
