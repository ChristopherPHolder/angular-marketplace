import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import { Progress } from '@marketplace/design-system/progress';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PeopleStore } from '@marketplace/product/people/data-access';
import {
  QualificationsOptions,
  readQualificationsOptions,
} from '../qualifications-options';
import { QualificationsThing } from '../qualifications-thing';

/** What the people have been trained in. */
@Component({
  selector: 'product-qualifications-widget',
  imports: [EmptyState, ErrorMessage, Icon, LoadingState, Progress, TextPipe],
  templateUrl: './qualifications-widget.html',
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
    ds-icon {
      flex: none;
      color: var(--color-text-muted);
    }
    .there ds-icon {
      color: var(--color-success);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !rows().length))`,
  },
})
export class QualificationsWidget {
  private readonly widget = injectWidget<QualificationsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PeopleStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readQualificationsOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([name = '', there = '']): QualificationsThing => ({
            name,
            there: there === 'yes',
          }),
        )
      : [],
  );
  protected readonly done = computed(
    () => this.rows().filter(({ there }) => there).length,
  );
}
