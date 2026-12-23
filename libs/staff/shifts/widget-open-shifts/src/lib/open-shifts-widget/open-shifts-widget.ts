import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ShiftRow } from '@marketplace/entities/shift/ui';
import { ShiftsStore } from '@marketplace/staff/shifts/data-access';
import {
  OpenShiftsOptions,
  readOpenShiftsOptions,
} from '../open-shifts-options';

/** Shifts nobody has taken yet. */
@Component({
  selector: 'staff-open-shifts-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    ShiftRow,
    TextPipe,
  ],
  templateUrl: './open-shifts-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((shifts.hasValue() && !shifts.value().items.length))`,
  },
})
export class OpenShiftsWidget {
  private readonly widget = injectWidget<OpenShiftsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ShiftsStore);
  protected readonly options = readOpenShiftsOptions(this.widget.options);
  protected readonly shifts = this.store.list(() => ({
    sort: 'startsAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
