import { isPlatformBrowser } from '@angular/common';
import {
  EnvironmentProviders,
  PLATFORM_ID,
  effect,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
  signal,
  untracked,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { ActionDefinition, Actions } from '@marketplace/core/actions/util';
import { Session } from '@marketplace/core/session/util';
import { ACTION_DEFINITIONS, ActionRunner } from './action-runner';
import { PendingAction } from './pending-action';

/** Every action the app knows. */
export function provideActions(
  definitions: readonly ActionDefinition[],
): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: ACTION_DEFINITIONS, useValue: definitions, multi: true },
    ActionRunner,
    { provide: Actions, useExisting: ActionRunner },
    provideEnvironmentInitializer(() => {
      if (isPlatformBrowser(inject(PLATFORM_ID))) resumeAfterReturning();
    }),
  ]);
}

function resumeAfterReturning(): void {
  const actions = inject(Actions);
  const session = inject(Session);
  const pending = inject(PendingAction);
  const url = signal<string | undefined>(undefined);
  inject(Router)
    .events.pipe(takeUntilDestroyed())
    .subscribe((event) => {
      if (event instanceof NavigationEnd) url.set(event.urlAfterRedirects);
    });
  // Whichever comes last: being back on the page, or knowing who is signed in.
  // So it also works for signing in without leaving the page.
  effect(() => {
    const current = url();
    if (!current || !session.isSignedIn()) return;
    untracked(() => {
      const action = pending.take(current);
      if (action) void actions.run(action);
    });
  });
}
