import { Component, input, signal } from '@angular/core';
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

/** Everything about one request beside a list, in groups that fold. */
@Component({
  selector: 'entity-api-request-detail-panel',
  imports: [ApiRequestTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './api-request-detail-panel.html',
  styleUrl: './api-request-detail-panel.scss',
})
export class ApiRequestDetailPanel {
  readonly apiRequest = input.required<ApiRequest>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly API_REQUEST_METHOD_OPTIONS = API_REQUEST_METHOD_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.apiRequest().id);
    this.copied.set(true);
  }
}
