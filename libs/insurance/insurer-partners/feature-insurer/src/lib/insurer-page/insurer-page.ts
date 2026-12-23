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
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Partner,
  PartnerStatus,
  partnerTitle,
} from '@marketplace/entities/partner/model';
import {
  PartnerHighlight,
  PartnerInspector,
  PartnerLabel,
  PartnerTile,
  PartnerTitlePipe,
} from '@marketplace/entities/partner/ui';
import { InsurerPartnersStore } from '@marketplace/insurance/insurer-partners/data-access';
import { InsurerPageFacts } from '../insurer-page-facts/insurer-page-facts';
import { InsurerPageStory } from '../insurer-page-story/insurer-page-story';

/** Products, commission and claim record. */
@Component({
  selector: 'insurance-insurer-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    InsurerPageFacts,
    InsurerPageStory,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    PartnerHighlight,
    PartnerInspector,
    PartnerLabel,
    PartnerTile,
    PartnerTitlePipe,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './insurer-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class InsurerPage {
  private readonly store = inject(InsurerPartnersStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('insurance.insurer-partners.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly partner = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.partner.hasValue() &&
    this.permissions.can('insurance.insurer-partners.manage')
      ? this.store.steps(this.partner.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const partner = this.partner.hasValue()
        ? this.partner.value()
        : undefined;
      return {
        title: partner ? partnerTitle(partner) : 'Insurer',
        description: partner?.about,
        isPrivate: true,
      };
    });
  }

  protected async move(status: PartnerStatus): Promise<void> {
    const partner = this.partner.value();
    if (!partner) return;
    await this.moving.run(async () =>
      this.partner.set(await this.store.move(partner, status)),
    );
  }
  protected async save(changes: Partial<Partner>): Promise<void> {
    const partner = this.partner.value();
    if (!partner) return;
    await this.saving.run(async () =>
      this.partner.set(await this.store.change(partner.id, changes)),
    );
  }
}
