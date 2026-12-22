import { Component, input, linkedSignal, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SearchField } from '@marketplace/design-system/search-field';
import { Select } from '@marketplace/design-system/select';

export interface ListOrder {
  /** `price` for the lowest first, `-price` for the highest. */
  readonly value: string;
  readonly label: string;
}

/**
 * Above every list: words to look for, how many there are, and the order.
 * Texts are in English and go through the market's texts.
 */
@Component({
  selector: 'core-list-toolbar',
  imports: [SearchField, Select, TextPipe],
  templateUrl: './list-toolbar.html',
  styleUrl: './list-toolbar.scss',
})
export class ListToolbar {
  /** Such as `Search in questions`. */
  readonly searchLabel = input.required<string>();
  readonly orders = input.required<readonly ListOrder[]>();
  readonly text = input('');
  readonly sort = input('');
  /** Unknown while the list loads. */
  readonly total = input<number>();

  /** Once somebody presses enter, or empties the field. */
  readonly textChange = output<string>();
  readonly sortChange = output<string>();

  /** What is typed so far. */
  protected readonly typed = linkedSignal(() => this.text());

  protected type(text: string): void {
    this.typed.set(text);
    if (!text) this.textChange.emit('');
  }
}
