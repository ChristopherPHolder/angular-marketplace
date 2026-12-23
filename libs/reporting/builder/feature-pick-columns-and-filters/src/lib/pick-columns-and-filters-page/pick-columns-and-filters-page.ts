import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BuilderStore } from '@marketplace/reporting/builder/data-access';
import { STEPS } from '../pick-columns-and-filters-steps';

/** Fewer columns are easier to read. */
@Component({
  selector: 'reporting-pick-columns-and-filters-page',
  imports: [
    Button,
    FormFlowView,
    FormSuccess,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './pick-columns-and-filters-page.html',
})
export class PickColumnsAndFiltersPage {
  private readonly store = inject(BuilderStore);

  protected readonly flow = injectFormFlow(
    'reporting/builder/pick-columns-and-filters',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Pick columns and filters',
      description: 'Fewer columns are easier to read.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('pick-columns-and-filters', this.flow.answers()),
    );
  }
}
