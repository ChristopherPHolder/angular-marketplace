import { Component, computed, inject } from '@angular/core';
import { RouterLinkActive } from '@angular/router';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Navigation } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { STAFF_AREAS } from '../staff-areas';

/** Studio, analytics and the others, as far as this person may open them. */
@Component({
  selector: 'mkt-staff-sections',
  imports: [Icon, MarketLink, RouterLinkActive, TextPipe],
  template: `<nav [attr.aria-label]="'Parts of the back office' | text">
    @for (area of areas(); track area.path) {
      <a [coreMarketLink]="area.path" routerLinkActive="active">
        <ds-icon [name]="area.icon" [size]="18" />
        <span>{{ area.label | text }}</span>
      </a>
    }
  </nav>`,
  styleUrl: './staff-sections.scss',
})
export class StaffSections {
  private readonly items = inject(Navigation).items;
  protected readonly areas = computed(() =>
    STAFF_AREAS.filter((area) =>
      this.items().some(({ path }) => path.startsWith(`${area.path}/`)),
    ),
  );
}
