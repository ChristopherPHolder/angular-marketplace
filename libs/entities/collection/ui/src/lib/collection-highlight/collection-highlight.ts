import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Collection } from '@marketplace/entities/collection/model';

/** What people look for in a collection. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-collection-highlight',
  imports: [Icon, NumberPipe, TextPipe],
  templateUrl: './collection-highlight.html',
  styleUrl: './collection-highlight.scss',
})
export class CollectionHighlight {
  readonly collection = input.required<Collection>();
}
