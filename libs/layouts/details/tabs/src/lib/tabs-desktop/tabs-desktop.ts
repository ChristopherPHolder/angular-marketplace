import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  computed,
  ElementRef,
  input,
  linkedSignal,
  viewChildren,
} from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readTabsOptions } from '../tabs-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

const TABS = [
  { slot: 'main', label: 'Details' },
  { slot: 'side', label: 'Good to know' },
  { slot: 'related', label: 'Similar' },
] as const;

/** Everything important fits one screen. The rest is one click away in tabs above or beside it. */
@Component({
  selector: 'layout-details-tabs-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './tabs-desktop.html',
  styleUrl: './tabs-desktop.scss',
  host: { '[attr.data-list]': 'settings().list' },
})
export class TabsDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() => readTabsOptions(this.options()));

  protected readonly id = `layout-tab-${count++}-`;
  protected readonly chosen = linkedSignal<string>(() => this.settings().first);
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
    const from = tabs.findIndex(({ slot }) => slot === this.open());
    const to = Math.min(tabs.length - 1, Math.max(0, from + by));
    if (!tabs[to]) return;
    this.chosen.set(tabs[to].slot);
    if (focus) this.buttons()[to].nativeElement.focus();
  }
}
