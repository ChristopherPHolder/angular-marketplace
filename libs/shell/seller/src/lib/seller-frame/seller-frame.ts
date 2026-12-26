import { Component, computed, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Modules } from '@marketplace/core/modules/util';
import { OpenPlace } from '@marketplace/core/navigation/data-access';
import { SectionMenu } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { sellerSections } from '../seller-places';

/** Everything a seller works with beside the page they are at, inside the market. */
@Component({
  selector: 'mkt-seller-frame',
  imports: [RouterOutlet, SectionMenu, TextPipe],
  template: `
    @if (hasMenu()) {
      <nav data-stays="shop" [attr.aria-label]="'Your shop' | text">
        <core-section-menu
          folds
          icon="store"
          [sections]="sections()"
          [current]="open.path()"
          [pages]="open.pages()"
        />
      </nav>
    }
    <div><router-outlet /></div>
  `,
  styleUrl: './seller-frame.scss',
  host: { '[class.with-menu]': 'hasMenu()' },
})
export class SellerFrame {
  private readonly modules = inject(Modules);
  private readonly permissions = inject(Permissions);
  protected readonly open = inject(OpenPlace);

  protected readonly sections = computed(() =>
    sellerSections(
      ({ path }) =>
        this.modules.isOn(path) &&
        this.permissions.can(`${path.replace('/', '.')}.view`),
    ),
  );
  /** Who only wants to start selling has nowhere else to go yet. */
  protected readonly hasMenu = computed(
    () => this.sections().flatMap(({ places }) => places).length > 1,
  );
}
