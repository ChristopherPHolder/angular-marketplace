import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ResourcesStore } from '@marketplace/projects/resources/data-access';
import {
  FreeCapacityOptions,
  readFreeCapacityOptions,
} from '../free-capacity-options';

/** What the groups are called. */
const FREE_CAPACITY_GROUPS: Readonly<Record<string, string>> = {
  member: 'Member',
  seller: 'Seller',
  staff: 'Staff',
};

/** People counted by their role. */
@Component({
  selector: 'projects-free-capacity-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (users.hasValue()) {
      @if (!users.value().items.length) {
        <ds-empty-state [heading]="'There is nobody' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Role"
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
export class FreeCapacityWidget {
  private readonly widget = injectWidget<FreeCapacityOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ResourcesStore);
  private readonly texts = inject(Texts);
  protected readonly options = readFreeCapacityOptions(this.widget.options);
  protected readonly users = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.users.hasValue()
      ? (this.users.value()?.items ?? [])
      : []) {
      const key = String(one.role ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(FREE_CAPACITY_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
