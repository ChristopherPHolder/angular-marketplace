import { Component, computed, inject, signal } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Progress } from '@marketplace/design-system/progress';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { GuidanceStore } from '@marketplace/product/guidance/data-access';
import { WarningOptions, readWarningOptions } from '../warning-options';
import { WarningThing } from '../warning-thing';

/** What to watch out for before using it. */
@Component({
  selector: 'product-warning-widget',
  imports: [
    Checkbox,
    EmptyState,
    ErrorMessage,
    LoadingState,
    Progress,
    TextPipe,
  ],
  templateUrl: './warning-widget.html',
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
    .count {
      display: grid;
      grid-template-columns: 1fr auto;
      align-items: center;
      gap: calc(var(--space) * 3);
      max-inline-size: 26rem;
      margin-block-end: calc(var(--space) * 3);
    }
    ul {
      margin: 0;
      padding: 0;
      columns: 16rem;
      column-gap: calc(var(--space) * 8);
      list-style: none;
    }
    li {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0 calc(var(--space) * 2);
      break-inside: avoid;
      padding-block: calc(var(--space) * 1.5);
    }
    small {
      flex-basis: 100%;
      padding-inline-start: calc(var(--space) * 6);
      color: var(--color-text-muted);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !rows().length))`,
  },
})
export class WarningWidget {
  private readonly widget = injectWidget<WarningOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(GuidanceStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readWarningOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([name = '', text = '']): WarningThing => ({ name, text }),
        )
      : [],
  );
  private readonly ticked = signal<ReadonlySet<string>>(new Set());
  protected readonly things = computed(() =>
    this.rows().map((row) => ({ ...row, there: this.ticked().has(row.name) })),
  );

  protected toggle(name: string): void {
    this.ticked.update((ticked) => {
      const next = new Set(ticked);
      if (!next.delete(name)) next.add(name);
      return next;
    });
  }
  protected readonly done = computed(
    () => this.things().filter(({ there }) => there).length,
  );
}
