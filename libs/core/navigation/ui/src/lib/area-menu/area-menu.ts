import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Dropdown } from '@marketplace/design-system/dropdown';
import { Icon, IconName } from '@marketplace/design-system/icon';
import { MenuGroup, MenuItem } from '@marketplace/design-system/menu';
import { groupBy } from '@marketplace/toolkit/collections';
import { MarketLink } from '../market-link/market-link';

/** A part of the back office, such as the warehouse. */
export interface WorkArea {
  readonly path: string;
  readonly label: string;
  readonly icon: IconName;
  /** Areas with the same one stand together. */
  readonly group: string;
}

/** Says which part of the back office is open, and leads to the others. */
@Component({
  selector: 'core-area-menu',
  imports: [Dropdown, Icon, MarketLink, MenuGroup, MenuItem, TextPipe],
  template: `
    @if (areas().length > 1) {
      <ds-dropdown [label]="'Go to another part' | text">
        <span slot="trigger" class="current">
          <ds-icon [name]="area()?.icon ?? 'grid'" [size]="18" />
          <span>{{ area()?.label ?? 'Parts' | text }}</span>
          <ds-icon name="chevron-down" [size]="16" />
        </span>
        @for (group of groups(); track group.label) {
          <ds-menu-group [label]="group.label | text">
            @for (one of group.areas; track one.path) {
              <a dsMenuItem [icon]="one.icon" [coreMarketLink]="one.path">{{
                one.label | text
              }}</a>
            }
          </ds-menu-group>
        }
      </ds-dropdown>
    } @else if (area(); as area) {
      <span class="current">
        <ds-icon [name]="area.icon" [size]="18" />
        <span>{{ area.label | text }}</span>
      </span>
    }
  `,
  styleUrl: './area-menu.scss',
})
export class AreaMenu {
  /** Only those this person may open. */
  readonly areas = input.required<readonly WorkArea[]>();
  /** The path of the open one. */
  readonly current = input<string>();

  protected readonly area = computed(() =>
    this.areas().find(({ path }) => path === this.current()),
  );
  protected readonly groups = computed(() =>
    [...groupBy(this.areas(), ({ group }) => group)].map(([label, areas]) => ({
      label,
      areas,
    })),
  );
}
