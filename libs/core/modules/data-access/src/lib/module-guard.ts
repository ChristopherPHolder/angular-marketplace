import { inject } from '@angular/core';
import { CanMatchFn } from '@angular/router';
import { Modules } from '@marketplace/core/modules/util';

/**
 * `canMatch: [moduleGuard('purchase/bag')]`
 *
 * Where a market switched the domain off, its pages don't exist: the router looks
 * on, and nothing is downloaded. Goes inside a route that has the `marketGuard`.
 */
export function moduleGuard(module: string): CanMatchFn {
  return () => inject(Modules).isOn(module);
}
