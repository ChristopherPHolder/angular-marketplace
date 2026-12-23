import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { QuestionRow } from '@marketplace/entities/question/ui';
import { AudienceStore } from '@marketplace/live/audience/data-access';
import { LiveVoteOptions, readLiveVoteOptions } from '../live-vote-options';

/** The questions that wait, the most wanted first. */
@Component({
  selector: 'live-live-vote-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    QuestionRow,
    TextPipe,
  ],
  templateUrl: './live-vote-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((questions.hasValue() && !questions.value().items.length))`,
  },
})
export class LiveVoteWidget {
  private readonly widget = injectWidget<LiveVoteOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AudienceStore);
  protected readonly options = readLiveVoteOptions(this.widget.options);
  protected readonly questions = this.store.list(() => ({
    sort: '-helpful',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
