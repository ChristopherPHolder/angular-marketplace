import { Component, input, linkedSignal, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SearchField } from '@marketplace/design-system/search-field';
import { Select, SelectOption } from '@marketplace/design-system/select';

const ORDERS: readonly SelectOption[] = [
  { value: '-writtenAt', label: 'Newest first' },
  { value: 'writtenAt', label: 'Oldest first' },
  { value: '-rating', label: 'Rating: highest first' },
  { value: '-helpful', label: 'Found helpful: highest first' },
];

/** Search, order, and how many there are. */
@Component({
  selector: 'listing-all-reviews-page-toolbar',
  imports: [SearchField, Select, TextPipe],
  templateUrl: './all-reviews-page-toolbar.html',
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
      margin-block-end: calc(var(--space) * 4);
    }
    form {
      flex: 1 1 18rem;
    }
    p {
      margin: 0;
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
    select {
      flex: 0 1 14rem;
    }
  `,
})
export class AllReviewsPageToolbar {
  readonly query = input('');
  readonly sort = input('');
  readonly total = input<number>();
  readonly queryChange = output<string>();
  readonly sortChange = output<string>();

  protected readonly orders = ORDERS;
  /** What is typed, until somebody presses enter. */
  protected readonly words = linkedSignal(() => this.query());
}
