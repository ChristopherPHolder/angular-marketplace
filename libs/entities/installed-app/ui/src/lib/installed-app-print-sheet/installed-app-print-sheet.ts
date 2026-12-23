import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { InstalledApp } from '@marketplace/entities/installed-app/model';

import { InstalledAppLabel } from '../installed-app-label/installed-app-label';
import { InstalledAppTitlePipe } from '../installed-app-title-pipe';

/** One installed app on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-installed-app-print-sheet',
  imports: [
    DatePipe,
    InstalledAppLabel,
    InstalledAppTitlePipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './installed-app-print-sheet.html',
  styleUrl: './installed-app-print-sheet.scss',
})
export class InstalledAppPrintSheet {
  readonly installedApp = input.required<InstalledApp>();

  protected print(): void {
    globalThis.print?.();
  }
}
