import { Signal, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';

/**
 * The `:id` in the address: `readonly id = injectRouteId()`. Unlike an input it
 * is known at construction, when a resource needs it to find what the server
 * loaded.
 */
export function injectRouteId(): Signal<string> {
  const params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  return computed(() => params().get('id') ?? '');
}
