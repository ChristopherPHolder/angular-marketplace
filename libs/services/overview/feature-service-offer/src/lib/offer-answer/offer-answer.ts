import { Component, inject, input, output, signal } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { Quote } from '@marketplace/entities/quote/model';
import { OverviewStore } from '@marketplace/services/overview/data-access';

const REASONS = [
  'It costs too much',
  'Somebody else offers more',
  'I don’t need it any more',
  'Something is missing',
] as const;

/**
 * Yes or no to an offer. A yes binds somebody, so it asks once more; a no says
 * why, so the next offer can be better.
 */
@Component({
  selector: 'services-offer-answer',
  imports: [Alert, Button, Dialog, MoneyPipe, Radio, RadioOption, TextPipe],
  templateUrl: './offer-answer.html',
  styleUrl: './offer-answer.scss',
})
export class OfferAnswer {
  private readonly store = inject(OverviewStore);

  readonly offer = input.required<Quote>();
  readonly answered = output<void>();

  protected readonly reasons = REASONS;
  protected readonly isAccepting = signal(false);
  protected readonly isDeclining = signal(false);
  protected readonly why = signal<string>(REASONS[0]);
  protected readonly sending = new Attempt();

  protected async accept(): Promise<void> {
    if (await this.sending.run(() => this.store.accept(this.offer()))) {
      this.isAccepting.set(false);
      this.answered.emit();
    }
  }

  protected async decline(): Promise<void> {
    const sent = this.sending.run(() =>
      this.store.decline(this.offer(), this.why()),
    );
    if (await sent) {
      this.isDeclining.set(false);
      this.answered.emit();
    }
  }
}
