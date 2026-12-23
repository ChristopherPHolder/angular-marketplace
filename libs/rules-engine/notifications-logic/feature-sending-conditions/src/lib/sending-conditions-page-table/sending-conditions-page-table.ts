import { Component, input, model } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import {
  NOTIFICATION_TONE_OPTIONS,
  Notification,
} from '@marketplace/entities/notification/model';
import { NotificationLabel } from '@marketplace/entities/notification/ui';
import { SendingConditionsPageItem } from '../sending-conditions-page-item/sending-conditions-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'rules-engine-sending-conditions-page-table',
  imports: [
    ChoicePipe,
    DatePipe,
    NotificationLabel,
    SendingConditionsPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './sending-conditions-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class SendingConditionsPageTable {
  readonly items = input.required<readonly Notification[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly toneOptions = NOTIFICATION_TONE_OPTIONS;
}
