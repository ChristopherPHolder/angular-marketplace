import { Component, inject } from '@angular/core';
import { TranslationDeskStore } from '@marketplace/content/translation-desk/data-access';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { articleAnswers, articleChangesFrom } from '../article-answers';
import { STEPS } from '../translate-side-by-side-steps';

/** The original on one side, your words on the other. */
@Component({
  selector: 'content-translate-side-by-side-page',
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
  templateUrl: './translate-side-by-side-page.html',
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
export class TranslateSideBySidePage {
  private readonly store = inject(TranslationDeskStore);

  protected readonly id = injectRouteId();

  protected readonly article = this.store.one(this.id);
  protected readonly flow = injectFormFlow(
    'content/translation-desk/translate-side-by-side',
    STEPS,
    {
      start: () =>
        this.article.hasValue() ? articleAnswers(this.article.value()) : {},
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Translate side by side',
      description: 'The original on one side, your words on the other.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const changes = articleChangesFrom(this.flow.answers());
      this.article.set(await this.store.change(this.id(), changes));
    });
  }
}
