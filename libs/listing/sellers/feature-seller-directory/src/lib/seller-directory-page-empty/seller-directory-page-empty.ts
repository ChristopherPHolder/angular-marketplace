import { Component, booleanAttribute, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';

/** Says why there is nothing, and what to do about it. */
@Component({
  selector: 'listing-seller-directory-page-empty',
  imports: [Button, EmptyState, TextPipe],
  template: `@if (isNarrowed()) {
      <ds-empty-state icon="search" [heading]="'Nothing fits' | text">
        <p>{{ 'Try fewer words, or take away a filter.' | text }}</p>
        <button
          type="button"
          dsButton
          variant="secondary"
          (click)="cleared.emit()"
        >
          {{ 'Show everything' | text }}
        </button>
      </ds-empty-state>
    } @else {
      <ds-empty-state icon="store" [heading]="'No sellers yet' | text">
        <p>{{ 'New sellers show up here by themselves.' | text }}</p>
      </ds-empty-state>
    }`,
})
export class SellerDirectoryPageEmpty {
  /** Whether words or filters are to blame. */
  readonly isNarrowed = input(false, { transform: booleanAttribute });
  readonly cleared = output();
}
