import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon, IconName } from '@marketplace/design-system/icon';
import { WaitingKind, WaitingTask } from '@marketplace/orders/overview/util';

interface Look {
  readonly icon: IconName;
  readonly name: string;
  readonly tone: 'danger' | 'warning' | 'primary';
}

const LOOKS: Readonly<Record<WaitingKind, Look>> = {
  'answer-claim': {
    icon: 'message',
    name: 'Answer the seller',
    tone: 'danger',
  },
  'report-late': { icon: 'truck', name: 'It is late', tone: 'danger' },
  pay: { icon: 'credit-card', name: 'Pay for it', tone: 'warning' },
  'last-days-to-return': {
    icon: 'package',
    name: 'Last days to send it back',
    tone: 'warning',
  },
  'pick-up': { icon: 'store', name: 'Pick it up', tone: 'primary' },
};

/** What stands still until somebody does something, each a way there. */
@Component({
  selector: 'orders-waiting-list',
  imports: [DatePipe, Icon, MarketLink, TextPipe],
  template: `<ul>
    @for (task of tasks(); track task.id) {
      @let look = looks[task.kind];
      <li>
        <a [coreMarketLink]="task.path" [marketLinkParams]="task.params">
          <span class="sign" [attr.data-tone]="look.tone">
            <ds-icon [name]="look.icon" />
          </span>
          <span class="words">
            <strong>{{ look.name | text }}</strong>
            <span>{{ task.about }}</span>
            @if (task.until; as until) {
              <small>{{ 'Until {day}' | text: { day: (until | date) } }}</small>
            }
          </span>
          <ds-icon name="chevron-right" />
        </a>
      </li>
    }
  </ul>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li + li {
      border-block-start: 1px solid var(--color-border);
    }
    a {
      display: grid;
      grid-template-columns: auto 1fr auto;
      align-items: center;
      gap: calc(var(--space) * 3);
      min-block-size: 44px;
      padding-block: calc(var(--space) * 3);
      color: inherit;
      text-decoration: none;
    }
    a:hover strong {
      text-decoration: underline;
    }
    .sign {
      --tone: var(--color-primary);
      display: grid;
      place-items: center;
      inline-size: 2.5rem;
      aspect-ratio: 1;
      border-radius: 50%;
      color: var(--tone);
      background: color-mix(in srgb, var(--tone) 12%, transparent);
    }
    .sign[data-tone='danger'] {
      --tone: var(--color-danger);
    }
    .sign[data-tone='warning'] {
      --tone: var(--color-warning);
    }
    .words {
      display: grid;
      min-inline-size: 0;
      overflow-wrap: anywhere;
    }
    .words > span,
    small {
      color: var(--color-text-muted);
    }
  `,
})
export class WaitingList {
  readonly tasks = input.required<readonly WaitingTask[]>();

  protected readonly looks = LOOKS;
}
