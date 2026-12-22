import { Component, inject, input, output, signal } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { DateRangePicker } from '@marketplace/design-system/date-range-picker';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { Searching } from '@marketplace/interactions/searching';
import { DayRange, toDay } from '@marketplace/toolkit/dates';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { SearchBarOptions } from '../search-bar-options';
import { Asked } from '../search-bar-widget/search-bar-widget';

/** What, where and when, for things people stay in, rent or visit. */
@Component({
  selector: 'search-search-bar-with-place-and-dates',
  imports: [Button, DateRangePicker, Icon, Input, Searching, TextPipe],
  template: `<form
    role="search"
    (submit)="
      $event.preventDefault();
      searched.emit({
        text: (field.value() + ' ' + place.value()).trim(),
        days: days(),
      })
    "
  >
    <label
      ><span>{{ 'What' | text }}</span
      ><input
        #field
        dsInput
        interactionSearching
        [attr.list]="list"
        [value]="text()"
        [current]="text()"
        [attr.aria-label]="options().placeholder | text"
        [placeholder]="options().placeholder | text"
        (searched)="typed.emit($event)"
        (opened)="opened.emit()" />
      <datalist [id]="list">
        @for (suggestion of suggestions(); track suggestion) {
          <option [value]="suggestion"></option>
        }</datalist
    ></label>
    <label
      ><span>{{ 'Where' | text }}</span
      ><input
        #place
        dsInput
        autocomplete="address-level2"
        [placeholder]="'Anywhere' | text"
    /></label>
    <div>
      <span aria-hidden="true">{{ 'When' | text }}</span
      ><ds-date-range-picker
        [(value)]="days"
        [earliest]="today"
        [language]="language"
        [label]="'When' | text"
        [fromLabel]="'From' | text"
        [toLabel]="'Until' | text"
        [openLabel]="'Open the calendar' | text"
        [previousLabel]="'Previous month' | text"
        [nextLabel]="'Next month' | text"
      />
    </div>
    <button type="submit" dsButton>
      <ds-icon name="search" /> {{ 'Search' | text }}
    </button>
  </form>`,
  styles: `
    form {
      display: grid;
      gap: calc(var(--space) * 3);
      align-items: end;
      padding: calc(var(--space) * 5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
    label,
    div {
      display: grid;
      gap: var(--space);
    }
    span {
      font-size: 0.875rem;
      font-weight: 600;
    }
    @container (width >= 60rem) {
      form {
        grid-template-columns: minmax(0, 2fr) minmax(0, 1.5fr) auto auto;
      }
    }
  `,
})
export class SearchBarWithPlaceAndDates {
  readonly options = input.required<SearchBarOptions>();
  readonly text = input.required<string>();
  readonly suggestions = input.required<readonly string[]>();
  readonly typed = output<string>();
  readonly searched = output<Asked>();
  readonly opened = output<void>();

  protected readonly list = inject(UniqueIds).next('search-suggestions');
  protected readonly language = inject(MarketStore).configuration().language;
  protected readonly today = toDay(new Date());
  protected readonly days = signal<DayRange | null>(null);
}
