import { Component, inject, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { Searching } from '@marketplace/interactions/searching';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { SearchBarOptions } from '../search-bar-options';
import { Asked } from '../search-bar-widget/search-bar-widget';

/** One field and one button. */
@Component({
  selector: 'search-search-bar-simple',
  imports: [Button, Icon, Input, Searching, TextPipe],
  template: `<form
    role="search"
    (submit)="$event.preventDefault(); searched.emit({ text: field.value() })"
  >
    <input
      #field
      dsInput
      interactionSearching
      [attr.list]="list"
      [value]="text()"
      [current]="text()"
      [attr.aria-label]="options().placeholder | text"
      [placeholder]="options().placeholder | text"
      (searched)="typed.emit($event)"
      (opened)="opened.emit()"
    />
    <datalist [id]="list">
      @for (suggestion of suggestions(); track suggestion) {
        <option [value]="suggestion"></option>
      }
    </datalist>
    <button type="submit" dsButton>
      <ds-icon name="search" /> {{ 'Search' | text }}
    </button>
  </form>`,
  styles: `
    form {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class SearchBarSimple {
  readonly options = input.required<SearchBarOptions>();
  readonly text = input.required<string>();
  readonly suggestions = input.required<readonly string[]>();
  readonly typed = output<string>();
  readonly searched = output<Asked>();
  readonly opened = output<void>();

  protected readonly list = inject(UniqueIds).next('search-suggestions');
}
