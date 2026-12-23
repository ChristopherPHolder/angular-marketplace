import { Component, input, signal } from '@angular/core';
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

/** Everything about one app beside a list, in groups that fold. */
@Component({
  selector: 'entity-app-detail-panel',
  imports: [AppTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './app-detail-panel.html',
  styleUrl: './app-detail-panel.scss',
})
export class AppDetailPanel {
  readonly app = input.required<App>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly APP_CATEGORY_OPTIONS = APP_CATEGORY_OPTIONS;
  protected readonly APP_PRICING_OPTIONS = APP_PRICING_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.app().id);
    this.copied.set(true);
  }
}
