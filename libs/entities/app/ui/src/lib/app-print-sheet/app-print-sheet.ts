import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  APP_CATEGORY_OPTIONS,
  APP_PRICING_OPTIONS,
  App,
} from '@marketplace/entities/app/model';

import { AppLabel } from '../app-label/app-label';
import { AppTitlePipe } from '../app-title-pipe';

/** One app on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-app-print-sheet',
  imports: [AppLabel, AppTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './app-print-sheet.html',
  styleUrl: './app-print-sheet.scss',
})
export class AppPrintSheet {
  readonly app = input.required<App>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly APP_CATEGORY_OPTIONS = APP_CATEGORY_OPTIONS;
  protected readonly APP_PRICING_OPTIONS = APP_PRICING_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
