import {
  EnvironmentInjector,
  InjectionToken,
  Service,
  WritableSignal,
  afterNextRender,
  inject,
  runInInjectionContext,
  signal,
  untracked,
} from '@angular/core';
import { Router } from '@angular/router';
import {
  Action,
  ActionCheck,
  ActionDefinition,
  ActionState,
  Actions,
  checkAction,
} from '@marketplace/core/actions/util';
import { ErrorReporter } from '@marketplace/core/errors/util';
import { Modules } from '@marketplace/core/modules/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Session } from '@marketplace/core/session/util';
import { Tracker } from '@marketplace/core/tracking/util';
import { PendingAction } from './pending-action';

export const ACTION_DEFINITIONS = new InjectionToken<
  readonly (readonly ActionDefinition[])[]
>('ActionDefinitions');

type State = WritableSignal<ReturnType<ActionState> | undefined>;

@Service({ autoProvided: false })
export class ActionRunner extends Actions {
  private readonly injector = inject(EnvironmentInjector);
  private readonly router = inject(Router);
  private readonly modules = inject(Modules);
  private readonly session = inject(Session);
  private readonly permissions = inject(Permissions);
  private readonly tracker = inject(Tracker);
  private readonly errors = inject(ErrorReporter);
  private readonly pending = inject(PendingAction);
  private readonly definitions = new Map(
    inject(ACTION_DEFINITIONS)
      .flat()
      .map((definition) => [definition.name, definition]),
  );

  private readonly states = new Map<string, State>();

  isAvailable(name: string): boolean {
    return this.check(this.definitions.get(name)) !== 'unavailable';
  }

  isOn({ name, params = {} }: Action): boolean {
    const definition = this.definitions.get(name);
    if (!definition?.loadState || this.check(definition) !== 'ready')
      return false;
    return this.stateOf(name, definition.loadState)()?.(params) ?? false;
  }

  /** Never rejects. The handler tells people what happened, good or bad. */
  async run(action: Action): Promise<void> {
    const { name, params = {} } = action;
    const definition = this.definitions.get(name);
    try {
      if (!definition) throw new Error(`There is no action "${name}"`);
      switch (this.check(definition)) {
        case 'unavailable':
          return;
        case 'sign-in':
          return await this.signInFirst(
            definition.loadState
              ? { name, params: { ...params, turnOn: 'yes' } }
              : action,
          );
        case 'ready': {
          this.track(action);
          const handle = await definition.load();
          await runInInjectionContext(this.injector, () => handle(params));
        }
      }
    } catch (error) {
      this.errors.report(error, `action ${name}`);
    }
  }

  private track(action: Action): void {
    // Taking something back is no other time somebody wanted it.
    if (this.isOn(action)) return;
    const { listingId } = action.params ?? {};
    this.tracker.track({
      type: 'click',
      target: action.name,
      ...(listingId ? { listing: listingId } : {}),
    });
  }

  /** Loaded when the first button asks, and after the page is there. */
  private stateOf(name: string, load: () => Promise<ActionState>) {
    const known = this.states.get(name);
    if (known) return known;
    const state: State = signal(undefined);
    this.states.set(name, state);
    // A template asks, and there nobody may start anything.
    untracked(() =>
      afterNextRender(
        async () => {
          try {
            const read = await load();
            state.set(runInInjectionContext(this.injector, read));
          } catch (error) {
            this.errors.report(error, `state of action ${name}`);
          }
        },
        { injector: this.injector },
      ),
    );
    return state;
  }

  private check(definition: ActionDefinition | undefined): ActionCheck {
    return checkAction(definition, {
      isOn: (module) => this.modules.isOn(module),
      isSignedIn: this.session.isSignedIn(),
      can: (permission) => this.permissions.can(permission),
    });
  }

  private async signInFirst(action: Action): Promise<void> {
    const returnTo = this.router.url;
    this.pending.keep(action, returnTo);
    // Every address starts with the market.
    const market = returnTo.split(/[/?#]/)[1];
    await this.router.navigate(['/', market, 'sign-in'].filter(Boolean), {
      queryParams: { returnTo },
    });
  }
}
