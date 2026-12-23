import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { InstalledApp } from '@marketplace/entities/installed-app/model';

import { InstalledAppTitlePipe } from '../installed-app-title-pipe';

/** All installed apps as one table for paper, with sums below. */
@Component({
  selector: 'entity-installed-app-list-sheet',
  imports: [DatePipe, InstalledAppTitlePipe, NumberPipe, TextPipe],
  templateUrl: './installed-app-list-sheet.html',
  styleUrl: './installed-app-list-sheet.scss',
})
export class InstalledAppListSheet {
  readonly installedApps = input.required<readonly InstalledApp[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.installedApps();
    return {
      version: all.reduce((total, one) => total + (one.version ?? 0), 0),
      requests: all.reduce((total, one) => total + (one.requests ?? 0), 0),
    };
  });

  protected print(): void {
    globalThis.print?.();
  }
}
