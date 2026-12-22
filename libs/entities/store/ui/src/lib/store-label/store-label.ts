import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  STORE_STATUSES,
  Store,
  storeOption,
} from '@marketplace/entities/store/model';

/** Where it stands, in a word and a color: planned, open, closed for now, closed for good. */
@Component({
  selector: 'entity-store-label',
  imports: [Badge, TextPipe],
  templateUrl: './store-label.html',
  styleUrl: './store-label.scss',
})
export class StoreLabel {
  readonly store = input.required<Store>();

  protected readonly status = computed(() =>
    storeOption(STORE_STATUSES, this.store().status),
  );
}
