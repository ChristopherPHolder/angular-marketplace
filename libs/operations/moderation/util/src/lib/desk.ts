/** Who has a listing open right now, so that two people don't check the same one. */
export interface DeskLook {
  readonly listingId: string;
  readonly personName: string;
  readonly isMine: boolean;
}

/** Somebody isn't sure, and wants another pair of eyes. */
export interface SecondLook {
  readonly listingId: string;
  readonly question: string;
  readonly askedByName: string;
  readonly askedAt: string;
  /** Whoever asked can't answer it. */
  readonly isMine: boolean;
}

/** What people who check listings know about each other. */
export interface Desk {
  readonly looks: readonly DeskLook[];
  readonly secondLooks: readonly SecondLook[];
}

export const EMPTY_DESK: Desk = { looks: [], secondLooks: [] };

/** A look is over when the browser doesn't say anymore that it goes on. */
export const LOOK_LASTS = 90_000;
