import {
  EnvironmentProviders,
  Service,
  computed,
  makeEnvironmentProviders,
  signal,
} from '@angular/core';
import {
  Consent,
  ConsentAnswer,
  Purpose,
} from '@marketplace/core/consent/util';

/** Nobody answered yet. Arrange with `setPurposes()` and `refuseInBrowser()`. */
@Service({ autoProvided: false })
export class ConsentFake extends Consent {
  readonly purposes = signal<readonly Purpose[]>(['measuring', 'suggestions']);
  readonly answer = signal<ConsentAnswer | undefined>(undefined);
  readonly isOpen = computed(() => !this.browserRefuses && !this.answer());
  browserRefuses = false;

  isAllowed(purpose: Purpose): boolean {
    return this.answer()?.allowed.includes(purpose) ?? false;
  }

  choose(allowed: readonly Purpose[]): void {
    this.answer.set({ allowed, at: '2026-03-09T12:00:00Z', version: 1 });
  }

  setPurposes(purposes: readonly Purpose[]): void {
    this.purposes.set(purposes);
  }

  refuseInBrowser(): void {
    this.browserRefuses = true;
  }
}

/** @param allowed what somebody said yes to. Without it, nobody answered yet. */
export function provideConsentFake(
  allowed?: readonly Purpose[],
): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: ConsentFake,
      useFactory: () => {
        const fake = new ConsentFake();
        if (allowed) fake.choose(allowed);
        return fake;
      },
    },
    { provide: Consent, useExisting: ConsentFake },
  ]);
}
