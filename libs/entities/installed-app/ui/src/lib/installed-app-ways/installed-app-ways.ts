import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { InstalledApp } from '@marketplace/entities/installed-app/model';

import { InstalledAppBoard } from '../installed-app-board/installed-app-board';
import { InstalledAppMonth } from '../installed-app-month/installed-app-month';
import { InstalledAppTimeline } from '../installed-app-timeline/installed-app-timeline';
import { InstalledAppComparison } from '../installed-app-comparison/installed-app-comparison';
import { InstalledAppBreakdown } from '../installed-app-breakdown/installed-app-breakdown';
import { InstalledAppFigures } from '../installed-app-figures/installed-app-figures';
import { InstalledAppListSheet } from '../installed-app-list-sheet/installed-app-list-sheet';
import { InstalledAppBulk } from '../installed-app-bulk/installed-app-bulk';

/** The installed apps of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-installed-app-ways',
  imports: [
    InstalledAppBoard,
    InstalledAppBreakdown,
    InstalledAppBulk,
    InstalledAppComparison,
    InstalledAppFigures,
    InstalledAppListSheet,
    InstalledAppMonth,
    InstalledAppTimeline,
    TextPipe,
  ],
  templateUrl: './installed-app-ways.html',
  styleUrl: './installed-app-ways.scss',
})
export class InstalledAppWays {
  readonly installedApps = input.required<readonly InstalledApp[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: InstalledApp['status'];
  }>();

  protected readonly way = signal('list');
}
