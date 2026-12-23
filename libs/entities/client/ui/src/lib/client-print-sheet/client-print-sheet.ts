import { Component, input } from '@angular/core';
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

import { ClientLabel } from '../client-label/client-label';
import { ClientTitlePipe } from '../client-title-pipe';

/** One client on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-client-print-sheet',
  imports: [
    ClientLabel,
    ClientTitlePipe,
    DatePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './client-print-sheet.html',
  styleUrl: './client-print-sheet.scss',
})
export class ClientPrintSheet {
  readonly client = input.required<Client>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CLIENT_PACKAGE_OPTIONS = CLIENT_PACKAGE_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
