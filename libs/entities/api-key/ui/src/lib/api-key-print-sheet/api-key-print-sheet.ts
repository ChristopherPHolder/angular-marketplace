import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  API_KEY_MODE_OPTIONS,
  ApiKey,
} from '@marketplace/entities/api-key/model';

import { ApiKeyLabel } from '../api-key-label/api-key-label';
import { ApiKeyTitlePipe } from '../api-key-title-pipe';

/** One aPI key on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-api-key-print-sheet',
  imports: [ApiKeyLabel, ApiKeyTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './api-key-print-sheet.html',
  styleUrl: './api-key-print-sheet.scss',
})
export class ApiKeyPrintSheet {
  readonly apiKey = input.required<ApiKey>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly API_KEY_MODE_OPTIONS = API_KEY_MODE_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
