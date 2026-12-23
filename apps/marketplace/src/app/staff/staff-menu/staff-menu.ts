import { Component, computed, inject } from '@angular/core';
import { Navigation } from '@marketplace/core/navigation/data-access';
import { AreaMenu, PlaceFinder } from '@marketplace/core/navigation/ui';
import { StaffPlace } from '../staff-place';

/** The parts of the back office, and a search for people who know where they want to go. */
@Component({
  selector: 'mkt-staff-menu',
  imports: [AreaMenu, PlaceFinder],
  template: `
    <core-area-menu [areas]="place.areas()" [current]="place.area()?.path" />
    <core-place-finder [places]="places()" (chosen)="navigation.open($event)" />
  `,
  styles: `
    :host {
      display: flex;
      align-items: center;
      gap: var(--space);
      min-inline-size: 0;
    }
    core-place-finder {
      flex: none;
    }
  `,
})
export class StaffMenu {
  protected readonly navigation = inject(Navigation);
  protected readonly place = inject(StaffPlace);
  protected readonly places = computed(() =>
    this.place.areas().flatMap((area) =>
      this.place
        .places()
        .filter(({ path }) => path.startsWith(`${area.path}/`))
        .map(({ path, label }) => ({ path, label, area: area.label })),
    ),
  );
}
