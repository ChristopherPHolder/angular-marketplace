import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListEmpty, ListPages, ListToolbar } from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ApiRequestLoader } from '@marketplace/entities/api-request/data-access';
import {
  ApiRequestWays,
  ApiRequestRow,
} from '@marketplace/entities/api-request/ui';

/** Every record of this kind: requests. */
@Component({
  selector: 'records-api-requests-page',
  imports: [
    ApiRequestRow,
    ApiRequestWays,
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './api-requests-page.html',
  styleUrl: './api-requests-page.scss',
})
export class ApiRequestsPage {
  protected readonly address = injectListAddress({ sort: '-at', filters: [] });
  protected readonly list = inject(ApiRequestLoader).list(this.address.request);
  protected readonly orders = [{ value: '-at', label: 'Usual order' }];

  constructor() {
    describePage(() => ({
      title: 'Requests',
      description: 'Every record of this kind: requests.',
      isPrivate: true,
    }));
  }
}
