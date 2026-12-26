import { ResourceRef, Signal, computed, signal } from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { StatusOf, Thing } from '@marketplace/core/kinds/util';
import { NextStep } from '@marketplace/core/processes/util';
import { DomainStore, SentForm } from './domain-store';
import { KindLoader, KindSource, withAlways } from './kind-loader';

/** What a store changes things with. */
export interface KindKeeper<T extends Thing, Draft> extends KindSource<T> {
  create(draft: Draft): Promise<T>;
  change(id: string, changes: Partial<Draft>): Promise<T>;
  remove(id: string): Promise<void>;
}

/**
 * A domain that is about one kind of thing: it lists them, moves them on and
 * changes them, and every open list loads again.
 *
 * ```ts
 * @Service()
 * export class VehiclesStore extends KindStore<Vehicle, VehicleDraft> {
 *   protected readonly domain = 'fleet/vehicles';
 *   protected readonly loader = inject(VehicleLoader);
 *   protected readonly repository = inject(VehicleRepository);
 *   protected override readonly moves = ['workshop', 'ready', 'retired'];
 * }
 * ```
 */
export abstract class KindStore<
  T extends Thing,
  Draft = Partial<T>,
> extends DomainStore {
  protected abstract readonly loader: KindLoader<T>;
  protected abstract readonly repository: KindKeeper<T, Draft>;
  /** What people can make of one here. Others may do more elsewhere. */
  protected readonly moves: readonly StatusOf<T>[] = [];
  /** What every list asks for, such as one side of a sale. */
  protected readonly always: ListRequest = {};
  /** Topics after which every list loads again. */
  protected readonly hears: readonly string[] = [];
  /** Others whose lists change along with these. */
  protected readonly leavesTracesIn: readonly { refresh(): void }[] = [];

  /** For what a store loads besides its lists: grows with every change. */
  protected readonly version = signal(0);

  /** A page of them at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<T> | undefined> {
    const found = this.loader.list(() => withAlways(request(), this.always));
    return reloadOn(found, () => {
      this.version();
      for (const topic of this.hears) this.notifier.about(topic)();
    });
  }

  one(id: () => string | undefined): ResourceRef<T | undefined> {
    return this.loader.one(id);
  }

  /** How many there are, such as `count({ status: 'ready' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** Whether anything can be done with some of them here. */
  get canMove(): boolean {
    return this.moves.length > 0;
  }

  /** What can be done with this one now. */
  steps(one: T): readonly NextStep<StatusOf<T>>[] {
    const next = this.repository.kind.nextOf(one);
    return this.moves
      .filter((status) => next.includes(status))
      .map((value) => {
        const status = this.repository.kind.statuses?.find(
          (one) => one.value === value,
        );
        return {
          value,
          label: status?.step ?? status?.label ?? value,
          ...(status?.isFinal && { isFinal: true }),
        };
      });
  }

  async move(one: T, status: StatusOf<T>): Promise<T> {
    const moved = await this.repository.change(one.id, {
      status,
    } as unknown as Partial<Draft>);
    this.loader.remember([moved]);
    this.tell(status, moved);
    this.refresh();
    return moved;
  }

  async add(draft: Draft): Promise<T> {
    const created = await this.repository.create(draft);
    this.loader.remember([created]);
    this.tell('create', created);
    this.refresh();
    return created;
  }

  async change(id: string, changes: Partial<Draft>): Promise<T> {
    const changed = await this.repository.change(id, changes);
    this.loader.remember([changed]);
    this.refresh();
    return changed;
  }

  async remove(ids: readonly string[] | ReadonlySet<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  override async send(
    what: string,
    answers: Readonly<Record<string, unknown>>,
    about?: string,
  ): Promise<SentForm> {
    const sent = await super.send(what, answers, about);
    this.refresh();
    return sent;
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    for (const other of this.leavesTracesIn) other.refresh();
  }
}
