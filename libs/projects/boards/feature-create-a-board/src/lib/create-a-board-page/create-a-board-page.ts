import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BoardsStore } from '@marketplace/projects/boards/data-access';
import { STEPS } from '../create-a-board-steps';

/** A place for one team to line up its work. */
@Component({
  selector: 'projects-create-a-board-page',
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
  templateUrl: './create-a-board-page.html',
})
export class CreateABoardPage {
  private readonly store = inject(BoardsStore);

  protected readonly flow = injectFormFlow(
    'projects/boards/create-a-board',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Create a board',
      description: 'A place for one team to line up its work.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('create-a-board', this.flow.answers()),
    );
  }
}
