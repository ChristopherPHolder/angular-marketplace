import {
  DestroyRef,
  Signal,
  computed,
  inject,
  signal,
  untracked,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';

/** What a page starts with. The type of each value says how the address is read. */
export type AddressRecord = Readonly<Record<string, string | number>>;

/** How long people may drag a slider before the address follows, in milliseconds. */
const PATIENCE = 300;

/**
 * What somebody set on a page, kept in the address, so a calculation can be sent
 * to somebody else: `?price=18000&months=48`. The page answers at once, and the
 * address follows when they stop moving. What is as it was at the start is left out.
 */
export class AddressValues<V extends AddressRecord> {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly query: Signal<ParamMap> = toSignal(
    this.route.queryParamMap,
    { requireSync: true },
  );
  /** Set here, and not in the address yet. */
  private readonly moved = signal<Partial<V>>({});
  private timer: ReturnType<typeof setTimeout> | undefined;

  readonly values = computed(
    (): V => this.fit({ ...this.start(), ...this.read(), ...this.moved() }),
  );

  constructor(
    private readonly start: () => V,
    /** Brings what people wrote into the address by hand back to what is possible. */
    private readonly fit: (values: V) => V = (values) => values,
  ) {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  change(changes: Partial<V>): void {
    this.moved.update((moved) => ({ ...moved, ...changes }));
    clearTimeout(this.timer);
    this.timer = setTimeout(() => void this.write(), PATIENCE);
  }

  private read(): Partial<V> {
    const query = this.query();
    const known = Object.entries(this.start()).flatMap(([name, usual]) => {
      const written = query.get(name);
      if (written === null) return [];
      if (typeof usual === 'string') return [[name, written]];
      const number = written.trim() === '' ? NaN : Number(written);
      return Number.isFinite(number) ? [[name, number]] : [];
    });
    return Object.fromEntries(known) as Partial<V>;
  }

  private async write(): Promise<void> {
    const moved = untracked(this.moved);
    const start = untracked(this.start);
    const values = untracked(this.values);
    await this.router.navigate([], {
      relativeTo: this.route,
      queryParams: Object.fromEntries(
        Object.entries(values).map(([name, value]) => [
          name,
          value === start[name] ? null : value,
        ]),
      ),
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
    // Somebody may have gone on in the meantime.
    this.moved.update((now) => (now === moved ? {} : now));
  }
}

/** `readonly loan = injectAddressValues(() => ({ price: 15000, months: 48 }))` */
export function injectAddressValues<V extends AddressRecord>(
  start: () => V,
  fit?: (values: V) => V,
): AddressValues<V> {
  return new AddressValues(start, fit);
}
