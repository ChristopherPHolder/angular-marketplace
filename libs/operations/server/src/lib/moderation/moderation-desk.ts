import {
  Desk,
  DeskLook,
  LOOK_LASTS,
  SecondLook,
} from '@marketplace/operations/moderation/util';

export interface Reviewer {
  readonly id: string;
  readonly name: string;
}

interface Look {
  readonly listingId: string;
  readonly by: Reviewer;
  readonly until: number;
}

interface Asked {
  readonly question: string;
  readonly by: Reviewer;
  readonly at: string;
}

/** Nobody checks thousands at once. The oldest questions go first. */
const MOST_QUESTIONS = 500;

/** Who looks at what on one market. It is all right to forget it. */
export class ModerationDesk {
  private readonly looks = new Map<string, Look>();
  private readonly asked = new Map<string, Asked>();

  constructor(private readonly now: () => number = Date.now) {}

  /** Everybody looks at one listing at a time. */
  look(by: Reviewer, listingId: string): void {
    this.looks.set(by.id, { listingId, by, until: this.now() + LOOK_LASTS });
  }

  leave({ id }: Reviewer): void {
    this.looks.delete(id);
  }

  ask(by: Reviewer, listingId: string, question: string): void {
    this.asked.delete(listingId);
    this.asked.set(listingId, {
      question,
      by,
      at: new Date(this.now()).toISOString(),
    });
    const [oldest] = this.asked.keys();
    if (this.asked.size > MOST_QUESTIONS) this.asked.delete(oldest);
  }

  askedBy(listingId: string): Reviewer | undefined {
    return this.asked.get(listingId)?.by;
  }

  takeBack(listingId: string): void {
    this.asked.delete(listingId);
  }

  /** Listings that wait for a second look. */
  get waiting(): readonly string[] {
    return [...this.asked.keys()];
  }

  seenBy(person: Reviewer): Desk {
    return { looks: this.looksFor(person), secondLooks: this.askedFor(person) };
  }

  private looksFor({ id }: Reviewer): readonly DeskLook[] {
    for (const [personId, { until }] of this.looks) {
      if (until <= this.now()) this.looks.delete(personId);
    }
    return [...this.looks.values()].map(({ listingId, by }) => ({
      listingId,
      personName: by.name,
      isMine: by.id === id,
    }));
  }

  private askedFor({ id }: Reviewer): readonly SecondLook[] {
    return [...this.asked].map(([listingId, { question, by, at }]) => ({
      listingId,
      question,
      askedByName: by.name,
      askedAt: at,
      isMine: by.id === id,
    }));
  }
}
