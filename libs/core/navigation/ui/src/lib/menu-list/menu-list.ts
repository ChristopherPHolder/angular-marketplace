import { Component, computed, input } from '@angular/core';
import { RouterLinkActive } from '@angular/router';
import { NavigationItem } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon, IconName, isIconName } from '@marketplace/design-system/icon';
import { MarketLink } from '../market-link/market-link';

/** A market's menu, in a header, a side menu or a bar at the bottom. */
@Component({
  selector: 'core-menu-list',
  imports: [Icon, MarketLink, RouterLinkActive, TextPipe],
  templateUrl: './menu-list.html',
  styleUrl: './menu-list.scss',
  host: { '[attr.data-arrange]': 'arrange()' },
})
export class MenuList {
  /** What to show: `Navigation` in `core/navigation/data-access` has them. */
  readonly items = input.required<readonly NavigationItem[]>();
  /** In English. Tells this menu from the others on the page. */
  readonly label = input.required<string>();
  /** `tabs` spreads the items over the full width, with the icon on top. */
  readonly arrange = input<'row' | 'column' | 'tabs'>('row');

  protected readonly links = computed(() =>
    this.items().map((item) => ({ ...item, icon: knownIcon(item.icon) })),
  );
}

/** The name comes from the configuration. */
function knownIcon(name = ''): IconName | undefined {
  return isIconName(name) ? name : undefined;
}
