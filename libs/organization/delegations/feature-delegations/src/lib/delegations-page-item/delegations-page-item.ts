import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { ApprovalRule } from '@marketplace/entities/approval-rule/model';
import { ApprovalRuleTitlePipe } from '@marketplace/entities/approval-rule/ui';

/** Tells one of the approval rules from the others. */
@Component({
  selector: 'organization-delegations-page-item',
  imports: [ApprovalRuleTitlePipe, Icon],
  template: `<span class="mark"><ds-icon name="shield" [size]="20" /></span>
    <div>
      <strong>{{ approvalRule() | approvalRuleTitle }}</strong>
      <small>
        @if (approvalRule().companyId) {
          <span>{{ approvalRule().companyName }}</span>
        }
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
    strong {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
  `,
})
export class DelegationsPageItem {
  readonly approvalRule = input.required<ApprovalRule>();
}
