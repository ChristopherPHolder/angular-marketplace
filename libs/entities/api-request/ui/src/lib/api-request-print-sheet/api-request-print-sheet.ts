import { Component, input } from '@angular/core';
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

/** One request on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-api-request-print-sheet',
  imports: [ApiRequestTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './api-request-print-sheet.html',
  styleUrl: './api-request-print-sheet.scss',
})
export class ApiRequestPrintSheet {
  readonly apiRequest = input.required<ApiRequest>();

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
