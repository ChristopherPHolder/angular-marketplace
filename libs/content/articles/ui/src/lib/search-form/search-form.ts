import { Component, computed, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Meter } from '@marketplace/design-system/meter';
import { Textarea } from '@marketplace/design-system/textarea';
import {
  DESCRIPTION_ROOM,
  SearchFields,
  TITLE_ROOM,
  searchResultOf,
} from '@marketplace/content/articles/util';
import { shorten } from '@marketplace/toolkit/text';

/** How a search engine shows the article, and what somebody can do about it. */
@Component({
  selector: 'content-search-form',
  imports: [FormField, Input, Meter, TextPipe, Textarea],
  template: `
    <div class="result">
      <h3>{{ 'In a list of results' | text }}</h3>
      <small>{{ market() }} › … › {{ result().slug }}</small>
      <strong>{{ shownTitle() || ('Title' | text) }}</strong>
      <p>{{ shownDescription() || ('Nothing to read yet' | text) }}</p>
    </div>
    <ds-form-field
      [label]="'People search for' | text"
      [help]="'One or two words. The checks look for them.' | text"
    >
      <input
        dsInput
        maxlength="60"
        [readonly]="locked()"
        [value]="fields().keyword ?? ''"
        (valueChange)="changed.emit({ keyword: $event })"
      />
    </ds-form-field>
    <div class="field">
      <ds-form-field
        [label]="'Title in results' | text"
        [help]="'Without one it is the title of the article.' | text"
      >
        <input
          dsInput
          maxlength="120"
          [readonly]="locked()"
          [placeholder]="fields().title"
          [value]="fields().searchTitle ?? ''"
          (valueChange)="changed.emit({ searchTitle: $event })"
        />
      </ds-form-field>
      <ds-meter
        [label]="'Room for the title' | text"
        [max]="titleRoom"
        [value]="fits(result().title, titleRoom)"
        [valueText]="count(result().title, titleRoom)"
      />
    </div>
    <div class="field">
      <ds-form-field
        [label]="'Description in results' | text"
        [help]="'Without one it is the summary.' | text"
      >
        <textarea
          dsTextarea
          rows="3"
          maxlength="320"
          [readonly]="locked()"
          [placeholder]="fields().summary"
          [value]="fields().searchDescription ?? ''"
          (valueChange)="changed.emit({ searchDescription: $event })"
        ></textarea>
      </ds-form-field>
      <ds-meter
        [label]="'Room for the description' | text"
        [max]="descriptionRoom"
        [value]="fits(result().description, descriptionRoom)"
        [valueText]="count(result().description, descriptionRoom)"
      />
    </div>
  `,
  styleUrl: './search-form.scss',
})
export class SearchForm {
  readonly fields = input.required<SearchFields>();
  /** The name people know the market by. */
  readonly market = input.required<string>();
  readonly locked = input(false);
  readonly changed = output<Partial<SearchFields>>();

  protected readonly result = computed(() => searchResultOf(this.fields()));
  protected readonly shownTitle = computed(() =>
    shorten(this.result().title, TITLE_ROOM),
  );
  protected readonly shownDescription = computed(() =>
    shorten(this.result().description, DESCRIPTION_ROOM),
  );
  protected readonly titleRoom = TITLE_ROOM;
  protected readonly descriptionRoom = DESCRIPTION_ROOM;

  protected fits(text: string, room: number): number {
    return Math.min(text.length, room);
  }

  protected count(text: string, room: number): string {
    return `${text.length} / ${room}`;
  }
}
