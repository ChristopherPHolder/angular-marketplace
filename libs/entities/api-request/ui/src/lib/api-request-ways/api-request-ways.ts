import { Component, booleanAttribute, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { ApiRequest } from '@marketplace/entities/api-request/model';

import { ApiRequestMonth } from '../api-request-month/api-request-month';
import { ApiRequestTimeline } from '../api-request-timeline/api-request-timeline';
import { ApiRequestComparison } from '../api-request-comparison/api-request-comparison';
import { ApiRequestBreakdown } from '../api-request-breakdown/api-request-breakdown';
import { ApiRequestFigures } from '../api-request-figures/api-request-figures';
import { ApiRequestListSheet } from '../api-request-list-sheet/api-request-list-sheet';
import { ApiRequestBulk } from '../api-request-bulk/api-request-bulk';

/** The requests of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-api-request-ways',
  imports: [
    ApiRequestBreakdown,
    ApiRequestBulk,
    ApiRequestComparison,
    ApiRequestFigures,
    ApiRequestListSheet,
    ApiRequestMonth,
    ApiRequestTimeline,
    TextPipe,
  ],
  templateUrl: './api-request-ways.html',
  styleUrl: './api-request-ways.scss',
})
export class ApiRequestWays {
  readonly apiRequests = input.required<readonly ApiRequest[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });

  protected readonly way = signal('list');
}
