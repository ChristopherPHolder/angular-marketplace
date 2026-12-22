import { Component, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Meter } from '@marketplace/design-system/meter';
import { Item } from '@marketplace/entities/item/model';

/** What people look for in an item. Every larger view has it in it. */
@Component({
  selector: 'entity-item-highlight',
  imports: [Meter, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './item-highlight.html',
  styleUrl: './item-highlight.scss',
})
export class ItemHighlight {
  readonly item = input.required<Item>();
}
