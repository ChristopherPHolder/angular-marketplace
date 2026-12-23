import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Countdown } from '@marketplace/design-system/countdown';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import {
  TICKET_PAID_WITH_OPTIONS,
  TicketPaidWith,
} from '@marketplace/entities/ticket/model';
import { sumMoney } from '@marketplace/toolkit/money';
import type { Counter } from '@marketplace/venues/box-office/data-access';
import { changeFor, likelyCash } from '@marketplace/venues/box-office/util';
import { NumberField } from '@marketplace/venues/halls/ui';

/** Takes the money while the places wait, and says how much goes back. */
@Component({
  selector: 'venues-desk-payment',
  imports: [
    Alert,
    Button,
    Countdown,
    MoneyPipe,
    NumberField,
    NumberPipe,
    SegmentedControl,
    SegmentedOption,
    TextPipe,
  ],
  templateUrl: './desk-payment.html',
  styleUrl: './desk-payment.scss',
})
export class DeskPayment {
  readonly counter = input.required<Counter>();
  readonly currency = input.required<string>();
  readonly busy = input(false);
  /** Without a way to pay when it costs nothing. */
  readonly paid = output<TicketPaidWith | undefined>();
  readonly dropped = output<void>();
  readonly expired = output<void>();

  private readonly texts = inject(Texts);
  protected readonly ways = TICKET_PAID_WITH_OPTIONS;
  /** What the server says it costs, not what the page thought. */
  protected readonly total = computed(() =>
    sumMoney(
      this.counter().tickets.map(({ price }) => price),
      this.currency(),
    ),
  );
  protected readonly isFree = computed(() => this.total().amount === 0);
  protected readonly toProve = computed(
    () => this.counter().tickets.filter(({ needsProof }) => needsProof).length,
  );
  protected readonly way = signal<TicketPaidWith>('card');
  protected readonly given = linkedSignal(() => this.total().amount);
  protected readonly offers = computed(() => likelyCash(this.total()));
  protected readonly change = computed(() =>
    changeFor(this.total(), this.given()),
  );
  protected readonly canFinish = computed(
    () => this.isFree() || this.way() === 'card' || this.change() !== undefined,
  );
  protected readonly labels = computed(() => ({
    days: this.texts.text('days'),
    hours: this.texts.text('hours'),
    minutes: this.texts.text('min'),
    seconds: this.texts.text('s'),
  }));

  protected choose(way: string | null): void {
    this.way.set(way === 'cash' ? 'cash' : 'card');
  }
}
