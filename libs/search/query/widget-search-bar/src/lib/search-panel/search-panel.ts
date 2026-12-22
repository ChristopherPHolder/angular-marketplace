import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { Searching } from '@marketplace/interactions/searching';

/**
 * The search with the whole screen to itself: the field, what others look for,
 * and what somebody looked for before.
 */
@Component({
  selector: 'search-search-panel',
  imports: [Button, Icon, Input, Searching, TextPipe],
  template: `<form
      role="search"
      (submit)="$event.preventDefault(); searched.emit(field.value())"
    >
      <input
        #field
        dsInput
        interactionSearching
        inFullScreen
        [attr.aria-label]="placeholder() | text"
        [placeholder]="placeholder() | text"
        (searched)="typed.emit($event)"
      />
      <button type="submit" dsButton>
        <ds-icon name="search" /> {{ 'Search' | text }}
      </button>
    </form>
    <ul
      [attr.aria-label]="
        (suggestions().length ? 'Suggestions' : 'You looked for') | text
      "
    >
      @for (
        word of suggestions().length ? suggestions() : recent();
        track word
      ) {
        <li>
          <button type="button" (click)="searched.emit(word)">
            <ds-icon [name]="suggestions().length ? 'search' : 'clock'" />
            {{ word }}
          </button>
        </li>
      }
    </ul>`,
  styles: `
    form {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: calc(var(--space) * 2);
      margin-block-end: calc(var(--space) * 4);
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ul {
      min-block-size: 16rem;
    }
    li button {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 3);
      inline-size: 100%;
      min-block-size: 48px;
      border: 0;
      border-block-end: 1px solid var(--color-border);
      background: none;
      color: inherit;
      font: inherit;
      text-align: start;
      cursor: pointer;
    }
  `,
})
export class SearchPanel {
  readonly placeholder = input.required<string>();
  readonly suggestions = input.required<readonly string[]>();
  readonly recent = input.required<readonly string[]>();
  readonly typed = output<string>();
  readonly searched = output<string>();
}
