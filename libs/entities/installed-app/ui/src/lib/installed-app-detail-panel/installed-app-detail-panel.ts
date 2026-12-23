import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { InstalledApp } from '@marketplace/entities/installed-app/model';

import { InstalledAppTitlePipe } from '../installed-app-title-pipe';

/** Everything about one installed app beside a list, in groups that fold. */
@Component({
  selector: 'entity-installed-app-detail-panel',
  imports: [DatePipe, InstalledAppTitlePipe, NumberPipe, TextPipe],
  templateUrl: './installed-app-detail-panel.html',
  styleUrl: './installed-app-detail-panel.scss',
})
export class InstalledAppDetailPanel {
  readonly installedApp = input.required<InstalledApp>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.installedApp().id);
    this.copied.set(true);
  }
}
