import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Collection } from '@marketplace/entities/collection/model';

/** What people look for in a collection. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-collection-highlight',
  imports: [Icon, NumberPipe, TextPipe],
  templateUrl: './collection-highlight.html',
})
export class CollectionHighlight {
  readonly collection = input.required<Collection>();
}
