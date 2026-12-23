import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { CompanyTeam } from '@marketplace/core/session/util';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';
import { TeamStore } from '@marketplace/selling/team/data-access';
import { canGive, jobLevel, teamJobs } from '@marketplace/selling/team/util';
import { checkEmail } from '@marketplace/toolkit/validation';

const PROBLEMS: Readonly<Record<number, string>> = {
  403: 'You can’t give more than you may do yourself.',
  409: 'They work here already, or were asked to.',
};

/** Asks somebody by their email address. They choose the shop when they sign in. */
@Component({
  selector: 'selling-invite-somebody',
  imports: [Alert, Button, FormField, Input, Select, TextPipe],
  templateUrl: './invite-somebody.html',
  styleUrl: './invite-somebody.scss',
})
export class InviteSomebody {
  private readonly store = inject(TeamStore);

  readonly team = input.required<CompanyTeam>();
  /** What whoever asks may do. */
  readonly own = input.required<readonly string[]>();

  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly roles = computed(() =>
    this.team().roles.filter((role) => canGive(this.own(), role)),
  );
  /** Least first, so nobody becomes an owner by accident. */
  protected readonly roleId = linkedSignal<string>(
    () =>
      [...this.roles()].sort(
        (one, other) => one.permissions.length - other.permissions.length,
      )[0]?.id ?? '',
  );
  /** What that role is about, in a few words. */
  protected readonly jobs = computed(() => {
    const all = this.team().roles.find(({ isOwner }) => isOwner)?.permissions;
    const role = this.roles().find(({ id }) => id === this.roleId());
    if (!role || !all) return [];
    return teamJobs(all)
      .map((job) => ({ job, level: jobLevel(role.permissions, job, all) }))
      .filter(({ level }) => level !== 'none');
  });
  protected readonly isReady = computed(
    () =>
      Boolean(this.name().trim() && this.roleId()) &&
      checkEmail(this.email()).valid,
  );

  protected readonly invited = signal<string | undefined>(undefined);
  protected readonly work = new Attempt(
    (error) =>
      PROBLEMS[(error as { status?: number }).status ?? 0] ??
      'That didn’t work. Try it again in a moment.',
  );

  protected async invite(): Promise<void> {
    const [name, email] = [this.name().trim(), this.email().trim()];
    this.invited.set(undefined);
    const isDone = await this.work.run(() =>
      this.store.invite({ name, email, roleId: this.roleId() }),
    );
    if (!isDone) return;
    this.invited.set(email);
    this.name.set('');
    this.email.set('');
  }
}
