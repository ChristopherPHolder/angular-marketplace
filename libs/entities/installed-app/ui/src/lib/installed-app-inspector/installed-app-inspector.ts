import { Component, booleanAttribute, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { InstalledApp } from '@marketplace/entities/installed-app/model';

import { InstalledAppDetailPanel } from '../installed-app-detail-panel/installed-app-detail-panel';
import { InstalledAppPrintSheet } from '../installed-app-print-sheet/installed-app-print-sheet';
import { InstalledAppActivity } from '../installed-app-activity/installed-app-activity';
import { InstalledAppFlow } from '../installed-app-flow/installed-app-flow';

/** More ways to look at one installed app. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-installed-app-inspector',
  imports: [
    InstalledAppActivity,
    InstalledAppDetailPanel,
    InstalledAppFlow,
    InstalledAppPrintSheet,
    TextPipe,
  ],
  templateUrl: './installed-app-inspector.html',
  styleUrl: './installed-app-inspector.scss',
})
export class InstalledAppInspector {
  readonly installedApp = input.required<InstalledApp>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });

  protected readonly way = signal('');
}
