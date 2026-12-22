import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Uploads } from '@marketplace/core/media/data-access';
import { PictureUploads } from '@marketplace/core/media/ui';
import { Navigation } from '@marketplace/core/navigation/data-access';
import { Session } from '@marketplace/core/session/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { Textarea } from '@marketplace/design-system/textarea';
import { ClaimReason, ClaimWish } from '@marketplace/entities/claim/model';
import { Order } from '@marketplace/entities/order/model';
import { ReturnsStore } from '@marketplace/orders/returns/data-access';
import {
  ReturnedQuantities,
  listReturned,
  moneyBackFor,
  needsPhotos,
} from '@marketplace/orders/returns/util';
import { ReturnLines } from '../return-lines/return-lines';
import { ReturnMoneyView } from '../return-money-view/return-money-view';
import { ReturnReason } from '../return-reason/return-reason';

const WISHES = [
  { value: 'refund', label: 'My money back' },
  { value: 'replacement', label: 'The same again, but whole' },
] as const satisfies readonly { value: ClaimWish; label: string }[];

/** The seller has three days to answer. */
const DAYS_TO_ANSWER = 3;

/** Asks what goes back and why, and shows what comes back for it. */
@Component({
  selector: 'orders-return-form',
  imports: [
    Alert,
    Button,
    FormField,
    PictureUploads,
    Radio,
    RadioOption,
    ReturnLines,
    ReturnMoneyView,
    ReturnReason,
    TextPipe,
    Textarea,
  ],
  templateUrl: './return-form.html',
  styleUrl: './return-form.scss',
  providers: [Uploads],
})
export class ReturnForm {
  private readonly store = inject(ReturnsStore);
  private readonly session = inject(Session);
  private readonly navigation = inject(Navigation);
  protected readonly uploads = inject(Uploads);

  readonly order = input.required<Order>();

  /** With only one thing in the order, that is what goes back. */
  protected readonly quantities = linkedSignal<ReturnedQuantities>(() => {
    const { lines } = this.order();
    return lines.map(({ quantity }) => (lines.length === 1 ? quantity : 0));
  });
  protected readonly reason = signal<ClaimReason | undefined>(undefined);
  protected readonly words = signal('');
  protected readonly wish = signal<string>('refund');
  protected readonly wishes = WISHES;

  protected readonly photosNeeded = computed(() => needsPhotos(this.reason()));
  protected readonly wasSent = signal(false);
  protected readonly sending = new Attempt();
  /** What is still missing, the first thing first. */
  protected readonly missing = computed(() => {
    if (!this.quantities().some(Boolean)) return 'Choose what goes back';
    if (!this.reason()) return 'Say why you send it back';
    if (this.uploads.isBusy()) return 'Your photos are still on their way';
    if (this.photosNeeded() && !this.uploads.pictures().length) {
      return 'Add at least one photo of what is wrong';
    }
    return undefined;
  });

  protected async send(event: Event): Promise<void> {
    event.preventDefault();
    this.wasSent.set(true);
    const reason = this.reason();
    if (this.missing() || !reason) return;
    await this.sending.run(async () => {
      const { id } = await this.store.open({
        orderId: this.order().id,
        openedById: this.session.user()?.id ?? '',
        subject: listReturned(this.order().lines, this.quantities()),
        description: this.words().trim(),
        reason,
        wish: reason === 'changed-mind' ? 'refund' : this.chosenWish(),
        amount: moneyBackFor(this.order(), this.quantities()).total,
        evidence: this.photosNeeded() ? this.uploads.pictures() : [],
        answerBy: new Date(
          Date.now() + DAYS_TO_ANSWER * 86_400_000,
        ).toISOString(),
      });
      await this.navigation.open(`orders/returns/return-label/${id}`);
    });
  }

  private chosenWish(): ClaimWish {
    return WISHES.find(({ value }) => value === this.wish())?.value ?? 'refund';
  }
}
