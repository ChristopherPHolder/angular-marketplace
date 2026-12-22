import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  LayoutSettings,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { LayoutsStore } from '@marketplace/studio/layouts/data-access';
import { LayoutChoice } from '@marketplace/studio/layouts/ui';
import { SaveBar } from '@marketplace/studio/markets/ui';

/** What stays around every page: the menu, the header and the footer. */
@Component({
  selector: 'studio-choose-a-frame-page',
  imports: [
    Alert,
    ErrorMessage,
    LayoutChoice,
    LayoutSettings,
    MarketLink,
    PageHeading,
    PageLayout,
    SaveBar,
    Skeleton,
    Slot,
    TextPipe,
  ],
  templateUrl: './choose-a-frame-page.html',
  styleUrl: './choose-a-frame-page.scss',
})
export class ChooseAFramePage {
  protected readonly store = inject(LayoutsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('studio.layouts.manage'),
  );
  protected readonly saving = new Attempt();
  protected readonly frames = computed(() =>
    this.store.frames().map(({ name, label }) => ({ value: name, label })),
  );
  protected readonly options = this.store.options(() => ({
    kind: 'frame',
    name: this.store.frame(),
  }));

  constructor() {
    describePage(() => ({
      title: 'Choose a frame',
      description: 'What stays around every page of the market.',
      isPrivate: true,
    }));
    // The preview starts where visitors do.
    this.store.open(undefined);
  }

  protected save(): void {
    void this.saving.run(() => this.store.saveFrame());
  }
}
