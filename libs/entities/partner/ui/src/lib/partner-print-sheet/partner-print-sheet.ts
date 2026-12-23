import { Component, input } from '@angular/core';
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

import { PartnerLabel } from '../partner-label/partner-label';
import { PartnerTitlePipe } from '../partner-title-pipe';

/** One partner on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-partner-print-sheet',
  imports: [
    DatePipe,
    MoneyPipe,
    NumberPipe,
    PartnerLabel,
    PartnerTitlePipe,
    TextPipe,
  ],
  templateUrl: './partner-print-sheet.html',
  styleUrl: './partner-print-sheet.scss',
})
export class PartnerPrintSheet {
  readonly partner = input.required<Partner>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly PARTNER_KIND_OPTIONS = PARTNER_KIND_OPTIONS;
  protected readonly PARTNER_LEVEL_OPTIONS = PARTNER_LEVEL_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
