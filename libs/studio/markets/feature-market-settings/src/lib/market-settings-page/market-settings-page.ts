import { Component, computed, inject } from '@angular/core';
import { loyaltyProgramOf } from '@marketplace/core/configuration/util';
import { RouterLink } from '@angular/router';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';
import {
  BuildingBlocks,
  CURRENCIES,
  editSections,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';
import { DraftEditor } from '@marketplace/studio/markets/ui';
import { PointRules } from '../point-rules/point-rules';
import { VisitorQuestions } from '../visitor-questions/visitor-questions';

/** What a market is called, which language and money it uses, and what it asks its visitors. */
@Component({
  selector: 'studio-market-settings-page',
  imports: [
    DraftEditor,
    FormField,
    Input,
    PageHeading,
    PageLayout,
    RouterLink,
    Select,
    Slot,
    PointRules,
    TextPipe,
    VisitorQuestions,
  ],
  templateUrl: './market-settings-page.html',
  styleUrl: './market-settings-page.scss',
})
export class MarketSettingsPage {
  protected readonly editing = editSections(
    'studio.markets.manage',
    'name',
    'language',
    'currency',
    'consent',
    'loyalty',
  );
  protected readonly draft = inject(StudioDraft);
  protected readonly languages = inject(BuildingBlocks).languages;
  protected readonly currencies = CURRENCIES;
  protected readonly market = this.draft.configuration;
  /** Only where people collect points, and for somebody who may change it. */
  protected readonly program = computed(() => {
    const market = this.market();
    return market?.modules.includes('account/loyalty') &&
      this.editing.canManage()
      ? loyaltyProgramOf(market)
      : undefined;
  });

  /** A market always has a name. */
  constructor() {
    describePage(() => ({
      title: 'Market settings',
      description:
        'What it is called, the language it speaks first and the money it counts in.',
      isPrivate: true,
    }));
  }

  protected rename(name: string): void {
    if (name.trim()) this.draft.edit({ name: name.trim() });
  }
}
