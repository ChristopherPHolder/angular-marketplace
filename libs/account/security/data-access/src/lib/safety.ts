import { ResourceRef, Service, inject, resource } from '@angular/core';
import { AccountSecurity } from '@marketplace/core/authentication/data-access';
import { Device, SecondStep } from '@marketplace/core/authentication/util';
import { SafetyPoint, checkSafety } from './safety-check';

/** How safe the account of whoever is signed in is. Call it where a component is created. */
@Service()
export class Safety {
  private readonly security = inject(AccountSecurity);

  secondStep(): ResourceRef<SecondStep | undefined> {
    return resource({
      id: 'account-second-step',
      loader: () => this.security.secondStep(),
    });
  }

  /** Where they are signed in. */
  devices(): ResourceRef<readonly Device[] | undefined> {
    return resource({
      id: 'account-devices',
      loader: () => this.security.devices(),
    });
  }

  points(): ResourceRef<readonly SafetyPoint[] | undefined> {
    return resource({
      id: 'account-safety',
      loader: async () => {
        const [secondStep, devices] = await Promise.all([
          this.security.secondStep(),
          this.security.devices(),
        ]);
        return checkSafety(secondStep, devices, Date.now());
      },
    });
  }
}
