import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PriceRatingLevel } from '../price-rating-options';
import { PriceRatingStanding } from '../price-rating-standing';

/** The whole scale, with this one marked on it. */
@Component({
  selector: 'listing-price-rating-full',
  imports: [TextPipe],
  template: `<p class="value">
      {{ '{value} % of the usual price' | text: { value: standing().value } }}
    </p>
    <ol>
      @for (level of levels(); track level.name) {
        <li
          [class.here]="$index === standing().level"
          [attr.aria-current]="$index === standing().level || null"
        >
          {{ level.name | text }}
        </li>
      }
    </ol>
    <p class="text">{{ standing().text | text }}</p>`,
  styles: `
    ol {
      display: grid;
      grid-auto-columns: minmax(0, 1fr);
      grid-auto-flow: column;
      gap: 2px;
      margin: calc(var(--space) * 3) 0;
      padding: 0;
      list-style: none;
    }
    li {
      overflow: hidden;
      padding: calc(var(--space) * 2) var(--space);
      background: var(--color-border);
      font-size: 0.8125rem;
      text-align: center;
      text-overflow: ellipsis;
    }
    li:first-child {
      border-start-start-radius: 99px;
      border-end-start-radius: 99px;
    }
    li:last-child {
      border-start-end-radius: 99px;
      border-end-end-radius: 99px;
    }
    .here {
      background: var(--color-primary);
      color: var(--color-on-primary);
      font-weight: 600;
    }
    .value {
      margin: 0;
      font: 600 1.75rem / 1.2 var(--font-heading);
    }
    .text {
      margin: 0;
      max-inline-size: 60ch;
      color: var(--color-text-muted);
    }
  `,
})
export class PriceRatingFull {
  readonly standing = input.required<PriceRatingStanding>();
  readonly levels = input.required<readonly PriceRatingLevel[]>();
}
