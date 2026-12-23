import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Policy,
  PolicyStatus,
  policyTitle,
} from '@marketplace/entities/policy/model';
import {
  PolicyHighlight,
  PolicyInspector,
  PolicyLabel,
  PolicyTile,
  PolicyTitlePipe,
} from '@marketplace/entities/policy/ui';
import { ConsentPreferencesStore } from '@marketplace/personalization/consent-preferences/data-access';
import { ConsentRecordPageFacts } from '../consent-record-page-facts/consent-record-page-facts';
import { ConsentRecordPageStory } from '../consent-record-page-story/consent-record-page-story';

/** Wording and history of one choice. */
@Component({
  selector: 'personalization-consent-record-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    ConsentRecordPageFacts,
    ConsentRecordPageStory,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    PolicyHighlight,
    PolicyInspector,
    PolicyLabel,
    PolicyTile,
    PolicyTitlePipe,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './consent-record-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ConsentRecordPage {
  private readonly store = inject(ConsentPreferencesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('personalization.consent-preferences.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly policy = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const policy = this.policy.hasValue() ? this.policy.value() : undefined;
    return [
      { label: 'Applies from', at: policy?.effectiveAt },
      { label: 'Look at it again', at: policy?.reviewAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.policy.hasValue() &&
    this.permissions.can('personalization.consent-preferences.manage')
      ? this.store.steps(this.policy.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const policy = this.policy.hasValue() ? this.policy.value() : undefined;
      return {
        title: policy ? policyTitle(policy) : 'Consent record',
        description: policy?.summary,
        isPrivate: true,
      };
    });
  }

  protected async move(status: PolicyStatus): Promise<void> {
    const policy = this.policy.value();
    if (!policy) return;
    await this.moving.run(async () =>
      this.policy.set(await this.store.move(policy, status)),
    );
  }
  protected async save(changes: Partial<Policy>): Promise<void> {
    const policy = this.policy.value();
    if (!policy) return;
    await this.saving.run(async () =>
      this.policy.set(await this.store.change(policy.id, changes)),
    );
  }
}
