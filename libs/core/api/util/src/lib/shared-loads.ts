import {
  DestroyRef,
  Injector,
  PendingTasks,
  ResourceRef,
  Service,
  computed,
  effect,
  inject,
  resource,
  untracked,
} from '@angular/core';
import { startWith } from './remembered';

export interface SharedLoad<T> {
  /** Of the state the server sends along, so it says exactly what this is. */
  readonly id: string;
  readonly loader: () => Promise<T>;
  /** Seen before, such as in a list. It shows until the newest is here. */
  readonly known?: () => T | undefined;
  /** Hears from elsewhere that it changed. Asked once, however many show it. @returns stops it */
  readonly whenChanged?: (reload: () => void) => () => void;
}

interface Held {
  readonly resource: ResourceRef<unknown>;
  readonly users: Set<object>;
  /** Everything it started besides the resource. */
  readonly stop: () => void;
}

/** For nothing to load. It stays idle. */
const NOTHING = '';

/**
 * Ten widgets that show the same thing load it once, and all of them see it when
 * one of them loads it again. It is kept while somebody shows it, so a widget
 * that comes later has it at once.
 */
@Service()
export class SharedLoads {
  private readonly injector = inject(Injector);
  private readonly tasks = inject(PendingTasks);
  private readonly held = new Map<string, Held>();

  /** Follows what is asked for. Call it where `inject()` works. */
  follow<T>(load: () => SharedLoad<T> | undefined): ResourceRef<T | undefined> {
    const user = {};
    // Of whoever asks first: a widget's own data may arrive after the page.
    const tasks = inject(PendingTasks);
    const current = computed(() => {
      const asked = load();
      return untracked(
        () => this.hold(user, asked, tasks) as ResourceRef<T | undefined>,
      );
    });
    untracked(current);
    effect(() => {
      const kept = current();
      this.letGo(user, kept);
    });
    inject(DestroyRef).onDestroy(() => this.letGo(user));
    return delegateTo(current);
  }

  private hold<T>(
    user: object,
    load: SharedLoad<T> | undefined,
    tasks: PendingTasks,
  ) {
    const id = load?.id ?? NOTHING;
    const held = this.held.get(id) ?? this.start(id, load, tasks);
    this.held.set(id, held);
    held.users.add(user);
    return held.resource;
  }

  private start<T>(
    id: string,
    load: SharedLoad<T> | undefined,
    tasks: PendingTasks,
  ): Held {
    // A resource tells the tasks of its injector that it loads.
    const own =
      tasks === this.tasks
        ? undefined
        : Injector.create({
            parent: this.injector,
            providers: [{ provide: PendingTasks, useValue: tasks }],
          });
    const started = resource<unknown, true | undefined>({
      id,
      params: () => (load ? true : undefined),
      loader: async () => load?.loader(),
      injector: own ?? this.injector,
    });
    startWith(started, load?.known?.());
    const stopHearing = load?.whenChanged?.(() => started.reload());
    const stop = () => {
      stopHearing?.();
      started.destroy();
      (own as { destroy?: () => void } | undefined)?.destroy?.();
    };
    return { users: new Set(), resource: started, stop };
  }

  private letGo(user: object, except?: ResourceRef<unknown>): void {
    for (const [id, { resource, users, stop }] of this.held) {
      if (resource === except || !users.delete(user) || users.size) continue;
      this.held.delete(id);
      stop();
    }
  }
}

/** Looks like one resource, whichever it is about right now. */
function delegateTo<T>(
  current: () => ResourceRef<T | undefined>,
): ResourceRef<T | undefined> {
  const value = Object.assign(
    computed(() => current().value()),
    {
      set: (next: T | undefined) => untracked(current).set(next),
      update: (change: (value: T | undefined) => T | undefined) =>
        untracked(current).update(change),
      asReadonly: () => value,
    },
  );
  const delegate = {
    value,
    status: computed(() => current().status()),
    error: computed(() => current().error()),
    isLoading: computed(() => current().isLoading()),
    snapshot: computed(() => current().snapshot()),
    hasValue: () => current().hasValue(),
    set: value.set,
    update: value.update,
    asReadonly: () => delegate,
    reload: () => untracked(current).reload(),
    // Others may still show it.
    destroy: () => undefined,
  };
  return delegate as unknown as ResourceRef<T | undefined>;
}
