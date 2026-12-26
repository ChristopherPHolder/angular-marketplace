import { Component, computed, inject } from '@angular/core';
import { HeroesStore } from '@marketplace/blocks/heroes/data-access';
import { HeroesDayPipe } from '@marketplace/blocks/heroes/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Icon } from '@marketplace/design-system/icon';
import { EventHeroOptions, readEventHeroOptions } from '../event-hero-options';

/**
 * What happens next, and when: the events of the market that are still to
 * come.
 */
@Component({
  selector: 'blocks-event-hero-widget',
  imports: [HeroesDayPipe, Icon, MarketLink, MediaImage, TextPipe, WidgetFrame],
  templateUrl: './event-hero-widget.html',
  styleUrl: './event-hero-widget.scss',
})
export class EventHeroWidget {
  private readonly widget = injectWidget<EventHeroOptions>();
  private readonly store = inject(HeroesStore);
  protected readonly options = readEventHeroOptions(this.widget.options);
  protected readonly guides = this.store.guides(() => ({
    filters: { status: 'published', kind: 'event' },
    sort: 'startsAt',
    pageSize: 50,
  }));
  /** What is over stays out, and what has no day yet too. */
  protected readonly coming = computed(() =>
    (this.guides.hasValue() ? this.guides.value().items : []).filter(
      ({ startsAt }) => startsAt && Date.parse(startsAt) > Date.now(),
    ),
  );
}
