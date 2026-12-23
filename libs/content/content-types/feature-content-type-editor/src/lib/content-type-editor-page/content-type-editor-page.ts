import { Component, inject } from '@angular/core';
import { ContentTypesStore } from '@marketplace/content/content-types/data-access';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { STEPS } from '../content-type-editor-steps';
import { formAnswers, formChangesFrom } from '../form-answers';

/** Fewer fields get filled in better. */
@Component({
  selector: 'content-content-type-editor-page',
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
  templateUrl: './content-type-editor-page.html',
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
export class ContentTypeEditorPage {
  private readonly store = inject(ContentTypesStore);

  protected readonly id = injectRouteId();

  protected readonly form = this.store.one(this.id);
  protected readonly flow = injectFormFlow(
    'content/content-types/content-type-editor',
    STEPS,
    {
      start: () => (this.form.hasValue() ? formAnswers(this.form.value()) : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Content type editor',
      description: 'Fewer fields get filled in better.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const changes = formChangesFrom(this.flow.answers());
      this.form.set(await this.store.change(this.id(), changes));
    });
  }
}
