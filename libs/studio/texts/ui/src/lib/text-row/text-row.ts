import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';

/** A text as it is, and a field for what it should say instead. */
@Component({
  selector: 'studio-text-row',
  imports: [Input, TextPipe],
  templateUrl: './text-row.html',
  styleUrl: './text-row.scss',
})
export class TextRow {
  readonly original = input.required<string>();
  /** What people read when nobody writes anything here. */
  readonly now = input('');
  readonly value = input('');
  readonly placeholder = input('');
  /** Such as `de`, so the browser checks the spelling in that language. */
  readonly language = input('');
  readonly locked = input(false);
  readonly written = output<string>();
}
