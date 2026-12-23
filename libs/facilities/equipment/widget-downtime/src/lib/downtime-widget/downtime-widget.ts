import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { EquipmentStore } from '@marketplace/facilities/equipment/data-access';
import { DowntimeOptions, readDowntimeOptions } from '../downtime-options';

/** How much equipment has been retired. */
@Component({
  selector: 'facilities-downtime-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (assets.hasValue()) {
      @if (!assets.value().items.length) {
        <ds-empty-state
          [heading]="'There is no equipment' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="retired"
          open="in use"
        />
      }
    } @else if (assets.error()) {
      <core-error-message
        message="We couldn’t load the things to lend"
        (retry)="assets.reload()"
      />
    } @else {
      <ds-loading-state like="bar" [label]="'Loading' | text" />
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
    '[hidden]': `options.whenEmpty === 'hide' && ((assets.hasValue() && !assets.value().items.length))`,
  },
})
export class DowntimeWidget {
  private readonly widget = injectWidget<DowntimeOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(EquipmentStore);
  protected readonly options = readDowntimeOptions(this.widget.options);
  protected readonly assets = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.assets.hasValue() ? (this.assets.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'retired')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
