import { Component, inject } from '@angular/core';
import { SocialPostsStore } from '@marketplace/content/social-posts/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { articleDraftFrom } from '../article-draft';
import { STEPS } from '../write-a-social-post-steps';

/** One thought, one picture, one link. */
@Component({
  selector: 'content-write-a-social-post-page',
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
  templateUrl: './write-a-social-post-page.html',
})
export class WriteASocialPostPage {
  private readonly store = inject(SocialPostsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'content/social-posts/write-a-social-post',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Write a social post',
      description: 'One thought, one picture, one link.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    const draft = articleDraftFrom(this.flow.answers(), {
      personId: this.session.user()?.id ?? '',
    });
    return this.flow.send(() => this.store.add(draft));
  }
}
