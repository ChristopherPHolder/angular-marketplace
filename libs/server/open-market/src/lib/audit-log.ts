import { Records } from '@marketplace/toolkit/storage';
import { History, HistoryEntry } from './history';
import { Visitor } from '@marketplace/server/session';

/** One line of what the people who run a market did. */
export interface AuditLine {
  readonly id: string;
  readonly who: string;
  readonly did: string;
  readonly toWhat: string;
  readonly when: string;
}

export interface AccountLook {
  readonly id: string;
  readonly who: string;
  readonly whoseAccount: string;
  readonly when: string;
  readonly why: string;
}

/** Enough to look something up, and not forever. */
const MOST = 1000;

/**
 * What staff did on one market. They add to it by doing something, and in no
 * other way. What they do as buyers or sellers is their own business.
 */
export class AuditLog {
  /** What isn't about one thing, such as a published version. */
  private kept: readonly AuditLine[] = [];
  private looked: readonly AccountLook[] = [];
  private count = 0;

  constructor(
    private readonly history: History,
    private readonly saved?: {
      readonly lines: Records<AuditLine>;
      readonly looks: Records<AccountLook>;
    },
  ) {
    this.kept = (saved?.lines.entries() ?? []).map(([, one]) => one).reverse();
    this.looked = (saved?.looks.entries() ?? [])
      .map(([, one]) => one)
      .reverse();
    for (const { id } of [...this.kept, ...this.looked]) {
      this.count = Math.max(this.count, Number(id.replace('line-', '')) || 0);
    }
  }

  /** Every look into somebody's account, the latest first. */
  get looks(): readonly AccountLook[] {
    return this.looked;
  }

  /** The latest first. */
  get lines(): readonly AuditLine[] {
    const changes = this.history.entries
      .filter(({ side, kind }) => side === 'staff' && kind !== 'noted')
      .map(lineOf);
    return [...this.kept, ...changes]
      .toSorted((a, b) => b.when.localeCompare(a.when))
      .slice(0, MOST);
  }

  addLook(visitor: Visitor, whoseAccount: string, why: string): void {
    const look = { ...this.start(visitor), whoseAccount, why };
    this.saved?.looks.set(look.id, look);
    this.looked = [look, ...this.looked].slice(0, MOST);
  }

  add(visitor: Visitor, did: string, toWhat: string): void {
    const line = { ...this.start(visitor), did, toWhat };
    this.saved?.lines.set(line.id, line);
    this.kept = [line, ...this.kept].slice(0, MOST);
  }

  private start({ user }: Visitor) {
    this.count++;
    return {
      id: `line-${this.count}`,
      who: user?.name ?? '',
      when: new Date().toISOString(),
    };
  }
}

const lineOf = (entry: HistoryEntry): AuditLine => ({
  id: entry.id,
  who: entry.personName ?? '',
  did: describe(entry),
  toWhat: entry.about.name,
  when: entry.at,
});

function describe({ kind, about, changes = [] }: HistoryEntry): string {
  const what = withArticle(about.kind.replaceAll('-', ' '));
  const status = changes.find(({ field }) => field === 'status');
  switch (kind) {
    case 'created':
      return `Added ${what}`;
    case 'removed':
      return `Removed ${what}`;
    case 'said':
      return `Wrote about ${what}`;
    default:
      return status
        ? `Changed ${what} to “${String(status.to).replaceAll('-', ' ')}”`
        : `Changed ${what}: ${changes.map(({ field }) => inWords(field)).join(', ')}`;
  }
}

const withArticle = (noun: string) =>
  `${/^[aeio]/.test(noun) ? 'an' : 'a'} ${noun}`;

/** `handledByName` → `handled by` */
const inWords = (field: string) =>
  field
    .replace(/(Id|Name)$/, '')
    .replace(/([A-Z])/g, ' $1')
    .toLowerCase();
