import { Component, computed, input, signal } from '@angular/core';
import { RouterLinkActive } from '@angular/router';
import { SpeculativeLink } from '@rx-angular/speculative-link';
import { NavigationItem } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon, IconName, isIconName } from '@marketplace/design-system/icon';
import { MarketLink } from '../market-link/market-link';

/**
 * A market's menu, in a header, a side menu or a bar at the bottom. A plain
 * list: the frame puts it in a `<nav>` with a name.
 */
@Component({
  selector: 'core-menu-list',
  imports: [Icon, MarketLink, RouterLinkActive, SpeculativeLink, TextPipe],
  templateUrl: './menu-list.html',
  styleUrl: './menu-list.scss',
  host: { '[attr.data-arrange]': 'arrange()' },
})
export class MenuList {
  /** What to show: `Navigation` in `core/navigation/data-access` has them. */
  readonly items = input.required<readonly NavigationItem[]>();
  /** `tabs` spreads the items over the full width, with the icon on top. */
  readonly arrange = input<'row' | 'column' | 'tabs'>('row');

  protected readonly links = computed(() =>
    this.items().map((item) => ({
      ...item,
      icon: knownIcon(item.icon),
      children: item.children ?? [],
    })),
  );
  /** The item whose own list is open. A mouse opens it without a click. */
  protected readonly opened = signal<string | undefined>(undefined);

  protected toggle(label: string): void {
    this.opened.update((opened) => (opened === label ? undefined : label));
  }

  /** The list closes, also for somebody whose mouse is still on it. */
  protected leave(event: Event): void {
    this.opened.set(undefined);
    if (event.currentTarget instanceof HTMLElement) event.currentTarget.blur();
  }
}

/** The name comes from the configuration. */
function knownIcon(name = ''): IconName | undefined {
  return isIconName(name) ? name : undefined;
}
