interface OpenHold {
  readonly eventId: string;
  readonly places: number;
  readonly until: number;
  /** Not known until the places are held. */
  code?: string;
}

/**
 * Who keeps how many places right now. Without it, one browser could hold a whole
 * hall, a few seats at a time, and nobody else could buy.
 */
export class OpenHolds {
  private readonly holds = new Map<string, OpenHold[]>();

  constructor(private readonly now: () => number = Date.now) {}

  /**
   * Counts first and writes in the same step, so that asking many times at once
   * doesn't help.
   *
   * @returns undefined when it would be too many
   */
  begin(
    who: string,
    hold: { readonly eventId: string; readonly places: number },
    { most, minutes }: { readonly most: number; readonly minutes: number },
  ): OpenHold | undefined {
    const open = (this.holds.get(who) ?? []).filter(
      ({ until }) => until > this.now(),
    );
    const already = open
      .filter(({ eventId }) => eventId === hold.eventId)
      .reduce((sum, { places }) => sum + places, 0);
    if (already + hold.places > most) return undefined;
    const begun = { ...hold, until: this.now() + minutes * 60_000 };
    this.holds.set(who, [...open, begun]);
    this.forgetOld();
    return begun;
  }

  end(who: string, hold: OpenHold): void {
    this.keep(who, (one) => one !== hold);
  }

  /** Whoever knows the code may let go, also from another device. */
  endByCode(code: string): void {
    for (const who of [...this.holds.keys()]) {
      this.keep(who, (one) => one.code !== code);
    }
  }

  private forgetOld(): void {
    for (const who of [...this.holds.keys()]) {
      this.keep(who, ({ until }) => until > this.now());
    }
  }

  private keep(who: string, does: (hold: OpenHold) => boolean): void {
    const left = (this.holds.get(who) ?? []).filter(does);
    if (left.length) this.holds.set(who, left);
    else this.holds.delete(who);
  }
}
