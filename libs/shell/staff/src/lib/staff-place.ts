import { Service, computed, inject } from '@angular/core';
import {
  Navigation,
  OpenPlace,
} from '@marketplace/core/navigation/data-access';
import { STAFF_AREAS, sectionsOf } from './staff-areas';

/** Where somebody works right now, and where else they could go. */
@Service()
export class StaffPlace {
  private readonly open = inject(OpenPlace);

  /** Every domain this person may open. */
  readonly places = inject(Navigation).items;
  readonly areas = computed(() =>
    STAFF_AREAS.filter(({ path: area }) =>
      this.places().some(({ path }) => path.startsWith(`${area}/`)),
    ),
  );
  readonly area = computed(() =>
    this.areas().find(({ path }) => path === this.open.area()),
  );
  readonly path = this.open.path;
  readonly pages = this.open.pages;
  readonly sections = computed(() => {
    const area = this.area();
    if (!area) return [];
    const inside = this.places().filter(({ path }) =>
      path.startsWith(`${area.path}/`),
    );
    return sectionsOf(area, inside);
  });
}
