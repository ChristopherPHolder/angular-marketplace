import { Component, computed, inject } from '@angular/core';
import { Score } from '@marketplace/core/charts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { PlacesStore } from '@marketplace/warehouse/places/data-access';
import { FreeSpaceOptions, readFreeSpaceOptions } from '../free-space-options';
import { FreeSpacePart } from '../free-space-part';

/** How much room is left, place by place. */
@Component({
  selector: 'warehouse-free-space-widget',
  imports: [Score, TextPipe, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="storagePlaces"
      [heading]="label ? '' : options.title"
      [isEmpty]="!parts().length"
      empty="No storage places are set up yet"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the storage places"
      like="row"
    >
      <ng-template>
        <core-score
          [label]="options.title | text"
          [score]="score()"
          [verdict]="verdict()"
          [parts]="parts()"
        />
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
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
