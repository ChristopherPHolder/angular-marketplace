import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Select } from '@marketplace/design-system/select';

/** Something that happens in a market, and what the market does then. */
@Component({
  selector: 'studio-choice-row',
  imports: [Badge, Select, TextPipe],
  templateUrl: './choice-row.html',
  styleUrl: './choice-row.scss',
})
export class ChoiceRow {
  readonly label = input.required<string>();
  readonly choices =
    input.required<
      readonly { readonly value: string; readonly label: string }[]
    >();
  readonly value = input.required<string>();
  /** What visitors see is different. */
  readonly isChanged = input(false);
  readonly locked = input(false);
  readonly chosen = output<string>();
}
