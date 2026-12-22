import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { ChoicePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Uploads } from '@marketplace/core/media/data-access';
import { PictureUploads } from '@marketplace/core/media/ui';
import { Navigation } from '@marketplace/core/navigation/data-access';
import { Session } from '@marketplace/core/session/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { Textarea } from '@marketplace/design-system/textarea';
import {
  CLAIM_WISH_OPTIONS,
  ClaimWish,
} from '@marketplace/entities/claim/model';
import { Order } from '@marketplace/entities/order/model';
import { ClaimsStore } from '@marketplace/orders/claims/data-access';
import { problemsWith } from '@marketplace/orders/claims/util';
import { ClaimAmount, partOf } from '../claim-amount/claim-amount';

/** The seller has three days to answer. */
const DAYS_TO_ANSWER = 3;
/** Shorter than that helps nobody. */
const FEWEST_LETTERS = 10;

/** Asks only what fits the problem, and sends it to the seller. */
@Component({
  selector: 'orders-claim-form',
  imports: [
    Alert,
    Button,
    ChoicePipe,
    ClaimAmount,
    FormField,
    PictureUploads,
    Radio,
    RadioOption,
    TextPipe,
    Textarea,
  ],
  templateUrl: './claim-form.html',
  styleUrl: './claim-form.scss',
  providers: [Uploads],
})
export class ClaimForm {
  private readonly store = inject(ClaimsStore);
  private readonly session = inject(Session);
  private readonly navigation = inject(Navigation);
  protected readonly uploads = inject(Uploads);

  readonly order = input.required<Order>();
  /** The wish somebody came with, such as `repair` from the warranty. */
  readonly asked = input<string>();

  protected readonly problems = computed(() => problemsWith(this.order()));
  /** Chosen already where the wish fits one problem only. */
  protected readonly reason = linkedSignal<string>(() => {
    const fitting = this.problems().filter((problem) =>
      this.wishIn(problem.wishes),
    );
    return fitting.length === 1 ? fitting[0].reason : '';
  });
  protected readonly problem = computed(() =>
    this.problems().find(({ reason }) => reason === this.reason()),
  );
  protected readonly words = signal('');
  /** Back to the first one that fits when the problem changes. */
  protected readonly wish = linkedSignal<string>(() => {
    const wishes = this.problem()?.wishes ?? [];
    return this.wishIn(wishes) ?? wishes[0] ?? '';
  });
  protected readonly wishNames = CLAIM_WISH_OPTIONS;
  protected readonly share = signal(30);

  protected readonly wasSent = signal(false);
  protected readonly sending = new Attempt();
  /** What is still missing, the first thing first. */
  protected readonly missing = computed(() => {
    const problem = this.problem();
    if (!problem) return 'Choose what is wrong';
    if (this.words().trim().length < FEWEST_LETTERS) {
      return 'Say in a sentence or two what happened';
    }
    if (this.uploads.isBusy()) return 'Your photos are still on their way';
    if (problem.needsPhotos && !this.uploads.pictures().length) {
      return 'Add at least one photo of what is wrong';
    }
    return undefined;
  });

  protected async send(event: Event): Promise<void> {
    event.preventDefault();
    this.wasSent.set(true);
    const problem = this.problem();
    const wish = problem?.wishes.find((one) => one === this.wish());
    if (this.missing() || !problem || !wish) return;
    const { id: orderId, total } = this.order();
    await this.sending.run(async () => {
      const { id } = await this.store.open({
        orderId,
        openedById: this.session.user()?.id ?? '',
        subject: problem.label,
        description: this.words().trim(),
        reason: problem.reason,
        wish,
        amount: wish === 'partial-refund' ? partOf(total, this.share()) : total,
        evidence: problem.needsPhotos ? this.uploads.pictures() : [],
        answerBy: new Date(
          Date.now() + DAYS_TO_ANSWER * 86_400_000,
        ).toISOString(),
      });
      await this.navigation.open(`orders/claims/claim/${id}`);
    });
  }

  private wishIn(wishes: readonly ClaimWish[]): ClaimWish | undefined {
    return wishes.find((wish) => wish === this.asked());
  }
}
