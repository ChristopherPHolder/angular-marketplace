import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CLIENT_PACKAGE_OPTIONS,
  Client,
} from '@marketplace/entities/client/model';

import { ClientTitlePipe } from '../client-title-pipe';

/** Everything about one client beside a list, in groups that fold. */
@Component({
  selector: 'entity-client-detail-panel',
  imports: [ClientTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './client-detail-panel.html',
  styleUrl: './client-detail-panel.scss',
})
export class ClientDetailPanel {
  readonly client = input.required<Client>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CLIENT_PACKAGE_OPTIONS = CLIENT_PACKAGE_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.client().id);
    this.copied.set(true);
  }
}
