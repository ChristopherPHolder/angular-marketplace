import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BoardsStore } from '@marketplace/projects/boards/data-access';
import { CycleTimeOptions, readCycleTimeOptions } from '../cycle-time-options';

/** What the groups are called. */
const CYCLE_TIME_GROUPS: Readonly<Record<string, string>> = {
  open: 'Open',
  doing: 'In progress',
  waiting: 'Waiting',
  done: 'Done',
  cancelled: 'Cancelled',
};

/** How many cards sit in each state. */
@Component({
  selector: 'projects-cycle-time-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (tasks.hasValue()) {
      @if (!tasks.value().items.length) {
        <ds-empty-state [heading]="'The board is empty' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="State"
          valueLabel="Cards"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (tasks.error()) {
      <core-error-message
        message="We couldn’t load the tasks"
        (retry)="tasks.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((tasks.hasValue() && !tasks.value().items.length))`,
  },
})
export class CycleTimeWidget {
  private readonly widget = injectWidget<CycleTimeOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BoardsStore);
  private readonly texts = inject(Texts);
  protected readonly options = readCycleTimeOptions(this.widget.options);
  protected readonly tasks = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.tasks.hasValue()
      ? (this.tasks.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(CYCLE_TIME_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
