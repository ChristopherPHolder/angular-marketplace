import { Component, input } from '@angular/core';
import { DatePipe, NumberPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Guide } from '@marketplace/entities/guide/model';

/** What people look for in a guide. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-guide-highlight',
  imports: [DatePipe, Icon, NumberPipe],
  templateUrl: './guide-highlight.html',
  styleUrl: './guide-highlight.scss',
})
export class GuideHighlight {
  readonly guide = input.required<Guide>();
}
