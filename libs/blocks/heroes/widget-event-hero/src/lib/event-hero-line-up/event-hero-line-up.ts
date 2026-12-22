import { Component, input } from '@angular/core';
import { HeroesDayPipe } from '@marketplace/blocks/heroes/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideTitlePipe } from '@marketplace/entities/guide/ui';
import { EventHeroOptions } from '../event-hero-options';

/**
 * A bill like the one of a festival: the next one largest, the others smaller
 * and smaller.
 */
@Component({
  selector: 'blocks-event-hero-line-up',
  imports: [GuideTitlePipe, HeroesDayPipe, Icon, MarketLink],
  templateUrl: './event-hero-line-up.html',
  styleUrl: './event-hero-line-up.scss',
})
export class EventHeroLineUp {
  readonly options = input.required<EventHeroOptions>();
  readonly events = input.required<readonly Guide[]>();
}
