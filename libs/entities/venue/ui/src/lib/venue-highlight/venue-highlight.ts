import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Venue } from '@marketplace/entities/venue/model';

/** What people look for in a hall. Every larger view has it in it. */
@Component({
  selector: 'entity-venue-highlight',
  imports: [Icon, TextPipe],
  templateUrl: './venue-highlight.html',
  styleUrl: './venue-highlight.scss',
})
export class VenueHighlight {
  readonly venue = input.required<Venue>();
}
