import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Modules } from '@marketplace/core/modules/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { filter, map } from 'rxjs';
import {
  AccountMenuOptions,
  readAccountMenuOptions,
} from '../account-menu-options';
import { ownPlaceAt, ownSections } from '../own-places';

/**
 * Beside a page about oneself: everything else that is mine, whichever area it
 * comes from. Nothing for visitors, who have none of it. The page around it is
 * the `<nav>`.
 */
@Component({
  selector: 'account-menu-widget',
  imports: [MarketLink, TextPipe],
  template: `
    @if (user()) {
      @for (section of sections(); track section.label) {
        <h2>{{ section.label | text }}</h2>
        <ul role="list">
          @for (place of section.places; track place.path) {
            <li>
              <a
                [coreMarketLink]="place.path"
                [attr.aria-current]="place.path === current() ? 'page' : null"
                >{{ place.label | text }}</a
              >
            </li>
          }
        </ul>
      }
    }
  `,
  styleUrl: './account-menu-widget.scss',
  host: { '[attr.data-look]': 'options.look' },
})
export class AccountMenuWidget {
  private readonly modules = inject(Modules);
  private readonly router = inject(Router);
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(({ urlAfterRedirects }) => urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  protected readonly user = inject(Session).user;
  protected readonly options = readAccountMenuOptions(
    injectWidget<AccountMenuOptions>().options,
  );
  protected readonly sections = computed(() =>
    ownSections((module) => this.modules.isOn(module)),
  );
  protected readonly current = computed(() => {
    // While the first page is drawn, there is no address yet but one on its way.
    const url = this.router.currentNavigation()?.finalUrl ?? this.url();
    const [, , ...path] = url.toString().split(/[?#]/)[0].split('/');
    return ownPlaceAt(this.sections(), path.join('/'));
  });
}
