import {
  Component,
  ElementRef,
  computed,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import { DocumentPrinter } from '@marketplace/core/documents/data-access';
import { HandoverForm } from '@marketplace/core/documents/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Order } from '@marketplace/entities/order/model';
import {
  HandoverRecord,
  handoverPaper,
} from '@marketplace/orders/handover/util';

/** It is theirs: the paper of the day, and what to think of next. */
@Component({
  selector: 'orders-handover-done',
  imports: [Alert, Button, HandoverForm, Icon, MarketLink, TextPipe],
  template: `<ds-alert tone="success" [heading]="'It is yours now' | text">{{
      'Print the form for both of you, or save it as a PDF.' | text
    }}</ds-alert>
    <div class="next">
      <button dsButton type="button" (click)="print()">
        <ds-icon name="receipt" />
        {{ 'Print the form' | text }}
      </button>
      <a
        dsButton
        variant="secondary"
        coreMarketLink="orders/handover/transfer-of-ownership"
        [marketLinkParams]="{ orderId: order().id }"
        >{{ 'Write the transfer of ownership' | text }}</a
      >
      @if (canInsure()) {
        <button dsButton variant="secondary" type="button" (click)="insure()">
          {{ 'Insure it from today' | text }}
        </button>
      }
    </div>
    <div class="paper">
      <core-handover-form #form [document]="paper()" />
    </div>`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 5);
    }
    .next {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 3);
    }
    .paper {
      overflow-x: auto;
    }
  `,
})
export class HandoverDone {
  private readonly actions = inject(Actions);
  private readonly printer = inject(DocumentPrinter);
  private readonly texts = inject(Texts);
  private readonly form = viewChild.required('form', { read: ElementRef });

  readonly order = input.required<Order>();
  readonly record = input.required<HandoverRecord>();

  protected readonly paper = computed(() =>
    handoverPaper(
      this.order(),
      this.record(),
      new Date().toISOString().slice(0, 10),
    ),
  );
  protected readonly canInsure = computed(() =>
    this.actions.isAvailable('insurance.quote'),
  );

  protected print(): void {
    this.printer.print(
      this.form().nativeElement as Element,
      this.texts.text('Handover {number}', { number: this.order().number }),
    );
  }

  protected insure(): void {
    void this.actions.run({
      name: 'insurance.quote',
      params: {
        orderId: this.order().id,
        listingId: this.order().lines[0]?.listingId ?? '',
      },
    });
  }
}
