import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  computed,
  ElementRef,
  input,
  linkedSignal,
  viewChildren,
} from '@angular/core';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SwipeArea } from '@marketplace/core/motion/ui';
import { DEFAULTS, readOptions } from '../tabs-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;
const TABS = [
  { slot: 'main', label: 'Details' },
  { slot: 'side', label: 'Good to know' },
  { slot: 'related', label: 'Similar' },
] as const;

/**
 * Everything important fits one screen, and the rest is one click away in tabs. On
 * a phone they stick to the top, swiping goes from one to the next, and the
 * buttons wait at the bottom.
 */
@Component({
  selector: 'layout-details-tabs',
  imports: [NgTemplateOutlet, SwipeArea, TextPipe],
  templateUrl: './tabs.html',
  styleUrl: './tabs.scss',
  host: { '[attr.data-list]': 'options().list' },
})
export class Tabs {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(DEFAULTS, { transform: readOptions });

  protected readonly id = `layout-tab-${count++}-`;
  protected readonly chosen = linkedSignal<string>(() => this.options().first);
  protected readonly tabs = computed(() =>
    TABS.filter(({ slot }) => this.slots()[slot]),
  );
  /** Nobody filled the chosen one? Then the first that has something. */
  protected readonly open = computed(() => {
    const tabs = this.tabs();
    return (tabs.find(({ slot }) => slot === this.chosen()) ?? tabs[0])?.slot;
  });
  private readonly buttons = viewChildren<ElementRef<HTMLElement>>('tabButton');

  protected move(by: number, focus = true): void {
    const tabs = this.tabs();
    const to = tabs.findIndex(({ slot }) => slot === this.open()) + by;
    if (!tabs[to]) return;
    this.chosen.set(tabs[to].slot);
    if (focus) this.buttons()[to].nativeElement.focus();
  }
}
