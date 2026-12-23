import { Component, input } from '@angular/core';
import { RewardVoucher } from '@marketplace/account/loyalty/util';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { CopyButton } from '@marketplace/design-system/copy-button';

/** The codes somebody got for points, to use at the checkout. */
@Component({
  selector: 'account-reward-vouchers',
  imports: [CopyButton, DatePipe, TextPipe],
  template: `<ul>
    @for (one of vouchers(); track one.code) {
      <li>
        <span>
          {{ one.name | text }}
          <small>{{ 'Taken on' | text }} {{ one.at | date }}</small>
        </span>
        <code>{{ one.code }}</code>
        <ds-copy-button
          [text]="one.code"
          [label]="'Copy' | text"
          [copiedLabel]="'Copied' | text"
          [failedLabel]="'Copy it by hand' | text"
        />
      </li>
    }
  </ul>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2) calc(var(--space) * 4);
      padding-block: calc(var(--space) * 3);
      border-block-end: 1px solid var(--color-border);
    }
    span {
      flex: 1 1 12rem;
    }
    small {
      display: block;
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
    code {
      font-size: 1.125rem;
      letter-spacing: 0.05em;
    }
  `,
})
export class RewardVouchers {
  readonly vouchers = input.required<readonly RewardVoucher[]>();
}
