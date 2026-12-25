import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { SyncRun, SyncRunDraft } from '@marketplace/entities/sync-run/model';
import {
  SyncRunLoader,
  SyncRunRepository,
} from '@marketplace/entities/sync-run/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Accounts created and removed automatically. */
@Service()
export class ProvisioningStore extends KindStore<SyncRun, SyncRunDraft> {
  protected readonly domain = 'identity/provisioning';
  protected readonly loader = inject(SyncRunLoader);
  protected readonly repository = inject(SyncRunRepository);
  protected override readonly moves = ['running'] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
