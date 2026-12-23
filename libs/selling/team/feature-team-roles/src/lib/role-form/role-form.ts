import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { CompanyRole } from '@marketplace/core/session/util';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { TeamStore } from '@marketplace/selling/team/data-access';
import {
  JobLevel,
  TeamJob,
  jobLevel,
  teamJobs,
  withJob,
} from '@marketplace/selling/team/util';

const LEVELS = [
  { value: 'none', label: 'No' },
  { value: 'look', label: 'Only looks' },
  { value: 'change', label: 'Yes' },
] as const;

const PROBLEMS: Readonly<Record<number, string>> = {
  403: 'You can’t give more than you may do yourself.',
  409: 'There is a role with this name.',
};

/** A name, and how far it goes in each part of the work. */
@Component({
  selector: 'selling-role-form',
  imports: [
    Alert,
    Button,
    FormField,
    Input,
    SegmentedControl,
    SegmentedOption,
    TextPipe,
  ],
  templateUrl: './role-form.html',
  styleUrl: './role-form.scss',
})
export class RoleForm {
  private readonly store = inject(TeamStore);

  /** Without an id it is a new one. */
  readonly role = input.required<
    Omit<CompanyRole, 'id'> & { readonly id?: string }
  >();
  readonly all = input.required<readonly string[]>();
  /** What whoever changes it may do. */
  readonly own = input.required<readonly string[]>();
  /** How many have this role. */
  readonly people = input.required<number>();
  readonly closed = output<void>();

  protected readonly name = linkedSignal(() => this.role().name);
  private readonly permissions = linkedSignal(() => this.role().permissions);
  protected readonly levels = LEVELS;
  protected readonly jobs = computed(() =>
    teamJobs(this.all()).map((job) => ({
      job,
      level: jobLevel(this.permissions(), job, this.all()),
      // Nobody gives more than they have.
      most: jobLevel(this.own(), job, this.all()),
    })),
  );
  protected readonly isReady = computed(
    () => Boolean(this.name().trim()) && this.permissions().length > 0,
  );

  protected readonly work = new Attempt(
    (error) =>
      PROBLEMS[(error as { status?: number }).status ?? 0] ??
      'That didn’t work. Try it again in a moment.',
  );

  protected canChoose(most: JobLevel, level: string): boolean {
    return level === 'none' || most === 'change' || most === level;
  }

  protected set(job: TeamJob, level: string): void {
    if (level !== 'none' && level !== 'look' && level !== 'change') return;
    this.permissions.update((now) => withJob(now, job, level, this.all()));
  }

  protected async save(): Promise<void> {
    const isDone = await this.work.run(() =>
      this.store.saveRole(this.role().id, {
        name: this.name().trim(),
        permissions: this.permissions(),
      }),
    );
    if (isDone) this.closed.emit();
  }

  protected async remove(id: string): Promise<void> {
    if (await this.work.run(() => this.store.removeRole(id))) {
      this.closed.emit();
    }
  }
}
