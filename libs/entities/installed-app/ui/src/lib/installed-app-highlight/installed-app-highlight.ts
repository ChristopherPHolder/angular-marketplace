import { Component, input } from '@angular/core';

import { Badge } from '@marketplace/design-system/badge';
import { InstalledApp } from '@marketplace/entities/installed-app/model';

/** What people look for in an installed app. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-installed-app-highlight',
  imports: [Badge],
  templateUrl: './installed-app-highlight.html',
})
export class InstalledAppHighlight {
  readonly installedApp = input.required<InstalledApp>();
}
