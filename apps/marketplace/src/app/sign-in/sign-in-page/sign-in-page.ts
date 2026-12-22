import { Component, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Authentication } from '@marketplace/core/authentication/data-access';
import {
  AuthenticationError,
  AuthenticationProblem,
} from '@marketplace/core/authentication/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Seo } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { Input } from '@marketplace/design-system/input';
import { safeReturnUrl } from '@marketplace/toolkit/urls';

const EXPLANATIONS: Readonly<Record<AuthenticationProblem, string>> = {
  'wrong-credentials': "This email address and password don't belong together.",
  'too-many-attempts': 'Too many attempts. Wait a few minutes and try again.',
  unavailable: "We couldn't reach our server. Try again.",
};

/** Stands in until `account/access` has its own page. */
@Component({
  selector: 'mkt-sign-in-page',
  imports: [Button, Input, TextPipe],
  templateUrl: './sign-in-page.html',
  styleUrl: './sign-in-page.scss',
})
export class SignInPage {
  private readonly authentication = inject(Authentication);
  private readonly router = inject(Router);
  private readonly market = inject(MarketStore);

  /** From the address. Only paths of this app are followed. */
  readonly returnTo = input<string>();

  protected readonly isBusy = signal(false);
  protected readonly problem = signal<string | undefined>(undefined);

  constructor() {
    inject(Seo).describe({ title: 'Sign in', isPrivate: true });
  }

  protected async signIn(email: string, password: string): Promise<void> {
    if (this.isBusy()) return;
    this.isBusy.set(true);
    this.problem.set(undefined);
    try {
      await this.authentication.signIn({ email, password });
      const { market } = this.market.configuration();
      await this.router.navigateByUrl(
        safeReturnUrl(this.returnTo(), `/${market}`),
        { replaceUrl: true },
      );
    } catch (error) {
      const problem =
        error instanceof AuthenticationError ? error.problem : 'unavailable';
      this.problem.set(EXPLANATIONS[problem]);
    } finally {
      this.isBusy.set(false);
    }
  }
}
