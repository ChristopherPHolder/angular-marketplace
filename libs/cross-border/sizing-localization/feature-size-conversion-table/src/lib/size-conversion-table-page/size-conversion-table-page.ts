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
import { describePage } from '@marketplace/core/seo/data-access';
import { SizingLocalizationStore } from '@marketplace/cross-border/sizing-localization/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  BusinessRule,
  businessRuleTitle,
} from '@marketplace/entities/business-rule/model';
import {
  BusinessRuleHighlight,
  BusinessRuleInspector,
  BusinessRuleLabel,
  BusinessRuleTile,
  BusinessRuleTitlePipe,
} from '@marketplace/entities/business-rule/ui';
import { SizeConversionTablePageFacts } from '../size-conversion-table-page-facts/size-conversion-table-page-facts';
import { SizeConversionTablePageStory } from '../size-conversion-table-page-story/size-conversion-table-page-story';

/** The rows of sizes, and where they apply. */
@Component({
  selector: 'cross-border-size-conversion-table-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    BusinessRuleHighlight,
    BusinessRuleInspector,
    BusinessRuleLabel,
    BusinessRuleTile,
    BusinessRuleTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    SizeConversionTablePageFacts,
    SizeConversionTablePageStory,
    Slot,
    TextPipe,
  ],
  templateUrl: './size-conversion-table-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class SizeConversionTablePage {
  private readonly store = inject(SizingLocalizationStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('cross-border.sizing-localization.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly businessRule = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const businessRule = this.businessRule.hasValue()
        ? this.businessRule.value()
        : undefined;
      return {
        title: businessRule
          ? businessRuleTitle(businessRule)
          : 'Size conversion table',
        description: 'The rows of sizes, and where they apply.',
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<BusinessRule>): Promise<void> {
    const businessRule = this.businessRule.value();
    if (!businessRule) return;
    await this.saving.run(async () =>
      this.businessRule.set(await this.store.change(businessRule.id, changes)),
    );
  }
}
