import { Component, DOCUMENT, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import { ListingButtons } from '@marketplace/entities/listing/ui';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import {
  QuickActionsOptions,
  readQuickActionsOptions,
} from '../quick-actions-options';

/** Save it, compare it or print it, with a round button for each. */
@Component({
  selector: 'listing-quick-actions-widget',
  imports: [Button, EmptyState, Icon, ListingButtons, TextPipe],
  templateUrl: './quick-actions-widget.html',
  styles: `
    :host {
      display: flex;
      justify-content: center;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class QuickActionsWidget {
  private readonly widget = injectWidget<QuickActionsOptions>();
  private readonly store = inject(DetailsStore);
  private readonly document = inject(DOCUMENT);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readQuickActionsOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);

  protected print(): void {
    this.document.defaultView?.print();
  }
}
