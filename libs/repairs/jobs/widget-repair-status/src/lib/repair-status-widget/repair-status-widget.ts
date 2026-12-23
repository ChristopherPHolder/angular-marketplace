import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { JobsStore } from '@marketplace/repairs/jobs/data-access';
import {
  RepairStatusOptions,
  readRepairStatusOptions,
} from '../repair-status-options';
import { RepairStatusView } from '../repair-status-view/repair-status-view';

/** The newest repair, and how far it is. */
@Component({
  selector: 'repairs-repair-status-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, RepairStatusView, TextPipe],
  template: `@if (repairs.hasValue()) {
      @if (!repairs.value().items.length) {
        <ds-empty-state
          [heading]="'There is no repair at the moment' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <repairs-repair-status-view [one]="repairs.value().items[0]" />
      }
    } @else if (repairs.error()) {
      <core-error-message
        message="We couldn’t load the repairs"
        (retry)="repairs.reload()"
      />
    } @else {
      <ds-loading-state like="card" [label]="'Loading' | text" />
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
    '[hidden]': `options.whenEmpty === 'hide' && ((repairs.hasValue() && !repairs.value().items.length))`,
  },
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
