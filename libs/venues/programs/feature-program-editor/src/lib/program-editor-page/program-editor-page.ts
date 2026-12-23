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
import { ProgramsStore } from '@marketplace/venues/programs/data-access';
import { STEPS } from '../program-editor-steps';
import {
  venueEventAnswers,
  venueEventChangesFrom,
} from '../venue-event-answers';

/** Move talks and acts around until nothing overlaps. */
@Component({
  selector: 'venues-program-editor-page',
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
  templateUrl: './program-editor-page.html',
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
export class ProgramEditorPage {
  private readonly store = inject(ProgramsStore);

  protected readonly id = injectRouteId();

  protected readonly venueEvent = this.store.one(this.id);
  protected readonly flow = injectFormFlow(
    'venues/programs/program-editor',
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
      title: 'Program editor',
      description: 'Move talks and acts around until nothing overlaps.',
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
