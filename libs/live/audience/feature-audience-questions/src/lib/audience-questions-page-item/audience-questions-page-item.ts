import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { Question } from '@marketplace/entities/question/model';
import { QuestionTitlePipe } from '@marketplace/entities/question/ui';

/** Tells one of the questions from the others, and what it says. */
@Component({
  selector: 'live-audience-questions-page-item',
  imports: [Icon, Link, MarketLink, QuestionTitlePipe, TextPipe],
  template: `<span class="mark"><ds-icon name="help" [size]="20" /></span>
    <div>
      <strong>{{ question() | questionTitle }}</strong>
      <small>
        <span>{{ question().askedByName }}</span>
        <a
          dsLink
          [coreMarketLink]="'listing/details/' + question().listingId"
          >{{ question().listingName }}</a
        >
      </small>
      @if (question().answer; as answer) {
        <p>{{ answer }}</p>
      } @else {
        <p class="none">{{ 'Nobody answered yet' | text }}</p>
      }
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    strong {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
    p {
      display: -webkit-box;
      max-inline-size: 60ch;
      margin: var(--space) 0 0;
      overflow: hidden;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
    }
    .none {
      color: var(--color-text-muted);
      font-style: italic;
    }
  `,
})
export class AudienceQuestionsPageItem {
  readonly question = input.required<Question>();
}
