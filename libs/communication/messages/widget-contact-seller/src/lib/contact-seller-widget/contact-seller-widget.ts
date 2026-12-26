import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MessagesStore } from '@marketplace/communication/messages/data-access';
import { quickQuestions } from '@marketplace/communication/messages/ui';
import { Actions } from '@marketplace/core/actions/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Attempt } from '@marketplace/core/errors/util';
import { FormSuccess } from '@marketplace/core/forms/ui';
import { FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { marketUrl } from '@marketplace/core/navigation/util';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ContactSellerChat } from '../contact-seller-chat/contact-seller-chat';
import { ContactSellerForm } from '../contact-seller-form/contact-seller-form';
import {
  ContactSellerOptions,
  readContactSellerOptions,
} from '../contact-seller-options';
import { ContactSellerPhoneNumber } from '../contact-seller-phone-number/contact-seller-phone-number';

/** Gets somebody who is interested in touch with the seller. */
@Component({
  selector: 'communication-contact-seller-widget',
  imports: [
    Alert,
    Button,
    ContactSellerChat,
    ContactSellerForm,
    ContactSellerPhoneNumber,
    EmptyState,
    FormSuccess,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './contact-seller-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `(options.whenEmpty === 'hide' && !listingId) || isOwn()`,
  },
})
export class ContactSellerWidget {
  private readonly widget = injectWidget<ContactSellerOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(MessagesStore);
  private readonly session = inject(Session);
  private readonly market = inject(MarketStore);
  private readonly router = inject(Router);
  private readonly actions = inject(Actions);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'form';
  protected readonly options = readContactSellerOptions(this.widget.options);
  protected readonly sending = new Attempt();
  protected readonly isSent = signal(false);

  /** Whoever isn't signed in does that first, so that no words get lost. */
  protected readonly isKnown = this.session.isSignedIn;

  protected signIn(): void {
    const { market } = this.market.configuration();
    void this.router.navigate([marketUrl(market, 'sign-in')], {
      queryParams: { returnTo: this.router.url },
    });
  }

  private readonly listing = this.store.listing(() => this.listingId);
  private readonly seller = this.store.seller(() => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    return listing?.sellerId;
  });
  /** Nobody writes to themselves. */
  protected readonly isOwn = computed(() => {
    const seller = this.seller.hasValue() ? this.seller.value() : undefined;
    return seller !== undefined && seller.userId === this.session.user()?.id;
  });
  protected readonly questions = computed(() =>
    quickQuestions(this.listing.hasValue() ? this.listing.value() : undefined),
  );

  /** Opens the conversation, after signing in. */
  protected ask(text: string): void {
    const params = { listingId: this.listingId ?? '', text };
    void this.actions.run({ name: 'message.start', params });
  }

  protected async send(answers: FormValues): Promise<void> {
    const text = String(answers['text'] ?? answers['phone']);
    this.isSent.set(
      await this.sending.run(() =>
        this.store.askSeller(this.listingId ?? '', text),
      ),
    );
  }
}
