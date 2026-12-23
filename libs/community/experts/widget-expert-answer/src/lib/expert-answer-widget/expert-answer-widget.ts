import { Component, inject } from '@angular/core';
import { ExpertsStore } from '@marketplace/community/experts/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { QuestionTitlePipe } from '@marketplace/entities/question/ui';
import {
  ExpertAnswerOptions,
  readExpertAnswerOptions,
} from '../expert-answer-options';

/** A question an expert has answered, for people who wonder the same. */
@Component({
  selector: 'community-expert-answer-widget',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    Icon,
    LoadingState,
    MarketLink,
    QuestionTitlePipe,
    TextPipe,
  ],
  templateUrl: './expert-answer-widget.html',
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
    .wide {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    @container (width >= 44rem) {
      .wide {
        grid-template-columns: 1fr 1fr;
        align-items: center;
      }
    }
    .picture {
      overflow: hidden;
      border-radius: var(--radius);
    }
    .mark {
      display: grid;
      place-content: center;
      min-block-size: 5rem;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    .over {
      margin: 0;
      color: var(--color-primary);
      font-weight: 600;
    }
    h2 {
      margin: calc(var(--space) * 2) 0;
      font: 700 clamp(1.5rem, 6cqi, 2.5rem) / 1.15 var(--font-heading);
      text-wrap: balance;
    }
    p {
      max-inline-size: 55ch;
    }
    .small {
      color: var(--color-text-muted);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((questions.hasValue() && !questions.value().items.length))`,
  },
})
export class ExpertAnswerWidget {
  private readonly widget = injectWidget<ExpertAnswerOptions>();
  private readonly store = inject(ExpertsStore);
  protected readonly options = readExpertAnswerOptions(this.widget.options);
  protected readonly questions = this.store.list(() => ({
    sort: '-askedAt',
    filters: { status: 'answered' },
    pageSize: 1,
  }));
}
