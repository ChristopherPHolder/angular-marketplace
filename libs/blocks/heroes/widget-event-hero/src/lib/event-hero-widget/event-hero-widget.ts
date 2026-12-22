import { Component, computed, inject } from '@angular/core';
import { HeroesStore } from '@marketplace/blocks/heroes/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { EventHeroCountdown } from '../event-hero-countdown/event-hero-countdown';
import { EventHeroLineUp } from '../event-hero-line-up/event-hero-line-up';
import { EventHeroOptions, readEventHeroOptions } from '../event-hero-options';
import { EventHeroPoster } from '../event-hero-poster/event-hero-poster';
import { EventHeroSkeleton } from '../event-hero-skeleton/event-hero-skeleton';

/**
 * What happens next, and when: the events of the market that are still to
 * come.
 */
@Component({
  selector: 'blocks-event-hero-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    EventHeroCountdown,
    EventHeroLineUp,
    EventHeroPoster,
    EventHeroSkeleton,
    TextPipe,
  ],
  templateUrl: './event-hero-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((guides.hasValue() && !coming().length))`,
  },
})
export class EventHeroWidget {
  private readonly widget = injectWidget<EventHeroOptions>();
  private readonly store = inject(HeroesStore);
  protected readonly design = this.widget.design ?? 'countdown';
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
