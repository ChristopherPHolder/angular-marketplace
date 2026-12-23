import { Component, computed, input } from '@angular/core';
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

import { AppTitlePipe } from '../app-title-pipe';

/** All apps as one table for paper, with sums below. */
@Component({
  selector: 'entity-app-list-sheet',
  imports: [AppTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './app-list-sheet.html',
  styleUrl: './app-list-sheet.scss',
})
export class AppListSheet {
  readonly apps = input.required<readonly App[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.apps();
    return {
      price: all.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      version: all.reduce((total, one) => total + (one.version ?? 0), 0),
      installs: all.reduce((total, one) => total + (one.installs ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () => this.apps().find((one) => one.price)?.price?.currency ?? 'EUR',
  );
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
