import { Component, booleanAttribute, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { IconName } from '@marketplace/design-system/icon';

/**
 * Says why a list is empty. When words or filters are to blame, it offers to
 * show everything, and `slot="narrowed"` is what else could help then. Content is
 * what to do about it otherwise, such as a link.
 */
@Component({
  selector: 'core-list-empty',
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
        <ng-content select="[slot=narrowed]" />
      </ds-empty-state>
    } @else {
      <ds-empty-state [icon]="icon()" [heading]="heading() | text">
        <p>{{ hint() | text }}</p>
        <ng-content />
      </ds-empty-state>
    }`,
})
export class ListEmpty {
  /** Such as `No questions yet`. */
  readonly heading = input.required<string>();
  readonly hint = input('');
  readonly icon = input<IconName>();
  readonly isNarrowed = input(false, { transform: booleanAttribute });
  readonly cleared = output();
}
