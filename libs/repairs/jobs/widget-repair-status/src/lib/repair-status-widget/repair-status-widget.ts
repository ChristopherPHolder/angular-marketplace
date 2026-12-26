import { Component, inject } from '@angular/core';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { JobsStore } from '@marketplace/repairs/jobs/data-access';
import {
  RepairStatusOptions,
  readRepairStatusOptions,
} from '../repair-status-options';
import { RepairStatusView } from '../repair-status-view/repair-status-view';

/** The newest repair, and how far it is. */
@Component({
  selector: 'repairs-repair-status-widget',
  imports: [RepairStatusView, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="repairs"
      [heading]="label ? '' : options.title"
      [isEmpty]="repairs.hasValue() && !repairs.value().items.length"
      empty="There is no repair at the moment"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the repairs"
      like="card"
    >
      <ng-template>
        <repairs-repair-status-view [one]="repairs.value()!.items[0]" />
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class RepairStatusWidget {
  private readonly widget = injectWidget<RepairStatusOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(JobsStore);
  protected readonly options = readRepairStatusOptions(this.widget.options);
  protected readonly repairs = this.store.list(() => ({
    sort: '-receivedAt',
    pageSize: 1,
  }));
}
