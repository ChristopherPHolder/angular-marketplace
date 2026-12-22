import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { App } from '@marketplace/entities/app/model';

/** What people look for in an app. Every larger view has it in it. */
@Component({
  selector: 'entity-app-highlight',
  imports: [Icon, NumberPipe, TextPipe],
  templateUrl: './app-highlight.html',
  styleUrl: './app-highlight.scss',
})
export class AppHighlight {
  readonly app = input.required<App>();
}
