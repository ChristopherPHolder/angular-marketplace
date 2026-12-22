import { Process, ProcessMove, ProcessRun } from './process';

export interface ProgressStep {
  readonly state: string;
  readonly label: string;
  readonly status: 'done' | 'current' | 'ahead';
  /** When it got there. */
  readonly at?: string;
}

/**
 * What to show as steps: everything that happened, and then what is still ahead
 * if all goes well. After it was declined or expired, nothing is ahead.
 */
export function progressOf(
  { states, path }: Process,
  { state, history }: ProcessRun,
  isOn: (module: string) => boolean = () => true,
): readonly ProgressStep[] {
  const labelOf = (name: string) => states[name]?.label ?? name;
  const isOver = !states[state]?.moves?.length;
  const position = path.indexOf(state);
  const ahead = position < 0 ? [] : path.slice(position + 1);
  return [
    ...history.map(({ state, at }, index) => ({
      state,
      at,
      label: labelOf(state),
      status:
        index < history.length - 1 || isOver
          ? ('done' as const)
          : ('current' as const),
    })),
    ...ahead
      .filter((name) => {
        const module = states[name]?.module;
        return !module || isOn(module);
      })
      .map((name) => ({
        state: name,
        label: labelOf(name),
        status: 'ahead' as const,
      })),
  ];
}

/** What the current person can do now. */
export function movesFor(
  { states }: Process,
  { state, role, expiresAt }: ProcessRun,
  can: (permission: string) => boolean,
  now = new Date(),
): readonly ProcessMove[] {
  if (expiresAt && new Date(expiresAt) <= now) return [];
  return (states[state]?.moves ?? []).filter(
    ({ by, permission }) => by === role && (!permission || can(permission)),
  );
}
