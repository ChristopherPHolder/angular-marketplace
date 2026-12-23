import { Service, inject } from '@angular/core';
import { Authentication } from '@marketplace/core/authentication/data-access';
import { ErrorReporter } from '@marketplace/core/errors/util';
import { Navigation } from '@marketplace/core/navigation/data-access';
import { Notifications } from '@marketplace/core/notifications/util';

/** Ends the session, and leaves a page that may belong to it. */
@Service()
export class SignOut {
  private readonly authentication = inject(Authentication);
  private readonly navigation = inject(Navigation);
  private readonly notifications = inject(Notifications);
  private readonly errors = inject(ErrorReporter);

  async run(): Promise<void> {
    try {
      await this.authentication.signOut();
      await this.navigation.open('');
    } catch (error) {
      this.errors.report(error, 'signing out');
      this.notifications.push({
        topic: 'session.not-ended',
        text: "You're still signed in: we couldn't reach our server. Try again.",
        tone: 'danger',
      });
    }
  }
}
