import {
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { Section } from '@marketplace/core/configuration/util';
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
import { SaveBar } from '@marketplace/studio/markets/ui';
import { PlaceEditor } from '../place-editor/place-editor';
import { Spot } from '../spots';
import { WidgetDrawer } from '../widget-drawer/widget-drawer';

/** What goes where on one page. The preview beside it follows every change. */
@Component({
  selector: 'studio-layout-editor-page',
  imports: [
    Alert,
    ErrorMessage,
    LayoutSettings,
    MarketLink,
    PageHeading,
    PageLayout,
    PlaceEditor,
    SaveBar,
    Skeleton,
    Slot,
    TextPipe,
    WidgetDrawer,
  ],
  templateUrl: './layout-editor-page.html',
  styleUrl: './layout-editor-page.scss',
})
export class LayoutEditorPage {
  /** From the address, such as `?pageName=search/results/results`. */
  readonly pageName = input<string>();

  protected readonly store = inject(LayoutsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('studio.layouts.manage'),
  );
  protected readonly saving = new Attempt();
  protected readonly spot = signal<Spot | undefined>(undefined);
  protected readonly templateOptions = this.store.options(
    () => this.store.page()?.template,
  );

  constructor() {
    describePage(() => ({
      title: 'Layout editor',
      description: 'Say what goes where on a page.',
      isPrivate: true,
    }));
    effect(() => {
      this.store.open(this.pageName());
      this.spot.set(undefined);
    });
  }

  protected fill(place: string, sections: readonly Section[]): void {
    const { slots } = this.store.configuration();
    this.store.change({ slots: { ...slots, [place]: sections } });
  }

  protected save(): void {
    void this.saving.run(() => this.store.savePages());
  }
}
