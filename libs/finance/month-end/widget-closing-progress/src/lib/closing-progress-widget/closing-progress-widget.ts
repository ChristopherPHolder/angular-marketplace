import { Component, inject } from '@angular/core';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { MonthEndStore } from '@marketplace/finance/month-end/data-access';
import {
  ClosingProgressOptions,
  readClosingProgressOptions,
} from '../closing-progress-options';
import { ClosingProgressView } from '../closing-progress-view/closing-progress-view';

/** The check of the month that is being done. */
@Component({
  selector: 'finance-closing-progress-widget',
  imports: [ClosingProgressView, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="tasks"
      [heading]="label ? '' : options.title"
      [isEmpty]="tasks.hasValue() && !tasks.value().items.length"
      empty="Nothing is being checked"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the tasks"
      like="card"
    >
      <ng-template>
        <finance-closing-progress-view [one]="tasks.value()!.items[0]" />
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class ClosingProgressWidget {
  private readonly widget = injectWidget<ClosingProgressOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(MonthEndStore);
  protected readonly options = readClosingProgressOptions(this.widget.options);
  protected readonly tasks = this.store.list(() => ({
    sort: 'dueAt',
    filters: { kind: 'check' },
    pageSize: 1,
  }));
}
