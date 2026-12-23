import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { GoalRow } from '@marketplace/entities/goal/ui';
import { InventoryTargetsStore } from '@marketplace/planning/inventory-targets/data-access';
import {
  TargetChangesOptions,
  readTargetChangesOptions,
} from '../target-changes-options';

/** Targets that are being watched. */
@Component({
  selector: 'planning-target-changes-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    GoalRow,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './target-changes-widget.html',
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
export class TargetChangesWidget {
  private readonly widget = injectWidget<TargetChangesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(InventoryTargetsStore);
  protected readonly options = readTargetChangesOptions(this.widget.options);
  protected readonly goals = this.store.list(() => ({
    sort: 'dueAt',
    filters: { status: 'at-risk' },
    pageSize: this.options.count,
  }));
}
