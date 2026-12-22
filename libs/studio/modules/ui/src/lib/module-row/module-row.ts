import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Switch } from '@marketplace/design-system/switch';

/** A part of the business, and whether the market has it. */
@Component({
  selector: 'studio-module-row',
  imports: [Badge, MarketLink, Switch, TextPipe],
  templateUrl: './module-row.html',
  styleUrl: './module-row.scss',
})
export class ModuleRow {
  /** As in the configuration, such as `purchase/bag`. */
  readonly name = input.required<string>();
  readonly label = input.required<string>();
  readonly about = input('');
  readonly isOn = input(false);
  readonly isAlwaysOn = input(false);
  /** What visitors see is different. */
  readonly isChanged = input(false);
  /** What doesn't work without it, by the name people read. */
  readonly neededBy = input<readonly string[]>([]);
  readonly locked = input(false);
  readonly switched = output<boolean>();
}
