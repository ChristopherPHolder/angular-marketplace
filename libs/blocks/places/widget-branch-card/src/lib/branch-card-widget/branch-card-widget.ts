import { Component, inject } from '@angular/core';
import { PlacesStore } from '@marketplace/blocks/places/data-access';
import {
  PlacesOpenNow,
  PlacesOpeningHours,
} from '@marketplace/blocks/places/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  BranchCardOptions,
  readBranchCardOptions,
} from '../branch-card-options';

/**
 * One store: what it looks like, where it is, when it is open and what people
 * can do there.
 */
@Component({
  selector: 'blocks-branch-card-widget',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    Icon,
    Link,
    LoadingState,
    MarketLink,
    MediaImage,
    PlacesOpenNow,
    PlacesOpeningHours,
    TextPipe,
  ],
  templateUrl: './branch-card-widget.html',
  styleUrl: './branch-card-widget.scss',
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((stores.hasValue() && !stores.value().items.length))`,
  },
})
export class BranchCardWidget {
  private readonly widget = injectWidget<BranchCardOptions>();
  private readonly store = inject(PlacesStore);
  protected readonly options = readBranchCardOptions(this.widget.options);
  protected readonly stores = this.store.stores(() => ({
    filters: {
      [this.options.store ? 'id' : 'status']: this.options.store || 'open',
    },
    sort: 'name',
    pageSize: 1,
  }));
}
