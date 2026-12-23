import {
  DestroyRef,
  ResourceRef,
  Service,
  computed,
  inject,
  resource,
} from '@angular/core';
import type { Page } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Session } from '@marketplace/core/session/util';
import {
  WorkflowLoader,
  WorkflowRepository,
} from '@marketplace/entities/workflow/data-access';
import type {
  Workflow,
  WorkflowDraft,
  WorkflowKind,
} from '@marketplace/entities/workflow/model';
import { UserRepository } from '@marketplace/entities/user/data-access';
import { WorkflowsApi } from './workflows-api';

/** No company has more of one kind. */
const ALL = 100;

/** What somebody says before there is anything to edit. */
export type NewWorkflow = Pick<
  WorkflowDraft,
  'kind' | 'name' | 'team' | 'purpose'
> &
  Partial<Pick<WorkflowDraft, 'definition' | 'limitPerHour' | 'minutesSaved'>>;

export interface Colleague {
  readonly id: string;
  readonly name: string;
}

/** Everything that works by itself in this market, whatever kind it is. */
@Service()
export class WorkflowsStore {
  private readonly repository = inject(WorkflowRepository);
  private readonly loader = inject(WorkflowLoader);
  private readonly users = inject(UserRepository);
  private readonly api = inject(WorkflowsApi);
  private readonly session = inject(Session);
  private readonly market = inject(MarketStore);
  private readonly shown = new Set<ResourceRef<unknown>>();
  private readonly me = computed(() => this.session.user()?.id);

  /** All of one kind, or of every kind. Follows what is changed here. */
  all(kind?: WorkflowKind): ResourceRef<Page<Workflow> | undefined> {
    const workflows = this.loader.list(() => ({
      pageSize: ALL,
      sort: 'name',
      ...(kind ? { filters: { kind } } : {}),
    }));
    this.shown.add(workflows);
    inject(DestroyRef).onDestroy(() => this.shown.delete(workflows));
    return workflows;
  }

  one(id: () => string | undefined): ResourceRef<Workflow | undefined> {
    return this.loader.one(id);
  }

  /** Whoever works here, by name. They can look after something, or be asked. */
  colleagues(): ResourceRef<readonly Colleague[] | undefined> {
    return resource({
      id: `automation:colleagues:${this.market.configuration().market}`,
      loader: async () => {
        const { items } = await this.users.list({
          filters: { role: 'staff' },
          sort: 'name',
          pageSize: ALL,
        });
        return items.map(({ id, name }) => ({ id, name }));
      },
    });
  }

  /** Whoever begins something looks after it, until they hand it on. */
  async begin(answers: NewWorkflow): Promise<Workflow> {
    const ownerId = this.me();
    if (!ownerId) throw new Error('Only somebody who is signed in can begin');
    return this.follow(
      this.repository.create({
        definition: {},
        limitPerHour: 60,
        minutesSaved: 5,
        ...answers,
        ownerId,
      }),
    );
  }

  /** Keeps a draft. What runs stays the same until it is published. */
  save(id: string, changes: Partial<WorkflowDraft>): Promise<Workflow> {
    return this.follow(this.repository.change(id, changes));
  }

  publish(id: string, note: string): Promise<Workflow> {
    return this.follow(this.api.publish(id, note));
  }

  /** Nobody can put a colleague in charge, only themselves. */
  takeOver({ id }: Pick<Workflow, 'id'>): Promise<Workflow> {
    return this.follow(this.api.takeOver(id));
  }

  switchOn({ id }: Workflow): Promise<Workflow> {
    return this.save(id, { status: 'on' });
  }

  switchOff({ id }: Workflow): Promise<Workflow> {
    return this.save(id, { status: 'paused' });
  }

  /** It never runs again, and what it did can still be looked at. */
  archive({ id }: Workflow): Promise<Workflow> {
    return this.save(id, { status: 'archived' });
  }

  /** The same again as a draft, under another name. */
  copy(workflow: Workflow, name: string): Promise<Workflow> {
    const { kind, team, purpose, definition, limitPerHour, minutesSaved } =
      workflow;
    return this.begin({
      ...{ kind, team, definition, limitPerHour, minutesSaved, name },
      ...(purpose ? { purpose } : {}),
    });
  }

  /** @returns the id of the run */
  start({ id }: Workflow): Promise<string> {
    return this.api.start(id);
  }

  private async follow(change: Promise<Workflow>): Promise<Workflow> {
    const workflow = await change;
    for (const workflows of this.shown) workflows.reload();
    return workflow;
  }
}
