import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Role } from '@marketplace/entities/role/model';
import { RoleTitlePipe } from '@marketplace/entities/role/ui';

/** Tells one of the roles from the others. */
@Component({
  selector: 'organization-company-roles-page-item',
  imports: [Icon, MarketLink, RoleTitlePipe],
  template: `<span class="mark"><ds-icon name="user" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="'organization/roles/company-role/' + role().id"
        >{{ role() | roleTitle }}</a
      >
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
  `,
})
export class CompanyRolesPageItem {
  readonly role = input.required<Role>();
}
