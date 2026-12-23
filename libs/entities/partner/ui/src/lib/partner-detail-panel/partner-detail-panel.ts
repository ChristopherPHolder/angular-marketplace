import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  PARTNER_KIND_OPTIONS,
  PARTNER_LEVEL_OPTIONS,
  Partner,
} from '@marketplace/entities/partner/model';

import { PartnerTitlePipe } from '../partner-title-pipe';

/** Everything about one partner beside a list, in groups that fold. */
@Component({
  selector: 'entity-partner-detail-panel',
  imports: [DatePipe, MoneyPipe, NumberPipe, PartnerTitlePipe, TextPipe],
  templateUrl: './partner-detail-panel.html',
  styleUrl: './partner-detail-panel.scss',
})
export class PartnerDetailPanel {
  readonly partner = input.required<Partner>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly PARTNER_KIND_OPTIONS = PARTNER_KIND_OPTIONS;
  protected readonly PARTNER_LEVEL_OPTIONS = PARTNER_LEVEL_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.partner().id);
    this.copied.set(true);
  }
}
