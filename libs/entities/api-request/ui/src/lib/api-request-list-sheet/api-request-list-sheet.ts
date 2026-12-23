import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  API_REQUEST_METHOD_OPTIONS,
  ApiRequest,
} from '@marketplace/entities/api-request/model';

import { ApiRequestTitlePipe } from '../api-request-title-pipe';

/** All requests as one table for paper, with sums below. */
@Component({
  selector: 'entity-api-request-list-sheet',
  imports: [ApiRequestTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './api-request-list-sheet.html',
  styleUrl: './api-request-list-sheet.scss',
})
export class ApiRequestListSheet {
  readonly apiRequests = input.required<readonly ApiRequest[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.apiRequests();
    return {
      statusCode: all.reduce((total, one) => total + (one.statusCode ?? 0), 0),
      milliseconds: all.reduce(
        (total, one) => total + (one.milliseconds ?? 0),
        0,
      ),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly API_REQUEST_METHOD_OPTIONS = API_REQUEST_METHOD_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
