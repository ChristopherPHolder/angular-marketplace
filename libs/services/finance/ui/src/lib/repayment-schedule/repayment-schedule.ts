import { Component, computed, input, linkedSignal } from '@angular/core';
import {
  AmountPipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { Payment, byYear } from '@marketplace/services/finance/util';
import { addMonths } from '@marketplace/toolkit/dates';

/** Every payment of a loan. One line a year, and its months when somebody asks. */
@Component({
  selector: 'services-repayment-schedule',
  imports: [AmountPipe, DatePipe, Icon, Table, TableContainer, TextPipe],
  templateUrl: './repayment-schedule.html',
  styleUrl: './repayment-schedule.scss',
})
export class RepaymentSchedule {
  readonly payments = input.required<readonly Payment[]>();
  /** The day of the first payment. Without one, months are only counted. */
  readonly start = input<string>();
  /** How many of them are paid. */
  readonly paid = input(0);

  protected readonly years = computed(() => byYear(this.payments()));
  /** The year somebody is in, or none before it begins. */
  protected readonly open = linkedSignal(() =>
    this.paid() ? Math.floor(this.paid() / 12) + 1 : 0,
  );

  protected toggle(year: number): void {
    this.open.update((open) => (open === year ? 0 : year));
  }

  protected dateOf(month: number): string {
    return addMonths(this.start() ?? '', month - 1);
  }
}
