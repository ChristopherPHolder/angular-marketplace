import { Component, computed, inject, resource, signal } from '@angular/core';
import { Authentication } from '@marketplace/core/authentication/data-access';
import { ErrorReporter } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { DemoPerson, Markets } from '../../backend/markets';

/** What each of them is there for, by their role. */
const PURPOSE: Readonly<Record<string, string>> = {
  buyer: 'Buys, books and bids',
  seller: 'Sells, and sees how it goes',
  staff: 'Runs the markets',
};

/** Signs in with one click, for the parts of a market that a visitor never sees. */
@Component({
  selector: 'mkt-demo-people',
  imports: [Button, TextPipe],
  templateUrl: './demo-people.html',
  styleUrl: './demo-people.scss',
})
export class DemoPeople {
  private readonly api = inject(Markets);
  private readonly authentication = inject(Authentication);
  private readonly errors = inject(ErrorReporter);
  protected readonly user = inject(Session).user;

  private readonly found = resource({
    id: 'demo-people',
    loader: () => this.api.demoPeople(),
  });
  /** Without an answer the markets are still there to look at. */
  protected readonly people = computed(() =>
    (this.found.hasValue() ? this.found.value() : []).map((person) => ({
      ...person,
      purpose: PURPOSE[person.role] ?? person.role,
    })),
  );
  protected readonly signingIn = signal<string | undefined>(undefined);
  protected readonly hasFailed = signal(false);

  protected async signIn({ email, password }: DemoPerson): Promise<void> {
    if (this.signingIn()) return;
    this.signingIn.set(email);
    this.hasFailed.set(false);
    try {
      await this.authentication.signIn({ email, password });
    } catch (error) {
      this.errors.report(error, 'signing in to the demo');
      this.hasFailed.set(true);
    } finally {
      this.signingIn.set(undefined);
    }
  }
}
