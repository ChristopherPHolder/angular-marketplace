import { Component, computed, input, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon, IconName } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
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
  'pay-lot': {
    icon: 'gavel',
    name: 'Pay for what you won',
    tone: 'warning',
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

/** Nobody does more than this at once, and there is more on the page. */
const FEW = 4;

/** What stands still until somebody does something, each a way there. */
@Component({
  selector: 'orders-waiting-list',
  imports: [Button, DatePipe, Icon, Image, MarketLink, TextPipe],
  template: `<ul>
      @for (task of shown(); track task.id) {
        @let look = looks[task.kind];
        <li>
          <a [coreMarketLink]="task.path" [marketLinkParams]="task.params">
            <span class="sign" [attr.data-tone]="look.tone">
              <ds-icon [name]="look.icon" />
            </span>
            <span class="words">
              <strong>{{ look.name | text }}</strong>
              <span>{{ task.about }}</span>
              @if (task.detail || task.until) {
                <small>
                  @if (task.detail) {
                    <span>{{ task.detail }}</span>
                  }
                  @if (task.until; as until) {
                    @if (isOver(until)) {
                      <span class="late">{{
                        'Late since {day}' | text: { day: (until | date) }
                      }}</span>
                    } @else {
                      <span>{{
                        'Until {day}' | text: { day: (until | date) }
                      }}</span>
                    }
                  }
                </small>
              }
            </span>
            @if (task.picture; as picture) {
              <ds-image
                ratio="1"
                alt=""
                [src]="picture.src"
                [fit]="picture.isCutOut ? 'contain' : 'cover'"
              />
            }
            <ds-icon name="chevron-right" />
          </a>
        </li>
      }
    </ul>
    @if (tasks().length > few) {
      <button
        type="button"
        dsButton
        variant="ghost"
        size="small"
        [attr.aria-expanded]="isOpen()"
        (click)="isOpen.set(!isOpen())"
      >
        {{
          (isOpen() ? 'Show less' : 'Show {count} more')
            | text: { count: tasks().length - few }
        }}
      </button>
    }`,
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
      grid-template-columns: auto 1fr auto auto;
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
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
    }
    .late {
      color: var(--color-danger);
    }
    ds-image {
      inline-size: 3rem;
    }
    a > ds-icon {
      grid-column: 4;
    }
    button {
      margin-block-start: calc(var(--space) * 2);
    }
  `,
})
export class WaitingList {
  readonly tasks = input.required<readonly WaitingTask[]>();

  protected readonly looks = LOOKS;
  protected readonly few = FEW;
  protected readonly isOpen = signal(false);
  protected readonly shown = computed(() =>
    this.isOpen() ? this.tasks() : this.tasks().slice(0, FEW),
  );

  protected isOver(until: string): boolean {
    return Date.parse(until) < Date.now();
  }
}
