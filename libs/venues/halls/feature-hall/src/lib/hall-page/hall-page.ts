import { Component, computed, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { KindLabel } from '@marketplace/core/kinds/ui';
import { choiceIn } from '@marketplace/core/kinds/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe, TimePipe } from '@marketplace/core/localization/ui';
import { Modules } from '@marketplace/core/modules/util';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { VENUE_EVENT_KIND } from '@marketplace/entities/venue-event/model';
import {
  VENUE_KIND,
  VENUE_KIND_OPTIONS,
} from '@marketplace/entities/venue/model';
import { HallsStore } from '@marketplace/venues/halls/data-access';
import { HallFacts } from '../hall-facts/hall-facts';
import { HallLook } from '../hall-look/hall-look';
import { HallStatus } from '../hall-status/hall-status';

/** One hall: its plan, the view from every seat, what is on, and what is worth knowing. */
@Component({
  selector: 'venues-hall-page',
  imports: [
    Button,
    EmptyState,
    HallFacts,
    HallLook,
    HallStatus,
    Icon,
    KindLabel,
    LoadFailure,
    MarketLink,
    PageHeading,
    PageLayout,
    Skeleton,
    Slot,
    TextPipe,
    TimePipe,
  ],
  templateUrl: './hall-page.html',
  styleUrl: './hall-page.scss',
})
export class HallPage {
  protected readonly venueEventKind = VENUE_EVENT_KIND;
  protected readonly venueKind = VENUE_KIND;
  protected readonly id = injectRouteId();
  private readonly store = inject(HallsStore);
  private readonly permissions = inject(Permissions);
  private readonly modules = inject(Modules);

  protected readonly hall = this.store.one(this.id);
  protected readonly events = this.store.eventsIn(this.id);
  protected readonly canManage = computed(() =>
    this.permissions.can('venues.halls.manage'),
  );
  /** Not every market runs its events here. */
  protected readonly hasEventPages = computed(() =>
    this.modules.isOn('venues/events'),
  );
  protected readonly kind = computed(() =>
    this.hall.hasValue()
      ? choiceIn(VENUE_KIND_OPTIONS, this.hall.value().kind).label
      : '',
  );

  constructor() {
    describePage(() => ({
      title: this.hall.hasValue() ? this.hall.value().name : 'Hall',
      description: 'The plan, the way in, and what is worth knowing.',
      isPrivate: true,
    }));
  }
}
