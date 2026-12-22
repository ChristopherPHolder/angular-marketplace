import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  INSTALLED_APP_STATUSES,
  InstalledApp,
  installedAppOption,
} from '@marketplace/entities/installed-app/model';

/** Where it stands, in a word and a color: active, asks for more, paused, removed. */
@Component({
  selector: 'entity-installed-app-label',
  imports: [Badge, TextPipe],
  templateUrl: './installed-app-label.html',
  styleUrl: './installed-app-label.scss',
})
export class InstalledAppLabel {
  readonly installedApp = input.required<InstalledApp>();

  protected readonly status = computed(() =>
    installedAppOption(INSTALLED_APP_STATUSES, this.installedApp().status),
  );
}
