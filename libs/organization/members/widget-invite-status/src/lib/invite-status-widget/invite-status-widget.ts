import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MembersStore } from '@marketplace/organization/members/data-access';
import {
  InviteStatusOptions,
  readInviteStatusOptions,
} from '../invite-status-options';

/** What the groups are called. */
const INVITE_STATUS_GROUPS: Readonly<Record<string, string>> = {
  active: 'Active',
  invited: 'Invited',
  blocked: 'Blocked',
  closed: 'Closed',
};

/** How many are invited, active or blocked. */
@Component({
  selector: 'organization-invite-status-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (users.hasValue()) {
      @if (!users.value().items.length) {
        <ds-empty-state [heading]="'Nobody is invited' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="State"
          valueLabel="People"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (users.error()) {
      <core-error-message
        message="We couldn’t load the people"
        (retry)="users.reload()"
      />
    } @else {
      <ds-loading-state like="list" [label]="'Loading' | text" />
    }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((users.hasValue() && !users.value().items.length))`,
  },
})
export class InviteStatusWidget {
  private readonly widget = injectWidget<InviteStatusOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(MembersStore);
  private readonly texts = inject(Texts);
  protected readonly options = readInviteStatusOptions(this.widget.options);
  protected readonly users = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.users.hasValue()
      ? (this.users.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(INVITE_STATUS_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
