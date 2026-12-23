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
import { Season, seasonTitle } from '@marketplace/entities/season/model';
import {
  SeasonCard,
  SeasonHighlight,
  SeasonInspector,
  SeasonLabel,
  SeasonTitlePipe,
} from '@marketplace/entities/season/ui';
import { SeasonsStore } from '@marketplace/venues/seasons/data-access';
import { SeasonTicketPageFacts } from '../season-ticket-page-facts/season-ticket-page-facts';
import { SeasonTicketPageStory } from '../season-ticket-page-story/season-ticket-page-story';

/** The evenings in it, and who holds one. */
@Component({
  selector: 'venues-season-ticket-page',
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
    SeasonCard,
    SeasonHighlight,
    SeasonInspector,
    SeasonLabel,
    SeasonTicketPageFacts,
    SeasonTicketPageStory,
    SeasonTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './season-ticket-page.html',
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
export class SeasonTicketPage {
  private readonly store = inject(SeasonsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('venues.seasons.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly season = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const season = this.season.hasValue() ? this.season.value() : undefined;
    return [
      { label: 'Sold from', at: season?.startsAt },
      { label: 'Sold until', at: season?.endsAt },
      { label: 'Keep your seat until', at: season?.keepSeatUntil },
    ];
  });

  constructor() {
    describePage(() => {
      const season = this.season.hasValue() ? this.season.value() : undefined;
      return {
        title: season ? seasonTitle(season) : 'Season ticket',
        description: season?.description,
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<Season>): Promise<void> {
    const season = this.season.value();
    if (!season) return;
    await this.saving.run(async () =>
      this.season.set(await this.store.change(season.id, changes)),
    );
  }
}
