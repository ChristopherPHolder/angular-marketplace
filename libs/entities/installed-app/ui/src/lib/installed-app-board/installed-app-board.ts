import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  INSTALLED_APP_STATUSES,
  InstalledApp,
} from '@marketplace/entities/installed-app/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { InstalledAppTitlePipe } from '../installed-app-title-pipe';

/** Installed apps in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-installed-app-board',
  imports: [DatePipe, InstalledAppTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './installed-app-board.html',
  styleUrl: './installed-app-board.scss',
})
export class InstalledAppBoard {
  readonly installedApps = input.required<readonly InstalledApp[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    INSTALLED_APP_STATUSES.map((status) => {
      const all = this.installedApps().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.version ?? 0), 0),
      };
    }),
  );
}
