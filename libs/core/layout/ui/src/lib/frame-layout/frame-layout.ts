import { Component, computed, contentChildren, inject } from '@angular/core';
import { MarketStore, forScreen } from '@marketplace/core/configuration/util';
import {
  LayoutRegistry,
  LayoutSlots,
  ScreenSize,
} from '@marketplace/core/layout/util';
import { LayoutOutlet } from '../layout-outlet/layout-outlet';
import { Slot } from '../slot/slot';

/** What a frame can hold, in reading order. */
const SLOTS = ['header', 'navigation', 'main', 'aside', 'footer'];

/**
 * The market's frame around every page, one `coreSlot` for each of `header`,
 * `navigation`, `main`, `aside` and `footer`:
 *
 * ```html
 * <core-frame-layout>
 *   <ng-template coreSlot="main"><router-outlet /></ng-template>
 * </core-frame-layout>
 * ```
 */
@Component({
  selector: 'core-frame-layout',
  imports: [LayoutOutlet],
  template: `
    <core-layout-outlet
      [name]="'frame/' + name()"
      [layout]="frame()"
      [inputs]="inputs"
      [contents]="contents()"
    />
  `,
  styles: ':host { display: block; }',
})
export class FrameLayout {
  private readonly market = inject(MarketStore);
  private readonly layouts = inject(LayoutRegistry);
  private readonly screen = inject(ScreenSize).screen;
  private readonly fixed = contentChildren(Slot);

  protected readonly name = computed(() =>
    forScreen(this.market.configuration().frame, this.screen()),
  );
  protected readonly frame = computed(() =>
    this.layouts.find('frame', this.name(), this.screen()),
  );
  private readonly slots = computed<LayoutSlots>(() =>
    Object.fromEntries(
      this.fixed().map((slot) => [slot.coreSlot(), slot.template]),
    ),
  );
  protected readonly inputs = computed(() => ({
    slots: this.slots(),
    options: {},
  }));
  protected readonly contents = computed(() =>
    SLOTS.flatMap((name) => this.slots()[name] ?? []),
  );
}
