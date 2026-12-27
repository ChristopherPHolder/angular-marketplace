import { createHash, randomInt } from 'node:crypto';
import { Clock, Context, Effect, Layer } from 'effect';
import { SecondStep } from '@marketplace/core/authentication/util';
import { KeptData } from '@marketplace/server/storage';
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
export class SecondSteps extends Context.Service<
  SecondSteps,
  {
    readonly stateOf: (account: string) => Effect.Effect<SecondStep>;
    /** @returns a key for their app. Nothing changes until `turnOn()` sees a code from it. */
    readonly offer: (account: string) => Effect.Effect<string>;
    /** @returns recovery codes, which nobody can see again, or nothing when the code is wrong */
    readonly turnOn: (
      account: string,
      code: string,
    ) => Effect.Effect<readonly string[] | undefined>;
    /** @returns codes instead of the ones before, or nothing without a second step */
    readonly renewCodes: (
      account: string,
    ) => Effect.Effect<readonly string[] | undefined>;
    readonly turnOff: (account: string) => Effect.Effect<void>;
    /** From the app, or one of the recovery codes. Each works once. */
    readonly accepts: (account: string, code: string) => Effect.Effect<boolean>;
  }
>()('marketplace/server/sign-in/SecondSteps') {
  static readonly layer = Layer.effect(
    SecondSteps,
    Effect.gen(function* () {
      const kept = yield* KeptData;
      const saved = kept.records<SavedProtection>('second-steps');
      const on = new Map<string, Protection>(
        saved
          .entries()
          .map(([account, one]) => [
            account,
            { ...one, recovery: new Set(one.recovery) },
          ]),
      );
      /**
       * Keys that somebody was shown, and didn't prove yet that they have them.
       * Kept, because the proof comes with another request.
       */
      const offered = kept.records<string>('second-steps/offered');

      const keep = (account: string, { key, recovery, last }: Protection) =>
        saved.set(account, { key, recovery: [...recovery], last });

      const renewCodes = (account: string) => {
        const protection = on.get(account);
        if (!protection) return undefined;
        const codes = Array.from({ length: RECOVERY_CODES }, recoveryCode);
        protection.recovery = new Set(codes.map(hashOf));
        keep(account, protection);
        return codes;
      };

      return SecondSteps.of({
        stateOf: (account) =>
          Effect.sync(() => {
            const protection = on.get(account);
            return {
              isOn: protection !== undefined,
              codesLeft: protection?.recovery.size ?? 0,
            };
          }),
        offer: (account) =>
          Effect.sync(() => {
            const key = newKey();
            offered.set(account, key);
            return key;
          }),
        // These two look and remember in one step, so no code works twice.
        turnOn: (account, code) =>
          Effect.map(Clock.currentTimeMillis, (now) => {
            const key = offered.get(account);
            const period = key && periodOfCode(key, code, now);
            if (!key || !period) return undefined;
            on.set(account, { key, recovery: new Set(), last: period });
            offered.delete(account);
            return renewCodes(account);
          }),
        accepts: (account, code) =>
          Effect.map(Clock.currentTimeMillis, (now) => {
            const protection = on.get(account);
            if (!protection) return false;
            if (protection.recovery.delete(hashOf(code.trim().toLowerCase()))) {
              keep(account, protection);
              return true;
            }
            const period = periodOfCode(protection.key, code, now);
            if (!period || period <= protection.last) return false;
            protection.last = period;
            keep(account, protection);
            return true;
          }),
        renewCodes: (account) => Effect.sync(() => renewCodes(account)),
        turnOff: (account) =>
          Effect.sync(() => {
            on.delete(account);
            saved.delete(account);
          }),
      });
    }),
  );
}

/** Clocks differ a little, so the one before and after are fine too. */
function periodOfCode(
  key: string,
  code: string,
  time: number,
): number | undefined {
  const digits = code.replaceAll(/\s/g, '');
  const now = periodOf(time);
  return [now, now - 1, now + 1].find(
    (period) => codeAt(key, period) === digits,
  );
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
