import { ActionDefinition } from './action';

export type ActionCheck = 'ready' | 'sign-in' | 'unavailable';

export interface ActionSituation {
  readonly isOn: (module: string) => boolean;
  readonly isSignedIn: boolean;
  readonly can: (permission: string) => boolean;
}

/** Whether an action can run now, after signing in, or not at all. */
export function checkAction(
  definition: ActionDefinition | undefined,
  { isOn, isSignedIn, can }: ActionSituation,
): ActionCheck {
  if (!definition || !isOn(definition.module)) return 'unavailable';
  const { signedIn, permission } = definition;
  if ((signedIn || permission) && !isSignedIn) return 'sign-in';
  return !permission || can(permission) ? 'ready' : 'unavailable';
}
