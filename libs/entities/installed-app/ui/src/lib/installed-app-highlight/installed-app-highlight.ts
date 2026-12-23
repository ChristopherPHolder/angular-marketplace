import { Component, input } from '@angular/core';

import { Badge } from '@marketplace/design-system/badge';
import { InstalledApp } from '@marketplace/entities/installed-app/model';

/** What people look for in an installed app. Every larger view has it in it. */
@Component({
  selector: 'entity-installed-app-highlight',
  imports: [Badge],
  templateUrl: './installed-app-highlight.html',
  styleUrl: './installed-app-highlight.scss',
})
export class InstalledAppHighlight {
  readonly installedApp = input.required<InstalledApp>();
}
