import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { HomeStore } from '@marketplace/integrations/home/data-access';
import {
  SyncVolumeOptions,
  readSyncVolumeOptions,
} from '../sync-volume-options';

/** How many records each connection read. */
@Component({
  selector: 'integrations-sync-volume-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (syncRuns.hasValue()) {
      @if (!syncRuns.value().items.length) {
        <ds-empty-state
          [heading]="'Nothing was synchronised' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Connection"
          valueLabel="Records"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (syncRuns.error()) {
      <core-error-message
        message="We couldn’t load the sync runs"
        (retry)="syncRuns.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((syncRuns.hasValue() && !syncRuns.value().items.length))`,
  },
})
export class SyncVolumeWidget {
  private readonly widget = injectWidget<SyncVolumeOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readSyncVolumeOptions(this.widget.options);
  protected readonly syncRuns = this.store.syncRuns(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.syncRuns.hasValue()
      ? (this.syncRuns.value()?.items ?? [])
      : []) {
      const key = String(one.connectionName ?? '–');
      totals.set(key, (totals.get(key) ?? 0) + (one.read ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({ label: key, value }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
