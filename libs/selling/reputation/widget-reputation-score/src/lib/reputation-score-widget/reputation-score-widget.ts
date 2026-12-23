import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Meter } from '@marketplace/design-system/meter';
import { Rating } from '@marketplace/design-system/rating';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ReputationStore } from '@marketplace/selling/reputation/data-access';
import {
  fiveStarsUntil,
  reputationFrom,
} from '@marketplace/selling/reputation/util';
import {
  ReputationScoreOptions,
  readReputationScoreOptions,
} from '../reputation-score-options';

/** The average, how far it is to a good one, and what helps: answering. */
@Component({
  selector: 'selling-reputation-score-widget',
  imports: [
    ErrorMessage,
    LoadingState,
    MarketLink,
    Meter,
    NumberPipe,
    Rating,
    TextPipe,
  ],
  templateUrl: './reputation-score-widget.html',
  styleUrl: './reputation-score-widget.scss',
})
export class ReputationScoreWidget {
  private readonly widget = injectWidget<ReputationScoreOptions>();
  private readonly store = inject(ReputationStore);

  protected readonly label = this.widget.label;
  protected readonly options = readReputationScoreOptions(this.widget.options);
  protected readonly reviews = this.store.list(() => ({
    sort: '-writtenAt',
    pageSize: 100,
  }));
  protected readonly reputation = computed(() =>
    reputationFrom(this.reviews.hasValue() ? this.reviews.value().items : []),
  );
  protected readonly missing = computed(() =>
    fiveStarsUntil(this.options.goal, this.reputation()),
  );
  protected readonly waiting = this.store.count({ answer: '-' });
}
