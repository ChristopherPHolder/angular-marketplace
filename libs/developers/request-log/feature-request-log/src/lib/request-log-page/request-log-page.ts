import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { ListFilter } from '@marketplace/core/tables/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RequestLogStore } from '@marketplace/developers/request-log/data-access';
import { API_REQUEST_METHOD_OPTIONS } from '@marketplace/entities/api-request/model';
import { ApiRequestWays } from '@marketplace/entities/api-request/ui';
import { RequestLogPageTable } from '../request-log-page-table/request-log-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-at', label: 'Newest first' },
  { value: 'at', label: 'Oldest first' },
  { value: '-statusCode', label: 'Answer: highest first' },
  { value: '-milliseconds', label: 'Took: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'method', label: 'Method', options: API_REQUEST_METHOD_OPTIONS },
];

/** Every call of the last days, with its answer and how long it took. */
@Component({
  selector: 'developers-request-log-page',
  imports: [
    ApiRequestWays,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    RequestLogPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './request-log-page.html',
})
export class RequestLogPage {
  private readonly store = inject(RequestLogStore);

  protected readonly address = injectListAddress({
    sort: '-at',
    filters: ['method'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Request log',
      description:
        'Every call of the last days, with its answer and how long it took.',
      isPrivate: true,
    }));
  }
}
