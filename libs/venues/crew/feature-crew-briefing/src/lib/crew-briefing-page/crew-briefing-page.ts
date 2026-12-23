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
import { Shift, shiftTitle } from '@marketplace/entities/shift/model';
import {
  ShiftCard,
  ShiftHighlight,
  ShiftInspector,
  ShiftLabel,
  ShiftTitlePipe,
} from '@marketplace/entities/shift/ui';
import { CrewStore } from '@marketplace/venues/crew/data-access';
import { CrewBriefingPageFacts } from '../crew-briefing-page-facts/crew-briefing-page-facts';
import { CrewBriefingPageStory } from '../crew-briefing-page-story/crew-briefing-page-story';

/** What everybody has to know, from the first door to the last light. */
@Component({
  selector: 'venues-crew-briefing-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    CrewBriefingPageFacts,
    CrewBriefingPageStory,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    PageLayout,
    RecordHeading,
    ShiftCard,
    ShiftHighlight,
    ShiftInspector,
    ShiftLabel,
    ShiftTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './crew-briefing-page.html',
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
export class CrewBriefingPage {
  private readonly store = inject(CrewStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('venues.crew.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly shift = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const shift = this.shift.hasValue() ? this.shift.value() : undefined;
    return [
      { label: 'Starts', at: shift?.startsAt },
      { label: 'Ends', at: shift?.endsAt },
    ];
  });

  constructor() {
    describePage(() => {
      const shift = this.shift.hasValue() ? this.shift.value() : undefined;
      return {
        title: shift ? shiftTitle(shift) : 'Crew briefing',
        description: shift?.note,
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<Shift>): Promise<void> {
    const shift = this.shift.value();
    if (!shift) return;
    await this.saving.run(async () =>
      this.shift.set(await this.store.change(shift.id, changes)),
    );
  }
}
