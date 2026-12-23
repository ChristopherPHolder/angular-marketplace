import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Bidder } from '@marketplace/entities/bidder/model';

/** What people look for in a bidder. Every larger view has it in it. */
@Component({
  selector: 'entity-bidder-highlight',
  imports: [Icon, TextPipe],
  templateUrl: './bidder-highlight.html',
  styleUrl: './bidder-highlight.scss',
})
export class BidderHighlight {
  readonly bidder = input.required<Bidder>();
}
