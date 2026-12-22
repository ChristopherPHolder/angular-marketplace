import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { LayoutItem } from '@marketplace/core/layout/util';
import {
  GAPS,
  STICKY_PAIR_DEFAULTS,
  readStickyPairOptions,
} from '../sticky-pair-options';

/**
 * One widget stays in view while the others scroll past: beside them, or pinned to
 * the top. There it can be in the way, so a button lets go of it.
 */
@Component({
  selector: 'layout-sticky-pair',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './sticky-pair.html',
  styleUrl: './sticky-pair.scss',
})
export class StickyPair {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input(STICKY_PAIR_DEFAULTS, {
    transform: readStickyPairOptions,
  });

  protected readonly gaps = GAPS;
  protected readonly pinned = linkedSignal(() => this.options().pinOnPhone);
  /** In the order of the page, which is also the order of the columns. */
  protected readonly parts = computed(() => {
    const isFirst = this.options().sticky === 'first';
    const at = isFirst ? 1 : -1;
    const [before, after] = [this.items().slice(0, at), this.items().slice(at)];
    return [
      { stays: isFirst, items: before },
      { stays: !isFirst, items: after },
    ];
  });
  protected readonly tracks = computed(() => {
    const { share, sticky } = this.options();
    const first = sticky === 'first' ? share : 100 - share;
    return `minmax(0, ${first}fr) minmax(0, ${100 - first}fr)`;
  });
}
