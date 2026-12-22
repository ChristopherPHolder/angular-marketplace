import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, linkedSignal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { GAP_SIZES, readStickyPairOptions } from '../sticky-pair-options';
import { splitPair } from '../split-pair';

/**
 * The widget to keep in view is pinned to the top, and the others slide under it.
 * On a small screen that can be in the way, so a button lets go of it.
 */
@Component({
  selector: 'layout-sticky-pair-phone',
  imports: [NgTemplateOutlet, TextPipe],
  template: `
    @if (pair().sticky; as sticky) {
      <div class="sticky" [class.pinned]="pinned()">
        <div class="content">
          <ng-container [ngTemplateOutlet]="sticky.content" />
        </div>
        <button
          type="button"
          [attr.aria-pressed]="pinned()"
          [attr.aria-label]="
            'Keep {name} in view' | text: { name: sticky.label }
          "
          (click)="pinned.set(!pinned())"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 3h6l-1 7 3 3v2H7v-2l3-3zM12 15v6" />
          </svg>
        </button>
      </div>
    }
    @for (item of pair().moving; track item.id) {
      <div class="moving">
        <ng-container [ngTemplateOutlet]="item.content" />
      </div>
    }
  `,
  styleUrl: './sticky-pair-phone.scss',
  host: {
    '[style.--gap]': 'gap()',
    '[style.--offset.px]': 'settings().offset',
  },
})
export class StickyPairPhone {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readStickyPairOptions(this.options()),
  );
  protected readonly gap = computed(() => GAP_SIZES[this.settings().gap]);
  protected readonly pair = computed(() =>
    splitPair(this.items(), this.settings().sticky),
  );
  protected readonly pinned = linkedSignal(() => this.settings().pinOnPhone);
}
