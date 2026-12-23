import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { App } from '@marketplace/entities/app/model';

import { AppBoard } from '../app-board/app-board';
import { AppMonth } from '../app-month/app-month';
import { AppTimeline } from '../app-timeline/app-timeline';
import { AppComparison } from '../app-comparison/app-comparison';
import { AppBreakdown } from '../app-breakdown/app-breakdown';
import { AppFigures } from '../app-figures/app-figures';
import { AppWall } from '../app-wall/app-wall';
import { AppListSheet } from '../app-list-sheet/app-list-sheet';
import { AppBulk } from '../app-bulk/app-bulk';

/** The apps of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-app-ways',
  imports: [
    AppBoard,
    AppBreakdown,
    AppBulk,
    AppComparison,
    AppFigures,
    AppListSheet,
    AppMonth,
    AppTimeline,
    AppWall,
    TextPipe,
  ],
  templateUrl: './app-ways.html',
  styleUrl: './app-ways.scss',
})
export class AppWays {
  readonly apps = input.required<readonly App[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: App['status'];
  }>();

  protected readonly way = signal('list');
}
