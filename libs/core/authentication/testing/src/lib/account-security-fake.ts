import { Service } from '@angular/core';
import { AccountSecurity } from '@marketplace/core/authentication/data-access';
import {
  AuthenticationError,
  AuthenticationProblem,
  Device,
  SecondStep,
  SecondStepSetup,
} from '@marketplace/core/authentication/util';

/** An account without a second step, open on this computer and on a phone. */
@Service({ autoProvided: false })
export class AccountSecurityFake
  implements Pick<AccountSecurity, keyof AccountSecurity>
{
  /** What the app shows. */
  static readonly CODE = '123456';

  private state: SecondStep = { isOn: false, codesLeft: 0 };
  private problem: AuthenticationProblem | undefined;
  private password: string | undefined;
  private open: readonly Device[] = [
    {
      id: 'computer',
      browser: 'Firefox',
      system: 'Linux',
      kind: 'computer',
      isThisOne: true,
      openedAt: '2026-03-09T08:00:00Z',
      lastSeenAt: '2026-03-09T12:00:00Z',
    },
    {
      id: 'phone',
      browser: 'Safari',
      system: 'iPhone',
      kind: 'phone',
      isThisOne: false,
      openedAt: '2026-03-07T08:00:00Z',
      lastSeenAt: '2026-03-08T21:30:00Z',
    },
  ];

  /** Changes are refused for this reason, until called without one. */
  refuse(problem?: AuthenticationProblem): void {
    this.problem = problem;
  }

  setSecondStep(state: SecondStep): void {
    this.state = state;
  }

  getPassword(): string | undefined {
    return this.password;
  }

  async changePassword(password: string): Promise<void> {
    this.failIfRefused();
    this.password = password;
    await this.signOutOthers();
  }

  async secondStep(): Promise<SecondStep> {
    return this.state;
  }

  async newKey(): Promise<SecondStepSetup> {
    this.failIfRefused();
    const key = 'GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ';
    return { key, link: `otpauth://totp/Wheels:Ada?secret=${key}` };
  }

  async turnOn(code: string): Promise<readonly string[]> {
    this.failIfRefused();
    if (code !== AccountSecurityFake.CODE) {
      throw new AuthenticationError('wrong-credentials');
    }
    return this.renewCodes();
  }

  async renewCodes(): Promise<readonly string[]> {
    this.failIfRefused();
    this.state = { isOn: true, codesLeft: 2 };
    return ['abcde-fghjk', 'mnpqr-stuvw'];
  }

  async turnOff(): Promise<void> {
    this.failIfRefused();
    this.state = { isOn: false, codesLeft: 0 };
  }

  async devices(): Promise<readonly Device[]> {
    return this.open;
  }

  async signOutDevice(id: string): Promise<void> {
    this.open = this.open.filter((device) => device.id !== id);
  }

  async signOutOthers(): Promise<void> {
    this.open = this.open.filter(({ isThisOne }) => isThisOne);
  }

  private failIfRefused(): void {
    if (this.problem) throw new AuthenticationError(this.problem);
  }
}
