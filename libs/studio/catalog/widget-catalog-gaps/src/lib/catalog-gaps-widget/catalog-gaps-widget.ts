import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Meter } from '@marketplace/design-system/meter';
import { Skeleton } from '@marketplace/design-system/skeleton';
import {
  CatalogStore,
  KindAnswers,
} from '@marketplace/studio/catalog/data-access';

/** More than that is a list nobody reads. */
const MOST = 5;

/** What sellers leave out most often, so that buyers miss it. */
@Component({
  selector: 'studio-catalog-gaps-widget',
  imports: [Meter, Skeleton, TextPipe],
  template: `<h2>{{ 'What listings don’t say' | text }}</h2>
    @if (gaps(); as gaps) {
      @for (gap of gaps; track gap.name) {
        <ds-meter
          [label]="gap.label | text"
          [value]="gap.said"
          [max]="gap.read"
          [valueText]="
            '{said} of {read}' | text: { said: gap.said, read: gap.read }
          "
        />
      } @empty {
        <p>{{ 'Every listing answers everything it is asked.' | text }}</p>
      }
    } @else {
      <ds-skeleton shape="block" height="8rem" />
    }`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 3);
    }
    h2,
    p {
      margin: 0;
    }
    h2 {
      font-size: 1.125rem;
    }
  `,
})
export class CatalogGapsWidget {
  private readonly store = inject(CatalogStore);
  private readonly known = inject(KindAnswers).of(
    () => this.store.kind()?.name,
  );
  /** The worst first, about the kind that is open. */
  protected readonly gaps = computed(() => {
    const known = this.known();
    if (!known) return undefined;
    return (this.store.kind()?.attributes ?? [])
      .map(({ name, label }) => ({
        name,
        label,
        said: known.answered(name),
        read: known.read,
      }))
      .filter(({ said, read }) => said < read)
      .toSorted((one, other) => one.said - other.said)
      .slice(0, MOST);
  });
}
