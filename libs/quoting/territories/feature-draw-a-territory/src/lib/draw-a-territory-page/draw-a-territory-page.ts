import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TerritoriesStore } from '@marketplace/quoting/territories/data-access';
import { STEPS } from '../draw-a-territory-steps';

/** Decide what one person covers. */
@Component({
  selector: 'quoting-draw-a-territory-page',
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
  templateUrl: './draw-a-territory-page.html',
})
export class DrawATerritoryPage {
  private readonly store = inject(TerritoriesStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'quoting/territories/draw-a-territory',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Draw a territory',
      description: 'Decide what one person covers.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('draw-a-territory', this.flow.answers(), this.userId()),
    );
  }
}
