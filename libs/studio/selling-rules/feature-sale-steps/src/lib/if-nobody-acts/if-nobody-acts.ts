import { Component, computed, input, signal } from '@angular/core';
import { SellingRules } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import { Timeline, TimelineItem } from '@marketplace/design-system/timeline';
import { ORDER_STATUSES, OrderStatus } from '@marketplace/entities/order/model';
import {
  ifNobodyActs,
  saleSteps,
} from '@marketplace/studio/selling-rules/data-access';

const SAYS = {
  starts: 'It starts to wait',
  reminds: 'Somebody is reminded, and it waits on',
  becomes: 'It becomes this by itself',
};

/** A sale nobody touches, day by day. */
@Component({
  selector: 'studio-if-nobody-acts',
  imports: [FormField, Select, TextPipe, Timeline, TimelineItem],
  templateUrl: './if-nobody-acts.html',
  styleUrl: './if-nobody-acts.scss',
})
export class IfNobodyActs {
  readonly rules = input.required<SellingRules>();

  protected readonly start = signal<string>('placed');
  protected readonly steps = computed(() => saleSteps(this.rules()));
  protected readonly story = computed(() =>
    ifNobodyActs(this.rules(), this.start() as OrderStatus).map(
      ({ day, status, what }) => ({
        day,
        heading:
          ORDER_STATUSES.find(({ value }) => value === status)?.label ?? status,
        says: SAYS[what],
      }),
    ),
  );
}
