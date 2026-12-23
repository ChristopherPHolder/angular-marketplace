import {
  Component,
  ElementRef,
  computed,
  inject,
  linkedSignal,
  signal,
  viewChild,
} from '@angular/core';
import { DocumentPrinter } from '@marketplace/core/documents/data-access';
import { ShippingLabel } from '@marketplace/core/documents/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectAddressValues } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ShippingStore } from '@marketplace/selling/shipping/data-access';
import {
  LabelsAnswer,
  ParcelLabel,
  labelDocuments,
  labelProblem,
} from '@marketplace/selling/shipping/util';
import { DropList } from '../drop-list/drop-list';
import { LabelRow, Weighed } from '../label-row/label-row';

/** Weigh, print, stick them on, hand them over. In this order, on one page. */
@Component({
  selector: 'selling-shipping-labels-page',
  imports: [
    Alert,
    Button,
    DropList,
    EmptyState,
    LabelRow,
    LoadFailure,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    ShippingLabel,
    Slot,
    TextPipe,
  ],
  templateUrl: './shipping-labels-page.html',
  styleUrl: './shipping-labels-page.scss',
})
export class ShippingLabelsPage {
  private readonly store = inject(ShippingStore);
  private readonly printer = inject(DocumentPrinter);
  private readonly texts = inject(Texts);
  private readonly paper = viewChild<ElementRef<HTMLElement>>('paper');

  /** `?orders=demo:1,demo:2`, from the list of sales. Without it, all that wait. */
  protected readonly address = injectAddressValues(() => ({ orders: '' }));
  protected readonly answer = this.store.labels(
    () => this.address.values().orders,
  );
  private readonly found = computed(() =>
    this.answer.hasValue() ? this.answer.value() : undefined,
  );
  /** What isn't printed. New ones are, so nobody forgets one. */
  private readonly left = signal<ReadonlySet<string>>(new Set());
  protected readonly chosen = computed(() =>
    (this.found()?.labels ?? []).filter((label) => this.isChosen(label)),
  );
  protected readonly documents = computed(() =>
    this.chosen().flatMap((label) =>
      labelDocuments(label, (weight) => this.texts.amount(weight, 'kg')),
    ),
  );
  /** Asks whether they left, once they were printed. */
  protected readonly wasPrinted = linkedSignal({
    source: () => this.address.values().orders,
    computation: () => false,
  });
  protected readonly handedOver = signal(0);
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({ title: 'Shipping labels', isPrivate: true }));
  }

  protected isChosen(label: ParcelLabel): boolean {
    return !this.left().has(label.shipmentId) && !labelProblem(label);
  }

  protected choose({ shipmentId }: ParcelLabel, isChosen: boolean): void {
    this.left.update((left) => {
      const next = new Set(left);
      if (isChosen) next.delete(shipmentId);
      else next.add(shipmentId);
      return next;
    });
  }

  /** On the label at once. Only what is possible is kept. */
  protected async weigh(label: ParcelLabel, changes: Weighed): Promise<void> {
    const weighed = { ...label, ...changes };
    this.answer.update(
      (answer): LabelsAnswer | undefined =>
        answer && {
          ...answer,
          labels: answer.labels.map((one) => (one === label ? weighed : one)),
        },
    );
    if (labelProblem(weighed)) return;
    await this.work.run(() => this.store.weigh(label, changes));
  }

  protected pack(orders: LabelsAnswer['notPacked']): Promise<boolean> {
    return this.work.run(() => this.store.pack(orders));
  }

  protected print(): void {
    const paper = this.paper()?.nativeElement;
    if (!paper) return;
    this.printer.print(paper, this.texts.text('Shipping labels'));
    this.wasPrinted.set(true);
  }

  protected async handOver(): Promise<void> {
    const labels = this.chosen();
    if (await this.work.run(() => this.store.handOver(labels))) {
      this.handedOver.set(labels.length);
      this.wasPrinted.set(false);
    }
  }
}
