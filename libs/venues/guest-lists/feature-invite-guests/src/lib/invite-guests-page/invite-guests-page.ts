import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { GuestListsStore } from '@marketplace/venues/guest-lists/data-access';
import { STEPS } from '../invite-guests-steps';
import {
  venueEventAnswers,
  venueEventChangesFrom,
} from '../venue-event-answers';

/** Paste names, one for each line, or add them one by one. */
@Component({
  selector: 'venues-invite-guests-page',
  imports: [
    Alert,
    FormFlowView,
    LoadFailure,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './invite-guests-page.html',
  styles: `
    ds-loading-state {
      display: block;
      max-inline-size: 42rem;
    }
    ds-alert {
      margin-block-end: calc(var(--space) * 4);
    }
  `,
})
export class InviteGuestsPage {
  private readonly store = inject(GuestListsStore);

  protected readonly id = injectRouteId();

  protected readonly venueEvent = this.store.one(this.id);
  protected readonly flow = injectFormFlow(
    'venues/guest-lists/invite-guests',
    STEPS,
    {
      start: () =>
        this.venueEvent.hasValue()
          ? venueEventAnswers(this.venueEvent.value())
          : {},
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Invite guests',
      description: 'Paste names, one for each line, or add them one by one.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const changes = venueEventChangesFrom(this.flow.answers());
      this.venueEvent.set(await this.store.change(this.id(), changes));
    });
  }
}
