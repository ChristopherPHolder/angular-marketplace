import { Component, computed, inject } from '@angular/core';
import { Score } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PlacesStore } from '@marketplace/warehouse/places/data-access';
import { FreeSpaceOptions, readFreeSpaceOptions } from '../free-space-options';
import { FreeSpacePart } from '../free-space-part';

/** How much room is left, place by place. */
@Component({
  selector: 'warehouse-free-space-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, Score, TextPipe],
  template: `@if (storagePlaces.hasValue()) {
      @if (!parts().length) {
        <ds-empty-state
          [heading]="'No storage places are set up yet' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-score
          [label]="options.title | text"
          [score]="score()"
          [verdict]="verdict()"
          [parts]="parts()"
        />
      }
    } @else if (storagePlaces.error()) {
      <core-error-message
        message="We couldn’t load the storage places"
        (retry)="storagePlaces.reload()"
      />
    } @else {
      <ds-loading-state like="row" [label]="'Loading' | text" />
    }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((storagePlaces.hasValue() && !parts().length))`,
  },
})
export class FreeSpaceWidget {
  private readonly widget = injectWidget<FreeSpaceOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PlacesStore);
  protected readonly options = readFreeSpaceOptions(this.widget.options);
  protected readonly storagePlaces = this.store.list(() => ({ pageSize: 12 }));
  protected readonly parts = computed((): readonly FreeSpacePart[] =>
    (this.storagePlaces.hasValue()
      ? (this.storagePlaces.value()?.items ?? [])
      : []
    )
      .filter(({ capacity }) => capacity > 0)
      .map(({ code, capacity, used }) => ({
        name: code,
        share: Math.max(0, Math.round((1 - used / capacity) * 100)),
        text: 'Free in this place',
      })),
  );
  protected readonly score = computed(() => {
    const parts = this.parts();
    return Math.round(
      parts.reduce((sum, { share }) => sum + share, 0) / (parts.length || 1),
    );
  });
  protected readonly verdict = computed(() =>
    this.score() >= 75
      ? 'There is plenty of room'
      : this.score() >= 50
        ? 'There is room for some more'
        : 'It is getting tight',
  );
}
