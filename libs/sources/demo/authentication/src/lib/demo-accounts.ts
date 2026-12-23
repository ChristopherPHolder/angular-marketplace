import type { AccountSource } from '@marketplace/core/authentication/contract';
import type { NewAccount } from '@marketplace/core/authentication/util';
import { Records, memoryStorage } from '@marketplace/toolkit/storage';
import type { DemoPerson } from './demo-people';
import { hashPassword, isPasswordOf } from './password';

const MINUTE = 60_000;
const CODE_WORKS_FOR = 10 * MINUTE;

/** Everybody the demo knows, before somebody opened an account. */
export interface DemoPeople {
  byEmail(email: string): DemoPerson | undefined;
  /** Somebody new, with a profile like everybody else. */
  add(newcomer: Pick<NewAccount, 'name' | 'email'>): Promise<DemoPerson>;
}

export interface DemoAccountOptions {
  readonly saved?: {
    /** By address. */
    readonly people: Records<DemoPerson>;
    /** Hashes, by the id of a person. */
    readonly passwords: Records<string>;
  };
  /** See `DemoSignIn`. */
  readonly isOpen?: boolean;
  readonly admin?: {
    readonly person: DemoPerson;
    /** Until they choose another one. */
    readonly password: string;
  };
  readonly sendCode?: (email: string, code: string) => Promise<void>;
}

interface Waiting {
  readonly name: string;
  readonly email: string;
  readonly hash: string;
}

/** Accounts that people open, and the passwords they chose. */
export class DemoAccounts implements AccountSource {
  private readonly saved: NonNullable<DemoAccountOptions['saved']>;
  private readonly isOpen: boolean;
  private readonly waiting = new Map<string, Waiting>();
  private readonly codes = new Map<string, { code: string; until: number }>();

  constructor(
    private readonly people: DemoPeople,
    private readonly now: () => Date,
    private readonly options: DemoAccountOptions = {},
  ) {
    const storage = memoryStorage();
    this.saved = options.saved ?? {
      people: storage.records('people'),
      passwords: storage.records('passwords'),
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
  async isPassword(personId: string, password: string): Promise<boolean> {
    const chosen = this.saved.passwords.get(personId);
    if (chosen) return isPasswordOf(chosen, password);
    const { admin } = this.options;
    if (admin?.person.id === personId) return password === admin.password;
    return this.isOpen && password !== '';
  }

  async register({ name, email, password }: NewAccount): Promise<void> {
    // Always, so that the time it takes says nothing about the address.
    const hash = await hashPassword(password);
    if (!this.find(email)) this.waiting.set(email, { name, email, hash });
  }

  /** An open demo sends nothing and says the code. It opens nothing for an unknown address. */
  async sendCode(email: string): Promise<string | undefined> {
    const [number] = crypto.getRandomValues(new Uint32Array(1));
    const code = String(number % 1_000_000).padStart(6, '0');
    this.codes.set(email, { code, until: this.time() + CODE_WORKS_FOR });
    if (this.isOpen) return code;
    if (this.find(email) || this.waiting.has(email)) {
      await this.options.sendCode?.(email, code);
    }
    return undefined;
  }

  async redeemCode(
    email: string,
    code: string,
  ): Promise<DemoPerson | undefined> {
    const sent = this.codes.get(email);
    if (!sent || sent.code !== code || sent.until < this.time()) {
      return undefined;
    }
    this.codes.delete(email);
    return this.find(email) ?? this.open(email);
  }

  /** Nobody can take the people of the demo away from everybody else. */
  async changePassword(personId: string, password: string): Promise<void> {
    if (!this.byId(personId)) return;
    this.saved.passwords.set(personId, await hashPassword(password));
  }

  private async open(email: string): Promise<DemoPerson | undefined> {
    const account = this.waiting.get(email);
    if (!account) return undefined;
    this.waiting.delete(email);
    const person = await this.people.add({ name: account.name, email });
    this.saved.people.set(email, person);
    this.saved.passwords.set(person.id, account.hash);
    return person;
  }

  private time(): number {
    return this.now().getTime();
  }
}
