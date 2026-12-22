import { Component, computed, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { ErrorMessage } from '../error-message/error-message';

const NOT_FOUND = 404;

/**
 * What a page about one thing shows instead of it: that it is gone, or that
 * loading failed and can be tried again. `[error]="order.error()"`
 */
@Component({
  selector: 'core-load-failure',
  imports: [EmptyState, ErrorMessage, TextPipe],
  template: `@if (isGone()) {
      <ds-empty-state [heading]="'This isn’t here any more' | text">
        <p>
          {{
            'It may have been removed, or the address has a mistake in it.'
              | text
          }}
        </p>
      </ds-empty-state>
    } @else {
      <core-error-message [message]="message()" (retry)="retry.emit()" />
    }`,
})
export class LoadFailure {
  readonly error = input.required<unknown>();
  /** In English: it goes through the market's texts. */
  readonly message = input('We couldn’t load this page');
  readonly retry = output<void>();

  protected readonly isGone = computed(
    () =>
      (this.error() as { status?: number } | undefined)?.status === NOT_FOUND,
  );
}
