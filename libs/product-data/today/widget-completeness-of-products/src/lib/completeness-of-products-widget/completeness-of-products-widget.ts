import { Component, computed, inject } from '@angular/core';
import { Score } from '@marketplace/core/charts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { TodayStore } from '@marketplace/product-data/today/data-access';
import {
  CompletenessOfProductsOptions,
  readCompletenessOfProductsOptions,
} from '../completeness-of-products-options';
import { CompletenessOfProductsPart } from '../completeness-of-products-part';

/** How complete the descriptions of items are. */
@Component({
  selector: 'product-data-completeness-of-products-widget',
  imports: [Score, TextPipe, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="items"
      [heading]="label ? '' : options.title"
      [isEmpty]="!parts().length"
      empty="There are no items yet"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the items"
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
export class CompletenessOfProductsWidget {
  private readonly widget = injectWidget<CompletenessOfProductsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TodayStore);
  protected readonly options = readCompletenessOfProductsOptions(
    this.widget.options,
  );
  protected readonly items = this.store.list(() => ({
    sort: 'completeness',
    pageSize: 8,
  }));
  protected readonly parts = computed(
    (): readonly CompletenessOfProductsPart[] =>
      (this.items.hasValue() ? (this.items.value()?.items ?? []) : []).map(
        ({ name, completeness }) => ({
          name,
          share: completeness,
          text: 'How much of it is filled in',
        }),
      ),
  );
  protected readonly score = computed(() => {
    const parts = this.parts();
    return Math.round(
      parts.reduce((sum, { share }) => sum + share, 0) / (parts.length || 1),
    );
  });
  protected readonly verdict = computed(() =>
    this.score() >= 75
      ? 'Almost everything is there'
      : this.score() >= 50
        ? 'Most of it is there'
        : 'Much is still missing',
  );
}
