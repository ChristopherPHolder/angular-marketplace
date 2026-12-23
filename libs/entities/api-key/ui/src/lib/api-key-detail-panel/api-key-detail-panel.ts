import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  API_KEY_MODE_OPTIONS,
  ApiKey,
} from '@marketplace/entities/api-key/model';

import { ApiKeyTitlePipe } from '../api-key-title-pipe';

/** Everything about one aPI key beside a list, in groups that fold. */
@Component({
  selector: 'entity-api-key-detail-panel',
  imports: [ApiKeyTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './api-key-detail-panel.html',
  styleUrl: './api-key-detail-panel.scss',
})
export class ApiKeyDetailPanel {
  readonly apiKey = input.required<ApiKey>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly API_KEY_MODE_OPTIONS = API_KEY_MODE_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.apiKey().id);
    this.copied.set(true);
  }
}
