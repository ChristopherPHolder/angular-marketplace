import {
  Injector,
  Service,
  Signal,
  WritableSignal,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { BrowserStorage } from './browser-storage';

/** Something this browser still knows next time. */
export interface Remembered<T> extends Signal<T> {
  set(value: T): void;
}

/** Everybody who asks for the same key gets the same signal. */
@Service()
class RememberedValues {
  private readonly storage = inject(BrowserStorage);
  private readonly injector = inject(Injector);
  private readonly known = new Map<string, WritableSignal<unknown>>();

  get<T>(key: string, read: (stored: unknown) => T): Remembered<T> {
    const value = (this.known.get(key) ?? this.start(key, read)) as Signal<T>;
    return Object.assign(() => value(), {
      set: (next: T) => {
        this.known.get(key)?.set(next);
        this.storage.set(key, next);
      },
    }) as Remembered<T>;
  }

  private start<T>(
    key: string,
    read: (stored: unknown) => T,
  ): WritableSignal<unknown> {
    const nothing: unknown = read(undefined);
    const value = signal(nothing);
    this.known.set(key, value);
    // The server can't know this. Both start with nothing, so hydrating fits.
    afterNextRender(
      () => {
        const stored = this.storage.get(key);
        // Somebody may have been faster.
        if (stored !== undefined && value() === nothing)
          value.set(read(stored));
      },
      { injector: this.injector },
    );
    return value;
  }
}

/**
 * A signal that this browser keeps:
 * `readonly avoids = injectRemembered('avoids', readWords)`.
 *
 * @param read makes sense of what was stored, maybe by an older version, and
 * of `undefined` for nothing yet
 */
export function injectRemembered<T>(
  key: string,
  read: (stored: unknown) => T,
): Remembered<T> {
  return inject(RememberedValues).get(key, read);
}
