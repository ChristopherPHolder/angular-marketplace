import { createHash, randomInt } from 'node:crypto';
import { SecondStep } from '@marketplace/core/authentication/util';
import { Records } from '@marketplace/toolkit/storage';
import { codeAt, newKey, periodOf } from './time-codes';

interface Protection {
  readonly key: string;
  /** Hashed, so that whoever reads our memory can't use them. */
  recovery: Set<string>;
  /** The half minute of the last code. It doesn't work a second time. */
  last: number;
}

/** The key has to stay readable: codes are worked out from it. */
export interface SavedProtection {
  readonly key: string;
  readonly recovery: readonly string[];
  readonly last: number;
}

const RECOVERY_CODES = 8;
/** Without the letters and digits that people mix up. */
const READABLE = 'abcdefghjkmnpqrstuvwxyz23456789';

/** Who protects their account with an authenticator app. */
export class SecondSteps {
  private readonly on = new Map<string, Protection>();
  /** Keys that somebody was shown, and didn't prove yet that they have them. */
  private readonly offered = new Map<string, string>();

  constructor(
    private readonly now: () => number = Date.now,
    private readonly saved?: Records<SavedProtection>,
  ) {
    for (const [account, one] of saved?.entries() ?? []) {
      this.on.set(account, { ...one, recovery: new Set(one.recovery) });
    }
  }

  stateOf(account: string): SecondStep {
    const protection = this.on.get(account);
    return {
      isOn: protection !== undefined,
      codesLeft: protection?.recovery.size ?? 0,
    };
  }

  /** @returns a key for their app. Nothing changes until `turnOn()` sees a code from it. */
  offer(account: string): string {
    const key = newKey();
    this.offered.set(account, key);
    return key;
  }

  /** @returns recovery codes, which nobody can see again, or nothing when the code is wrong */
  turnOn(account: string, code: string): readonly string[] | undefined {
    const key = this.offered.get(account);
    const period = key && this.periodOfCode(key, code);
    if (!key || !period) return undefined;
    this.on.set(account, { key, recovery: new Set(), last: period });
    this.offered.delete(account);
    return this.renewCodes(account);
  }

  /** @returns codes instead of the ones before, or nothing without a second step */
  renewCodes(account: string): readonly string[] | undefined {
    const protection = this.on.get(account);
    if (!protection) return undefined;
    const codes = Array.from({ length: RECOVERY_CODES }, recoveryCode);
    protection.recovery = new Set(codes.map(hashOf));
    this.keep(account, protection);
    return codes;
  }

  turnOff(account: string): void {
    this.on.delete(account);
    this.saved?.delete(account);
  }

  /** From the app, or one of the recovery codes. Each works once. */
  accepts(account: string, code: string): boolean {
    const protection = this.on.get(account);
    if (!protection) return false;
    if (protection.recovery.delete(hashOf(code.trim().toLowerCase()))) {
      this.keep(account, protection);
      return true;
    }
    const period = this.periodOfCode(protection.key, code);
    if (!period || period <= protection.last) return false;
    protection.last = period;
    this.keep(account, protection);
    return true;
  }

  private keep(account: string, { key, recovery, last }: Protection): void {
    this.saved?.set(account, { key, recovery: [...recovery], last });
  }

  /** Clocks differ a little, so the one before and after are fine too. */
  private periodOfCode(key: string, code: string): number | undefined {
    const digits = code.replaceAll(/\s/g, '');
    const now = periodOf(this.now());
    return [now, now - 1, now + 1].find(
      (period) => codeAt(key, period) === digits,
    );
  }
}

function recoveryCode(): string {
  const letters = Array.from(
    { length: 10 },
    () => READABLE[randomInt(READABLE.length)],
  );
  return `${letters.slice(0, 5).join('')}-${letters.slice(5).join('')}`;
}

const hashOf = (code: string) =>
  createHash('sha256').update(code).digest('base64url');
