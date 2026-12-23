import { Component, input, model } from '@angular/core';
import {
  ChoicePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import {
  API_REQUEST_METHOD_OPTIONS,
  ApiRequest,
} from '@marketplace/entities/api-request/model';
import { RequestLogPageItem } from '../request-log-page-item/request-log-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'developers-request-log-page-table',
  imports: [
    ChoicePipe,
    NumberPipe,
    RequestLogPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './request-log-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class RequestLogPageTable {
  readonly items = input.required<readonly ApiRequest[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly methodOptions = API_REQUEST_METHOD_OPTIONS;
}
