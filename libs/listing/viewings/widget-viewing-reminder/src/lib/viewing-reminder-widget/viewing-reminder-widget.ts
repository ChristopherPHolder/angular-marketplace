import { Component, inject } from '@angular/core';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { ViewingsStore } from '@marketplace/listing/viewings/data-access';
import {
  ViewingReminderOptions,
  readViewingReminderOptions,
} from '../viewing-reminder-options';
import { ViewingReminderView } from '../viewing-reminder-view/viewing-reminder-view';

/** Somebody’s next viewing: when, where and what to bring. */
@Component({
  selector: 'listing-viewing-reminder-widget',
  imports: [ViewingReminderView, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="bookings"
      [heading]="label ? '' : options.title"
      [isEmpty]="bookings.hasValue() && !bookings.value().items.length"
      empty="You have no viewings coming up"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the bookings"
      like="card"
    >
      <ng-template>
        <listing-viewing-reminder-view [one]="bookings.value()!.items[0]" />
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class ViewingReminderWidget {
  private readonly widget = injectWidget<ViewingReminderOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ViewingsStore);
  protected readonly options = readViewingReminderOptions(this.widget.options);
  protected readonly bookings = this.store.list(() => ({
    sort: 'startsAt',
    filters: { kind: 'viewing' },
    pageSize: 1,
  }));
}
