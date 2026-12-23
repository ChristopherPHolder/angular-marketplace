import type { AccountSource } from '@marketplace/core/authentication/contract';
import type { NewAccount } from '@marketplace/core/authentication/util';
import type { DemoPerson } from './demo-people';

const MINUTE = 60_000;
const CODE_WORKS_FOR = 10 * MINUTE;

/** Everybody the demo knows, before somebody opened an account. */
export interface DemoPeople {
  byEmail(email: string): DemoPerson | undefined;
  /** Somebody new, with a profile like everybody else. */
  add(newcomer: Pick<NewAccount, 'name' | 'email'>): Promise<DemoPerson>;
}

/**
 * Accounts that people open while they try the demo, and the passwords they
 * chose. Gone when the server restarts.
 */
export class DemoAccounts implements AccountSource {
  private readonly opened = new Map<string, DemoPerson>();
  private readonly waiting = new Map<string, NewAccount>();
  private readonly codes = new Map<string, { code: string; until: number }>();
  /** By the id of a person. Hashed, because people type real ones everywhere. */
  private readonly passwords = new Map<string, string>();

  constructor(
    private readonly people: DemoPeople,
    private readonly now: () => Date,
  ) {}

  find(email: string): DemoPerson | undefined {
    const opened = this.opened.get(email);
    if (opened) return opened;
    // Everybody who tries the demo is one of the same few people.
    const known = this.people.byEmail(email);
    return known && { ...known, isShared: true };
  }

  byId(personId: string): DemoPerson | undefined {
    return [...this.opened.values()].find(({ id }) => id === personId);
  }

  /** Any password will do, until somebody chooses one. */
  async isPassword(personId: string, password: string): Promise<boolean> {
    const chosen = this.passwords.get(personId);
    return chosen
      ? chosen === (await hashOf(personId, password))
      : password !== '';
  }

  async register(account: NewAccount): Promise<void> {
    if (!this.find(account.email)) this.waiting.set(account.email, account);
  }

  /** Nothing is sent, so it says the code. For an unknown address as well: it opens nothing. */
  async sendCode(email: string): Promise<string> {
    const [number] = crypto.getRandomValues(new Uint32Array(1));
    const code = String(number % 1_000_000).padStart(6, '0');
    this.codes.set(email, { code, until: this.time() + CODE_WORKS_FOR });
    return code;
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
    this.passwords.set(personId, await hashOf(personId, password));
  }

  private async open(email: string): Promise<DemoPerson | undefined> {
    const account = this.waiting.get(email);
    if (!account) return undefined;
    this.waiting.delete(email);
    const person = await this.people.add({ name: account.name, email });
    this.opened.set(email, person);
    await this.changePassword(person.id, account.password);
    return person;
  }

  private time(): number {
    return this.now().getTime();
  }
}

async function hashOf(personId: string, password: string): Promise<string> {
  const bytes = new TextEncoder().encode(`${personId}:${password}`);
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return new Uint8Array(hash).join(' ');
}
