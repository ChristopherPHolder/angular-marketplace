import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { KindCard } from '@marketplace/core/kinds/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Textarea } from '@marketplace/design-system/textarea';
import { Review } from '@marketplace/entities/review/model';
import { REVIEW_VIEWS } from '@marketplace/entities/review/ui';
import { ReputationStore } from '@marketplace/selling/reputation/data-access';
import { answerIdeas, firstName } from '@marketplace/selling/reputation/util';

/** One review, and what its seller says to it for everybody to read. */
@Component({
  selector: 'selling-received-review',
  imports: [Alert, Button, FormField, KindCard, MarketLink, TextPipe, Textarea],
  templateUrl: './received-review.html',
  styleUrl: './received-review.scss',
})
export class ReceivedReview {
  protected readonly reviewViews = REVIEW_VIEWS;
  private readonly store = inject(ReputationStore);
  private readonly texts = inject(Texts);

  readonly review = input.required<Review>();
  readonly canManage = input(false);

  protected readonly isWriting = signal(false);
  /** Starts with what is there already. */
  protected readonly answer = linkedSignal(() => this.review().answer ?? '');
  protected readonly ideas = computed(() => {
    const name = firstName(this.review().authorName);
    return answerIdeas(this.review()).map((idea) =>
      this.texts.text(idea, { name }),
    );
  });
  protected readonly work = new Attempt();

  protected async send(): Promise<void> {
    const answer = this.answer().trim();
    if (!answer) return;
    const isDone = await this.work.run(() =>
      this.store.answer(this.review(), answer),
    );
    if (isDone) this.isWriting.set(false);
  }
}
