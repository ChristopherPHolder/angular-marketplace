import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { GoalRow } from '@marketplace/entities/goal/ui';
import { TargetsStore } from '@marketplace/reporting/targets/data-access';
import {
  NearlyThereOptions,
  readNearlyThereOptions,
} from '../nearly-there-options';

/** Targets that are close to done. */
@Component({
  selector: 'reporting-nearly-there-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    GoalRow,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './nearly-there-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((goals.hasValue() && !goals.value().items.length))`,
  },
})
export class NearlyThereWidget {
  private readonly widget = injectWidget<NearlyThereOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TargetsStore);
  protected readonly options = readNearlyThereOptions(this.widget.options);
  protected readonly goals = this.store.list(() => ({
    sort: '-current',
    filters: { status: 'on-track' },
    pageSize: 60,
  }));
  protected readonly shown = computed(() => {
    const all = this.goals.hasValue() ? (this.goals.value()?.items ?? []) : [];
    const fitting = all.filter(
      ({ current, target }) => current >= target * 0.8,
    );
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });
}
