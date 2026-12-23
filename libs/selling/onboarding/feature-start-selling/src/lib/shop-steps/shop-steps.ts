import { Component, computed, inject, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { StatusWay } from '@marketplace/core/processes/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Checklist, ChecklistItem } from '@marketplace/design-system/checklist';
import { SELLER_STATUSES, Seller } from '@marketplace/entities/seller/model';
import { setupSteps } from '@marketplace/selling/onboarding/util';

/** Where a shop is on its way, and what to do until the first buyers come. */
@Component({
  selector: 'selling-shop-steps',
  imports: [
    Alert,
    Button,
    Checklist,
    ChecklistItem,
    DatePipe,
    MarketLink,
    StatusWay,
    TextPipe,
  ],
  templateUrl: './shop-steps.html',
  styleUrl: './shop-steps.scss',
})
export class ShopSteps {
  private readonly permissions = inject(Permissions);

  readonly shop = input.required<Seller>();
  /** How many things they have put up, drafts as well. */
  readonly listings = input.required<number>();

  protected readonly statuses = SELLER_STATUSES;
  protected readonly way = ['pending', 'active'];
  /** Whether they are here for their shop, and not for themselves. */
  protected readonly isAtWork = computed(() =>
    this.permissions.can('selling.editor.view'),
  );
  protected readonly steps = computed(() =>
    setupSteps(this.shop(), this.listings()),
  );
  protected readonly done = computed(
    () => this.steps().filter(({ isDone }) => isDone).length,
  );
}
