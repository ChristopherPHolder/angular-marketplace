import {
  EnvironmentInjector,
  Service,
  inject,
  runInInjectionContext,
} from '@angular/core';
import { Router } from '@angular/router';
import { Navigation } from '@marketplace/core/navigation/data-access';
import { redirectToSignIn } from '@marketplace/core/session/data-access';
import { Session } from '@marketplace/core/session/util';
import { QuoteKind } from '@marketplace/entities/quote/model';
import { ServiceChoice, ServiceDesk } from './service-desk';

/**
 * Asks for an offer and opens it. Who isn't signed in does that first, and comes
 * back to the same choice, because the pages keep it in the address.
 */
@Service()
export class OfferRequest {
  private readonly desk = inject(ServiceDesk);
  private readonly session = inject(Session);
  private readonly navigation = inject(Navigation);
  private readonly router = inject(Router);
  private readonly injector = inject(EnvironmentInjector);

  async open(
    kind: QuoteKind,
    choice: ServiceChoice,
    listingId?: string,
  ): Promise<void> {
    if (!this.session.isSignedIn()) return this.signInFirst();
    const { id } = await this.desk.ask(kind, choice, listingId);
    await this.navigation.open(`services/overview/service-offer/${id}`);
  }

  /** And back to the page somebody is on. */
  async signInFirst(): Promise<void> {
    const signIn = runInInjectionContext(this.injector, redirectToSignIn);
    await this.router.navigateByUrl(signIn);
  }
}
