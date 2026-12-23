import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  VenueEvent,
  venueEventTitle,
} from '@marketplace/entities/venue-event/model';
import {
  VenueEventHighlight,
  VenueEventInspector,
  VenueEventLabel,
  VenueEventTile,
  VenueEventTitlePipe,
} from '@marketplace/entities/venue-event/ui';
import { SpeakersStore } from '@marketplace/venues/speakers/data-access';
import { SpeakerPageFacts } from '../speaker-page-facts/speaker-page-facts';
import { SpeakerPageStory } from '../speaker-page-story/speaker-page-story';

/** What they talk about, when they arrive and what they need. */
@Component({
  selector: 'venues-speaker-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    PageLayout,
    RecordHeading,
    Slot,
    SpeakerPageFacts,
    SpeakerPageStory,
    TextPipe,
    VenueEventHighlight,
    VenueEventInspector,
    VenueEventLabel,
    VenueEventTile,
    VenueEventTitlePipe,
  ],
  templateUrl: './speaker-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class SpeakerPage {
  private readonly store = inject(SpeakersStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('venues.speakers.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly venueEvent = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const venueEvent = this.venueEvent.hasValue()
      ? this.venueEvent.value()
      : undefined;
    return [
      { label: 'Doors open', at: venueEvent?.doorsAt },
      { label: 'Starts', at: venueEvent?.startsAt },
      { label: 'Ends', at: venueEvent?.endsAt },
    ];
  });

  constructor() {
    describePage(() => {
      const venueEvent = this.venueEvent.hasValue()
        ? this.venueEvent.value()
        : undefined;
      return {
        title: venueEvent ? venueEventTitle(venueEvent) : 'Speaker',
        description: venueEvent?.description,
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<VenueEvent>): Promise<void> {
    const venueEvent = this.venueEvent.value();
    if (!venueEvent) return;
    await this.saving.run(async () =>
      this.venueEvent.set(await this.store.change(venueEvent.id, changes)),
    );
  }
}
