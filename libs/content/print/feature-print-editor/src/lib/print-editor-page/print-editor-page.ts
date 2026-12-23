import { Component, inject } from '@angular/core';
import { PrintStore } from '@marketplace/content/print/data-access';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { documentAnswers, documentChangesFrom } from '../document-answers';
import { STEPS } from '../print-editor-steps';

/** Check names and prices before it goes to print. */
@Component({
  selector: 'content-print-editor-page',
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
  templateUrl: './print-editor-page.html',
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
export class PrintEditorPage {
  private readonly store = inject(PrintStore);

  protected readonly id = injectRouteId();

  protected readonly document = this.store.one(this.id);
  protected readonly flow = injectFormFlow(
    'content/print/print-editor',
    STEPS,
    {
      start: () =>
        this.document.hasValue() ? documentAnswers(this.document.value()) : {},
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Print editor',
      description: 'Check names and prices before it goes to print.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const changes = documentChangesFrom(this.flow.answers(), 'EUR');
      this.document.set(await this.store.change(this.id(), changes));
    });
  }
}
