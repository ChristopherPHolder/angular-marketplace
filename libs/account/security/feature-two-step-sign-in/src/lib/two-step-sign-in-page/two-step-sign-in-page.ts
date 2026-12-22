import { Component, inject, signal } from '@angular/core';
import {
  IdentityGate,
  explainAccess,
} from '@marketplace/account/access/data-access';
import { ConfirmFirst } from '@marketplace/account/access/ui';
import { Safety } from '@marketplace/account/security/data-access';
import { AccountSecurity } from '@marketplace/core/authentication/data-access';
import { SecondStepSetup } from '@marketplace/core/authentication/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RecoveryCodes } from '../recovery-codes/recovery-codes';
import { TwoStepSetup } from '../two-step-setup/two-step-setup';
import { TwoStepState } from '../two-step-state/two-step-state';

/** A code from an app on top of the password: turning it on, off, and staying able to get in. */
@Component({
  selector: 'account-two-step-sign-in-page',
  imports: [
    Alert,
    Button,
    ConfirmFirst,
    ErrorMessage,
    LoadingState,
    PageHeading,
    PageLayout,
    RecoveryCodes,
    Slot,
    TextPipe,
    TwoStepSetup,
    TwoStepState,
  ],
  providers: [IdentityGate],
  templateUrl: './two-step-sign-in-page.html',
})
export class TwoStepSignInPage {
  private readonly security = inject(AccountSecurity);
  protected readonly gate = inject(IdentityGate);

  protected readonly secondStep = inject(Safety).secondStep();
  protected readonly changing = new Attempt(explainAccess);
  /** While somebody adds their account to an app. */
  protected readonly setup = signal<SecondStepSetup | undefined>(undefined);
  /** Shown until somebody says that they kept them. */
  protected readonly codes = signal<readonly string[] | undefined>(undefined);

  constructor() {
    describePage(() => ({ title: 'Two-step sign-in', isPrivate: true }));
  }

  protected start(): Promise<boolean> {
    return this.change(async () =>
      this.setup.set(await this.security.newKey()),
    );
  }

  protected turnOn(code: string): Promise<boolean> {
    return this.change(async () => {
      this.codes.set(await this.security.turnOn(code));
      this.setup.set(undefined);
      this.secondStep.reload();
    });
  }

  protected renewCodes(): Promise<boolean> {
    return this.change(async () => {
      this.codes.set(await this.security.renewCodes());
      this.secondStep.reload();
    });
  }

  protected turnOff(): Promise<boolean> {
    return this.change(async () => {
      await this.security.turnOff();
      this.secondStep.reload();
    });
  }

  private change(does: () => Promise<void>): Promise<boolean> {
    return this.changing.run(() => this.gate.through(does));
  }
}
