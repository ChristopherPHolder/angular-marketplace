import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Season } from '@marketplace/entities/season/model';

/** What people look for in a season ticket. Every larger view has it in it. */
@Component({
  selector: 'entity-season-highlight',
  imports: [TextPipe],
  templateUrl: './season-highlight.html',
  styleUrl: './season-highlight.scss',
})
export class SeasonHighlight {
  readonly season = input.required<Season>();
}
