import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { Navigation } from '@marketplace/core/navigation/data-access';
import { MenuList } from '@marketplace/core/navigation/ui';
import { filter, map } from 'rxjs';

/** The pages of the part somebody works in: a strip on a phone, a column on a large screen. */
@Component({
  selector: 'mkt-staff-menu',
  imports: [MenuList],
  template: `<core-menu-list
    class="mkt-menu"
    arrange="row"
    data-when-wide="rail"
    [items]="items()"
  />`,
})
export class StaffMenu {
  private readonly navigation = inject(Navigation);
  private readonly router = inject(Router);
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(({ urlAfterRedirects }) => urlAfterRedirects),
    ),
    {
      initialValue:
        this.router.currentNavigation()?.finalUrl?.toString() ??
        this.router.url,
    },
  );

  protected readonly items = computed(() => {
    const [, , area] = this.url().split(/[/?#]/);
    return this.navigation
      .items()
      .filter(({ path }) => path.startsWith(`${area}/`));
  });
}
