import { Component, computed, inject, signal } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { injectListing } from '@marketplace/product/basics/data-access';
import { Frame } from '@marketplace/product/basics/ui';
import { injectCalculation } from '@marketplace/product/calculators/data-access';
import { NumberQuestions } from '@marketplace/product/calculators/ui';
import { bestShare, chosenOf, groupsOf, shareLeft } from '../conditions';
import { RANGE_BY_CONDITIONS } from '../range-by-conditions-options';

/** How far something goes, or how long it lasts, the way somebody uses it. */
@Component({
  selector: 'product-range-by-conditions-widget',
  imports: [
    AmountPipe,
    Frame,
    NumberQuestions,
    SegmentedControl,
    SegmentedOption,
    TextPipe,
  ],
  templateUrl: './range-by-conditions-widget.html',
  styleUrl: './range-by-conditions-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class RangeByConditionsWidget {
  private readonly texts = inject(Texts);
  protected readonly options = RANGE_BY_CONDITIONS.read(injectWidget().options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.stated() > 0,
  );
  protected readonly sums = injectCalculation(
    this.listing,
    () => this.options.asks,
  );

  protected readonly groups = groupsOf(this.options.conditions);
  private readonly picked = signal<Readonly<Record<string, string>>>({});
  protected readonly chosen = computed(() =>
    Object.fromEntries(
      chosenOf(this.groups, this.picked()).map(({ group, name }) => [
        group,
        name,
      ]),
    ),
  );

  /** What the seller says, or what comes out of what fits in and is used up. */
  private readonly stated = computed(() => {
    const { field, full, uses, per } = this.options;
    const said = this.listing.amount(field)?.value;
    if (said) return said;
    const fits = this.listing.amount(full)?.value;
    const used = this.listing.amount(uses)?.value;
    return fits && used ? (fits / used) * per : 0;
  });
  protected readonly range = computed(() =>
    Math.round(this.stated() * shareLeft(chosenOf(this.groups, this.picked()))),
  );
  private readonly best = computed(() =>
    Math.max(this.stated() * bestShare(this.groups), 1),
  );
  protected readonly percent = computed(() =>
    Math.min(100, (this.range() / this.best()) * 100),
  );

  /** What it has to be enough for. */
  private readonly needed = computed(() => {
    const [question] = this.options.asks;
    return question && this.sums.answers()[question.name];
  });
  protected readonly mark = computed(() => {
    const needed = this.needed();
    return needed === undefined
      ? undefined
      : Math.min(100, (needed / this.best()) * 100);
  });
  protected readonly answer = computed(() => {
    const needed = this.needed();
    if (needed === undefined) return undefined;
    const isEnough = needed <= this.range();
    const amount = this.texts.amount(
      Math.abs(this.range() - needed),
      this.options.unit,
    );
    return {
      isEnough,
      text: isEnough
        ? this.texts.text('Enough for you, with {amount} to spare', { amount })
        : this.texts.text('Not enough for you: {amount} are missing', {
            amount,
          }),
    };
  });

  protected pick(group: string, name: string): void {
    this.picked.update((picked) => ({ ...picked, [group]: name }));
  }
}
