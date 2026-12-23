import { Component, computed, inject } from '@angular/core';
import { PartnersStore } from '@marketplace/company-site/partners/data-access';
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
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Partner, partnerTitle } from '@marketplace/entities/partner/model';
import {
  PartnerHighlight,
  PartnerInspector,
  PartnerLabel,
  PartnerTile,
  PartnerTitlePipe,
} from '@marketplace/entities/partner/ui';
import { PartnerProfilePageFacts } from '../partner-profile-page-facts/partner-profile-page-facts';
import { PartnerProfilePageStory } from '../partner-profile-page-story/partner-profile-page-story';

/** What they do, where they are and how to reach them. */
@Component({
  selector: 'company-site-partner-profile-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    PageLayout,
    PartnerHighlight,
    PartnerInspector,
    PartnerLabel,
    PartnerProfilePageFacts,
    PartnerProfilePageStory,
    PartnerTile,
    PartnerTitlePipe,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './partner-profile-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class PartnerProfilePage {
  private readonly store = inject(PartnersStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly partner = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const partner = this.partner.hasValue()
        ? this.partner.value()
        : undefined;
      return {
        title: partner ? partnerTitle(partner) : 'Partner profile',
        description: partner?.about,
        image: partner?.logo?.src,
      };
    });
  }

  protected async save(changes: Partial<Partner>): Promise<void> {
    const partner = this.partner.value();
    if (!partner) return;
    await this.saving.run(async () =>
      this.partner.set(await this.store.change(partner.id, changes)),
    );
  }
}
