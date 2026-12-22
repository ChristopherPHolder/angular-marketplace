import { Component, input } from '@angular/core';
import { HeroesDayPipe } from '@marketplace/blocks/heroes/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideTitlePipe } from '@marketplace/entities/guide/ui';
import { EventHeroOptions } from '../event-hero-options';

/** A printed poster with an enormous day, torn from the calendar. */
@Component({
  selector: 'blocks-event-hero-poster',
  imports: [
    GuideTitlePipe,
    HeroesDayPipe,
    Icon,
    MarketLink,
    MediaImage,
    TextPipe,
  ],
  templateUrl: './event-hero-poster.html',
  styleUrl: './event-hero-poster.scss',
})
export class EventHeroPoster {
  readonly options = input.required<EventHeroOptions>();
  readonly events = input.required<readonly Guide[]>();
}
