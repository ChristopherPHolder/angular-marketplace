import { Injectable, Signal, signal } from '@angular/core';
import type { Purpose } from '@marketplace/core/configuration/util';

/** What somebody answered, and when. */
export interface ConsentAnswer {
  readonly allowed: readonly Purpose[];
  readonly at: string;
  /** Of the question. A market that asks for more has to ask again. */
  readonly version: number;
}

/**
 * Whether this visit may be used for something. `core/consent/data-access` provides
 * it. Until then nothing is allowed, and nobody is asked.
 */
@Injectable({ providedIn: 'root', useFactory: () => new NothingAllowed() })
export abstract class Consent {
  /** What this market asks for. */
  abstract readonly purposes: Signal<readonly Purpose[]>;
  /** Nothing while nobody answered, or since the question changed. */
  abstract readonly answer: Signal<ConsentAnswer | undefined>;
  /** Whether somebody has to be asked. Never on the server, which doesn't know who looks. */
  abstract readonly isOpen: Signal<boolean>;
  /** The browser itself says no to being followed. People can still allow something here. */
  abstract readonly browserRefuses: boolean;
  /** Follows the answer when it is read in a signal. */
  abstract isAllowed(purpose: Purpose): boolean;
  abstract choose(allowed: readonly Purpose[]): void;
}

class NothingAllowed extends Consent {
  readonly purposes = signal<readonly Purpose[]>([]).asReadonly();
  readonly answer = signal(undefined).asReadonly();
  readonly isOpen = signal(false).asReadonly();
  readonly browserRefuses = false;

  isAllowed(): boolean {
    return false;
  }

  choose(): void {
    throw new Error('Add provideConsent() to the application');
  }
}
