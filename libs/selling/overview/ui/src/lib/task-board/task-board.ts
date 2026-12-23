import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon, IconName } from '@marketplace/design-system/icon';
import {
  CountedTask,
  SellerTaskKind,
} from '@marketplace/selling/overview/util';

const ICONS: Readonly<Record<SellerTaskKind, IconName>> = {
  pack: 'package',
  return: 'returns',
  offer: 'tag',
  rejected: 'warning',
  'sold-out': 'store',
  draft: 'edit',
};

/** How many of what, large enough to see from the packing table. */
@Component({
  selector: 'selling-task-board',
  imports: [Icon, MarketLink, NumberPipe, TextPipe],
  template: `<ul>
    @for (task of tasks(); track task.kind) {
      <li>
        <a
          [class.urgent]="task.isUrgent"
          [coreMarketLink]="task.path"
          [marketLinkParams]="task.params ?? {}"
        >
          <span class="top">
            <strong>{{ task.count | number }}</strong>
            <ds-icon [name]="icons[task.kind]" [size]="24" />
          </span>
          <span class="label">{{ task.label | text }}</span>
          <small>{{ task.why | text }}</small>
        </a>
      </li>
    }
  </ul>`,
  styles: `
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 13rem), 1fr));
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    a {
      display: grid;
      align-content: start;
      gap: var(--space);
      block-size: 100%;
      padding: calc(var(--space) * 4);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
      color: inherit;
      text-decoration: none;
    }
    a:hover {
      border-color: var(--color-text-muted);
    }
    .urgent {
      border-inline-start: 4px solid var(--color-warning);
    }
    .top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      color: var(--color-text-muted);
    }
    strong {
      color: var(--color-text);
      font: 700 2rem / 1 var(--font-heading);
      font-variant-numeric: tabular-nums;
    }
    .label {
      font-weight: 600;
    }
    small {
      color: var(--color-text-muted);
    }
  `,
})
export class TaskBoard {
  readonly tasks = input.required<readonly CountedTask[]>();
  protected readonly icons = ICONS;
}
