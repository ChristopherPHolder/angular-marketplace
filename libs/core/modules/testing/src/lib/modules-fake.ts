import {
  EnvironmentProviders,
  Service,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
  signal,
} from '@angular/core';
import { Modules } from '@marketplace/core/modules/util';

/** For tests that need switches but no market. */
@Service({ autoProvided: false })
export class ModulesFake extends Modules {
  private readonly switchedOn = signal<ReadonlySet<string>>(new Set());

  override isOn(module: string): boolean {
    return this.switchedOn().has(module);
  }

  /** Replaces what was on before. */
  switchOnOnly(...modules: readonly string[]): void {
    this.switchedOn.set(new Set(modules));
  }
}

/** `provideModulesFake('purchase/bag')` switches that on and nothing else. */
export function provideModulesFake(
  ...modules: readonly string[]
): EnvironmentProviders {
  return makeEnvironmentProviders([
    ModulesFake,
    { provide: Modules, useExisting: ModulesFake },
    provideEnvironmentInitializer(() =>
      inject(ModulesFake).switchOnOnly(...modules),
    ),
  ]);
}
