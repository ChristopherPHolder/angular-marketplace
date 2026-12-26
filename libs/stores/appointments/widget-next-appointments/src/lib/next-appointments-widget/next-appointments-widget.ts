import { Component, inject } from '@angular/core';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { AppointmentsStore } from '@marketplace/stores/appointments/data-access';
import {
  NextAppointmentsOptions,
  readNextAppointmentsOptions,
} from '../next-appointments-options';
import { NextAppointmentsView } from '../next-appointments-view/next-appointments-view';

/** The next person who has an appointment. */
@Component({
  selector: 'stores-next-appointments-widget',
  imports: [NextAppointmentsView, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="bookings"
      [heading]="label ? '' : options.title"
      [isEmpty]="bookings.hasValue() && !bookings.value().items.length"
      empty="Nobody has an appointment"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the bookings"
      like="card"
    >
      <ng-template>
        <stores-next-appointments-view [one]="bookings.value()!.items[0]" />
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class NextAppointmentsWidget {
  private readonly widget = injectWidget<NextAppointmentsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AppointmentsStore);
  protected readonly options = readNextAppointmentsOptions(this.widget.options);
  protected readonly bookings = this.store.list(() => ({
    sort: 'startsAt',
    filters: { kind: 'appointment' },
    pageSize: 1,
  }));
}
