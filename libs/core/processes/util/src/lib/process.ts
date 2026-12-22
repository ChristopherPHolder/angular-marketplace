/**
 * The steps of a sale, booking or claim. They are fixed in code: a market
 * chooses which processes it uses, not how they work.
 */
export interface Process {
  /** Such as `offer`. */
  readonly name: string;
  /** Every state it can be in, by name. */
  readonly states: Readonly<Record<string, ProcessState>>;
  /** The states it goes through when all goes well, first to last. */
  readonly path: readonly string[];
}

export interface ProcessState {
  /** In English, such as `Deposit paid`. */
  readonly label: string;
  /** What can happen from here. Nothing means it's over. */
  readonly moves?: readonly ProcessMove[];
  /** The domain that does this step. A market without it skips the step. */
  readonly module?: string;
}

export interface ProcessMove {
  /** Such as `accept`. */
  readonly name: string;
  readonly label: string;
  /** The state after it. */
  readonly to: string;
  /** Who may do it, such as `seller`. Without it, only the backend can. */
  readonly by?: string;
  /** For companies, where not everybody may do everything. */
  readonly permission?: string;
  /** Such as declining, which can't be taken back. */
  readonly isFinal?: boolean;
}

/** One offer, booking or claim on its way. The backend owns it; this is a copy. */
export interface ProcessRun {
  readonly id: string;
  readonly process: string;
  readonly state: string;
  /** Every state so far, the current one last. */
  readonly history: readonly { readonly state: string; readonly at: string }[];
  /** Who the current person is in it, such as `buyer`. */
  readonly role: string;
  /** When the current state ends by itself. */
  readonly expiresAt?: string;
}

/** Fails at startup, not halfway through somebody's sale. */
export function defineProcess(process: Process): Process {
  const { name, states, path } = process;
  const used = [
    ...path,
    ...Object.values(states).flatMap(({ moves = [] }) =>
      moves.map(({ to }) => to),
    ),
  ];
  const missing = used.find((state) => !(state in states));
  if (missing) throw new Error(`${name} has no state "${missing}"`);
  return process;
}
