import {
  Component,
  ElementRef,
  afterRenderEffect,
  booleanAttribute,
  computed,
  contentChildren,
  input,
  model,
  viewChild,
  viewChildren,
} from '@angular/core';
import { FadingEdges } from '@marketplace/design-system/scroll-area';
import { TabKeys } from '../tab-keys/tab-keys';
import { TAB_SELECTION, Tab, TabSelection } from '../tab/tab';

/**
 * Content in the same place, one piece at a time. Tabs that don't fit are swiped
 * to, with the open one in sight.
 */
@Component({
  selector: 'ds-tabs',
  imports: [FadingEdges, TabKeys],
  templateUrl: './tabs.html',
  styleUrl: './tabs.scss',
  providers: [{ provide: TAB_SELECTION, useExisting: Tabs }],
})
export class Tabs implements TabSelection {
  /** What the tabs are about, for people who can't see them. */
  readonly label = input.required<string>();
  readonly look = input<'underline' | 'pills' | 'boxed'>('underline');
  /** Share the whole width between the tabs. */
  readonly stretch = input(false, { transform: booleanAttribute });

  /** The value of the open tab. The first one while it matches none. */
  readonly selected = model<string>();

  protected readonly tabs = contentChildren(Tab);
  private readonly buttons =
    viewChildren<ElementRef<HTMLButtonElement>>('button');
  private readonly edges = viewChild.required(FadingEdges);

  readonly selectedTab = computed(() => {
    const enabled = this.tabs().filter((tab) => !tab.disabled());
    const selected = enabled.find((tab) => tab.value() === this.selected());
    const isWaiting = enabled.some((tab) => !tab.value());
    return selected ?? (isWaiting ? undefined : enabled.at(0));
  });

  constructor() {
    afterRenderEffect(() => {
      const open = this.selectedTab();
      if (open && this.edges().overflows())
        this.edges().show(this.buttonOf(open));
    });
  }

  protected select(tab: Tab): void {
    this.selected.set(tab.value());
    this.buttonOf(tab)?.focus();
  }

  private buttonOf(tab: Tab): HTMLButtonElement | undefined {
    return this.buttons()[this.tabs().indexOf(tab)]?.nativeElement;
  }
}
