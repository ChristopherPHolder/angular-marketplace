import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { APP_STATUSES, App, appOption } from '@marketplace/entities/app/model';

/** Where it stands, in a word and a color: draft, in review, in the store, sent back, taken out. */
@Component({
  selector: 'entity-app-label',
  imports: [Badge, TextPipe],
  templateUrl: './app-label.html',
  styleUrl: './app-label.scss',
})
export class AppLabel {
  readonly app = input.required<App>();

  protected readonly status = computed(() =>
    appOption(APP_STATUSES, this.app().status),
  );
}
