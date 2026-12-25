import {
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Textarea } from '@marketplace/design-system/textarea';
import { Claim, CLAIM_KIND } from '@marketplace/entities/claim/model';
import { ClaimsStore } from '@marketplace/orders/claims/data-access';
import { turnOf } from '@marketplace/orders/claims/util';

/** What the buyer can do now: answer, let us decide, or take it all back. */
@Component({
  selector: 'orders-claim-answer',
  imports: [Alert, Button, FormField, TextPipe, Textarea],
  templateUrl: './claim-answer.html',
  styleUrl: './claim-answer.scss',
})
export class ClaimAnswer {
  private readonly store = inject(ClaimsStore);

  readonly claim = input.required<Claim>();
  readonly changed = output<Claim>();

  protected readonly words = signal('');
  protected readonly isAsked = computed(
    () => this.claim().status === 'waiting-for-buyer',
  );
  protected readonly canEscalate = computed(
    () => turnOf(this.claim()).canEscalate,
  );
  protected readonly canWithdraw = computed(() =>
    CLAIM_KIND.canBecome(this.claim(), 'withdrawn'),
  );
  /** It can’t be opened again, so it asks first. */
  protected readonly isWithdrawing = signal(false);
  protected readonly sending = new Attempt();

  /** The answer joins what was said before, for whoever decides. */
  protected async answer(event: Event): Promise<void> {
    event.preventDefault();
    const words = this.words().trim();
    if (!words) return;
    const { id, description } = this.claim();
    const isSent = await this.sending.run(async () =>
      this.changed.emit(
        await this.store.change(id, {
          description: [description, words].filter(Boolean).join('\n\n'),
          status: 'waiting-for-seller',
        }),
      ),
    );
    if (isSent) this.words.set('');
  }

  protected move(status: 'escalated' | 'withdrawn'): Promise<boolean> {
    this.isWithdrawing.set(false);
    return this.sending.run(async () =>
      this.changed.emit(await this.store.move(this.claim(), status)),
    );
  }
}
