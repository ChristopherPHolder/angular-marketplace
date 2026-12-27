import { Clock, Effect } from 'effect';
import type { AccountSource } from '@marketplace/core/authentication/contract';
import type { NewAccount } from '@marketplace/core/authentication/util';
import type { SourceError } from '@marketplace/core/sources/util';
import type { DemoSignIn } from '@marketplace/sources/demo/connection';
import { Records, memoryStorage } from '@marketplace/toolkit/storage';
import type { DemoPerson } from './demo-people';
import { hashPassword, isPasswordOf } from './password';

const MINUTE = 60_000;
const CODE_WORKS_FOR = 10 * MINUTE;

/** Everybody the demo knows, before somebody opened an account. */
export interface DemoPeople {
  byEmail(email: string): DemoPerson | undefined;
  /** Somebody new, with a profile like everybody else. */
  add(
    newcomer: Pick<NewAccount, 'name' | 'email'>,
  ): Effect.Effect<DemoPerson, SourceError>;
}

export interface DemoAccountOptions {
  readonly saved?: {
    /** By address. */
    readonly people: Records<DemoPerson>;
    /** Hashes, by the id of a person. */
    readonly passwords: Records<string>;
    /** Who asked for an account and didn't say the code yet, by address. */
    readonly waiting: Records<Waiting>;
    /** The last code that went to an address. */
    readonly codes: Records<SentCode>;
  };
  /** See `DemoSignIn`. */
  readonly isOpen?: boolean;
  readonly admin?: {
    readonly person: DemoPerson;
    /** Until they choose another one. */
    readonly password: string;
  };
  readonly sendCode?: DemoSignIn['sendCode'];
}

export interface Waiting {
  readonly name: string;
  readonly email: string;
  readonly hash: string;
}

export interface SentCode {
  readonly code: string;
  readonly until: number;
}

/** Accounts that people open, and the passwords they chose. */
export class DemoAccounts implements AccountSource {
  private readonly saved: NonNullable<DemoAccountOptions['saved']>;
  private readonly isOpen: boolean;

  constructor(
    private readonly people: DemoPeople,
    private readonly options: DemoAccountOptions = {},
  ) {
    const storage = memoryStorage();
    this.saved = options.saved ?? {
      people: storage.records('people'),
      passwords: storage.records('passwords'),
      waiting: storage.records('waiting'),
      codes: storage.records('codes'),
    };
    this.isOpen = options.isOpen ?? true;
  }

  find(email: string): DemoPerson | undefined {
    const opened = this.saved.people.get(email);
    if (opened) return opened;
    const { admin } = this.options;
    if (admin?.person.email === email) return admin.person;
    if (!this.isOpen) return undefined;
    // Everybody who tries the demo is one of the same few people.
    const known = this.people.byEmail(email);
    return known && { ...known, isShared: true };
  }

  byId(personId: string): DemoPerson | undefined {
    const { admin } = this.options;
    if (admin?.person.id === personId) return admin.person;
    return this.saved.people
      .entries()
      .map(([, person]) => person)
      .find(({ id }) => id === personId);
  }

  /** In an open demo any password will do, until somebody chooses one. */
  isPassword(personId: string, password: string): Effect.Effect<boolean> {
    return Effect.suspend(() => {
      const chosen = this.saved.passwords.get(personId);
      if (chosen) return isPasswordOf(chosen, password);
      const { admin } = this.options;
      return Effect.succeed(
        admin?.person.id === personId
          ? password === admin.password
          : this.isOpen && password !== '',
      );
    });
  }

  register({ name, email, password }: NewAccount) {
    // Always, so that the time it takes says nothing about the address.
    return Effect.map(hashPassword(password), (hash) => {
      if (!this.find(email)) {
        this.saved.waiting.set(email, { name, email, hash });
      }
    });
  }

  /** An open demo sends nothing and says the code. It opens nothing for an unknown address. */
  sendCode(email: string): Effect.Effect<string | undefined, SourceError> {
    return Effect.flatMap(Clock.currentTimeMillis, (now) => {
      const [number] = crypto.getRandomValues(new Uint32Array(1));
      const code = String(number % 1_000_000).padStart(6, '0');
      const { codes } = this.saved;
      for (const [old, { until }] of codes.entries()) {
        if (until < now) codes.delete(old);
      }
      codes.set(email, { code, until: now + CODE_WORKS_FOR });
      if (this.isOpen) return Effect.succeed(code);
      const isKnown = this.find(email) || this.saved.waiting.get(email);
      const sent = isKnown && this.options.sendCode?.(email, code);
      return Effect.as(sent || Effect.void, undefined);
    });
  }

  redeemCode(
    email: string,
    code: string,
  ): Effect.Effect<DemoPerson | undefined, SourceError> {
    return Effect.flatMap(Clock.currentTimeMillis, (now) => {
      const sent = this.saved.codes.get(email);
      if (!sent || sent.code !== code || sent.until < now) {
        return Effect.undefined;
      }
      this.saved.codes.delete(email);
      const known = this.find(email);
      return known ? Effect.succeed(known) : this.open(email);
    });
  }

  /** Nobody can take the people of the demo away from everybody else. */
  changePassword(personId: string, password: string): Effect.Effect<void> {
    return Effect.suspend(() =>
      this.byId(personId)
        ? Effect.map(hashPassword(password), (hash) =>
            this.saved.passwords.set(personId, hash),
          )
        : Effect.void,
    );
  }

  private open(
    email: string,
  ): Effect.Effect<DemoPerson | undefined, SourceError> {
    const account = this.saved.waiting.get(email);
    if (!account) return Effect.undefined;
    this.saved.waiting.delete(email);
    return Effect.tap(
      this.people.add({ name: account.name, email }),
      (person) =>
        Effect.sync(() => {
          this.saved.people.set(email, person);
          this.saved.passwords.set(person.id, account.hash);
        }),
    );
  }
}
