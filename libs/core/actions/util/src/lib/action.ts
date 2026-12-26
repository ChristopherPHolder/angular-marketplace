export type ActionParams = Readonly<Record<string, string>>;

/** Something that can be asked for by name, from a widget or from the configuration. */
export interface Action {
  /** Such as `bag.add`. */
  readonly name: string;
  readonly params?: ActionParams;
}

/**
 * Runs in an injection context, so it may call `inject()` before its first `await`.
 * With `turnOn` among the params, something that is on already stays on: a visitor
 * asked for it, and couldn’t see that it is.
 */
export type ActionHandler = (params: ActionParams) => void | Promise<void>;

/**
 * For something that is on or off, such as saving. Called once, where it may
 * inject, and what it returns reads signals: buttons follow by themselves.
 */
export type ActionState = () => (params: ActionParams) => boolean;

/** What the app knows about an action before loading the code that handles it. */
export interface ActionDefinition {
  readonly name: string;
  /** The domain that handles it. Switched off means the action doesn't exist. */
  readonly module: string;
  /** Visitors sign in first, and the action continues afterwards. */
  readonly signedIn?: boolean;
  readonly permission?: string;
  readonly load: () => Promise<ActionHandler>;
  readonly loadState?: () => Promise<ActionState>;
}

/** Runs actions by name. `core/actions/data-access` provides it. */
export abstract class Actions {
  /** Whether to show a button for it. Reactive when read in a template. */
  abstract isAvailable(name: string): boolean;
  /** Whether it is on already: saved, for example. Reactive, and off until known. */
  abstract isOn(action: Action): boolean;
  abstract run(action: Action): Promise<void>;
}
