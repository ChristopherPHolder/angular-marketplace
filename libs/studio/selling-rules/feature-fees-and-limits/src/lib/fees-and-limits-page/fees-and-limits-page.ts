import { Component, computed, inject, signal } from '@angular/core';
import { FeeRule } from '@marketplace/core/configuration/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DragList } from '@marketplace/design-system/drag-list';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { editSections } from '@marketplace/studio/markets/data-access';
import { DraftEditor, NumberSetting } from '@marketplace/studio/markets/ui';
import { SellingRulesStore } from '@marketplace/studio/selling-rules/data-access';
import { FeeDrawer } from '../fee-drawer/fee-drawer';
import { FeeLine } from '../fee-line/fee-line';

/** What a sale costs, and the limits of a listing. */
@Component({
  selector: 'studio-fees-and-limits-page',
  imports: [
    Button,
    DraftEditor,
    DragList,
    EmptyState,
    FeeDrawer,
    FeeLine,
    NumberSetting,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './fees-and-limits-page.html',
  styleUrl: './fees-and-limits-page.scss',
})
export class FeesAndLimitsPage {
  protected readonly editing = editSections(
    'studio.selling-rules.manage',
    'selling',
  );
  protected readonly store = inject(SellingRulesStore);
  private readonly texts = inject(Texts);
  protected readonly limits = this.store.limits;
  /** The number of the fee somebody works on. */
  protected readonly opened = signal<number | undefined>(undefined);
  protected readonly fee = computed(() => {
    const opened = this.opened();
    return opened === undefined ? undefined : this.store.fees().at(opened);
  });
  protected readonly priceProblem = computed(() => {
    const { lowestPrice = 0, highestPrice = Infinity } = this.limits();
    return lowestPrice > highestPrice
      ? 'Higher than the highest price: nothing could be sold.'
      : '';
  });

  protected readonly handleLabel = ({ name }: FeeRule) =>
    this.texts.text('Move {name}', { name });
  protected readonly placeText = (
    { name }: FeeRule,
    place: number,
    total: number,
  ) => this.texts.text('{name}, {place} of {total}', { name, place, total });

  constructor() {
    describePage(() => ({
      title: 'Fees and limits',
      description:
        'What the market keeps of a sale, and what a listing has to be like.',
      isPrivate: true,
    }));
  }

  protected add(): void {
    this.store.addFee({ name: this.texts.text('New fee'), percent: 5 });
    this.opened.set(0);
  }

  protected change(fee: FeeRule): void {
    const opened = this.opened();
    if (opened !== undefined) this.store.changeFee(opened, fee);
  }

  protected remove(): void {
    const opened = this.opened();
    if (opened !== undefined) this.store.removeFee(opened);
    this.opened.set(undefined);
  }
}
