import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Venue } from '@marketplace/entities/venue/model';

/** What people look for in a hall. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-venue-highlight',
  imports: [Icon, TextPipe],
  templateUrl: './venue-highlight.html',
})
export class VenueHighlight {
  readonly venue = input.required<Venue>();
}
