import { Service, inject } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import {
  Device,
  SecondStep,
  SecondStepSetup,
  toAuthenticationError,
} from '@marketplace/core/authentication/util';

const SECOND_STEP = 'session/second-step';
const DEVICES = 'session/devices';

interface RecoveryCodes {
  readonly recoveryCodes: readonly string[];
}

/**
 * How well somebody's account is protected. Whatever changes it needs
 * `Authentication.confirmIdentity()` first, and the backend insists on it.
 */
@Service()
export class AccountSecurity {
  private readonly api = inject(ApiClient);

  /** Ends every other session of theirs as well. */
  changePassword(password: string): Promise<void> {
    return this.change(() => this.api.put('session/password', { password }));
  }

  secondStep(): Promise<SecondStep> {
    return this.api.get(SECOND_STEP);
  }

  /** A key for their authenticator app. Nothing changes before `turnOn()`. */
  newKey(): Promise<SecondStepSetup> {
    return this.change(() => this.api.post(`${SECOND_STEP}/key`));
  }

  /** @returns recovery codes. Nobody can see them a second time. */
  async turnOn(code: string): Promise<readonly string[]> {
    const { recoveryCodes } = await this.change(() =>
      this.api.put<RecoveryCodes>(SECOND_STEP, { code }),
    );
    return recoveryCodes;
  }

  /** Instead of the ones before, which stop working. */
  async renewCodes(): Promise<readonly string[]> {
    const { recoveryCodes } = await this.change(() =>
      this.api.post<RecoveryCodes>(`${SECOND_STEP}/recovery-codes`),
    );
    return recoveryCodes;
  }

  turnOff(): Promise<void> {
    return this.change(() => this.api.delete(SECOND_STEP));
  }

  /** Where somebody is signed in, the latest first. */
  devices(): Promise<readonly Device[]> {
    return this.api.get(DEVICES);
  }

  signOutDevice(id: string): Promise<void> {
    return this.api.delete(`${DEVICES}/${encodeURIComponent(id)}`);
  }

  signOutOthers(): Promise<void> {
    return this.api.delete(DEVICES);
  }

  private async change<T>(does: () => Promise<T>): Promise<T> {
    try {
      return await does();
    } catch (error) {
      throw toAuthenticationError(error);
    }
  }
}
