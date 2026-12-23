import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  ITEM_STATUSES,
  Item,
  ItemStatus,
} from '@marketplace/entities/item/model';

const WAY: readonly ItemStatus[] = ['draft', 'review', 'approved'];

/** What there is to know about this item. */
@Component({
  selector: 'cross-border-classification-record-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="item().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (item().description; as description) {
      <section>
        <h2>{{ 'Description' | text }}</h2>
        <p>{{ description }}</p>
      </section>
    } `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class ClassificationRecordPageStory {
  readonly item = input.required<Item>();

  protected readonly statuses = ITEM_STATUSES;
  protected readonly way = WAY;
}
