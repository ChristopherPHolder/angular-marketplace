import { Component, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Store } from '@marketplace/entities/store/model';

/** What people look for in a store. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-store-highlight',
  imports: [Icon],
  templateUrl: './store-highlight.html',
})
export class StoreHighlight {
  readonly store = input.required<Store>();
}
