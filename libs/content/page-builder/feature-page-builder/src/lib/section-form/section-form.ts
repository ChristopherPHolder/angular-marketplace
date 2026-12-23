import { Component, computed, inject } from '@angular/core';
import {
  MarketStore,
  WidgetPlacement,
} from '@marketplace/core/configuration/util';
import { BlockEditor, Wanted } from '@marketplace/core/editor/ui';
import {
  SECTION_GROUNDS,
  SectionGround,
  WRITING_KINDS,
} from '@marketplace/core/editor/util';
import { LayoutSettings, WhenForm } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaChoice } from '@marketplace/core/media/data-access';
import { Picture } from '@marketplace/core/media/util';
import { WidgetChoice } from '@marketplace/core/widgets/data-access';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { Select } from '@marketplace/design-system/select';
import { PageBuilding } from '@marketplace/content/page-builder/data-access';
import {
  SECTION_ARRANGEMENTS,
  arrangementOf,
} from '@marketplace/content/page-builder/util';

const GROUND_NAMES: Readonly<Record<SectionGround, string>> = {
  plain: 'None',
  soft: 'Soft',
  strong: 'Strong',
  picture: 'Picture',
};

/** What is in the section somebody works on, and how it looks. */
@Component({
  selector: 'content-section-form',
  imports: [
    BlockEditor,
    Button,
    FormField,
    Icon,
    Input,
    LayoutSettings,
    SegmentedControl,
    SegmentedOption,
    Select,
    TextPipe,
    WhenForm,
  ],
  templateUrl: './section-form.html',
  styleUrl: './section-form.scss',
})
export class SectionForm {
  protected readonly building = inject(PageBuilding);
  protected readonly media = inject(MediaChoice);
  private readonly widgets = inject(WidgetChoice);

  private readonly market = inject(MarketStore).configuration;

  protected readonly audiences = computed(() => this.market().audiences ?? []);
  protected readonly arrangements = SECTION_ARRANGEMENTS;
  protected readonly arrangement = computed(() =>
    arrangementOf(this.building.section()?.look.arrangement ?? ''),
  );
  protected readonly grounds = SECTION_GROUNDS.filter(
    (ground) => ground !== 'picture' || this.media.isThere(),
  ).map((value) => ({ value, label: GROUND_NAMES[value] }));
  /** Without anybody who knows the widgets, nobody can choose one. */
  protected readonly kinds = WRITING_KINDS.filter(
    (kind) => kind !== 'widget' || this.widgets.isThere(),
  );

  protected arrange(arrangement: string): void {
    // What was chosen for columns means nothing for tabs.
    this.building.dress({ arrangement, options: {} });
  }

  protected async stand(value: string): Promise<void> {
    const ground =
      SECTION_GROUNDS.find((one) => one === value) ?? SECTION_GROUNDS[0];
    this.building.dress({ ground });
    if (ground === 'picture' && !this.building.section()?.look.picture) {
      await this.choosePicture();
    }
  }

  protected async choosePicture(): Promise<void> {
    const [picture] = await this.media.ask();
    if (picture) this.building.dress({ picture });
  }

  protected async givePicture(give: Wanted<Picture>): Promise<void> {
    const [picture] = await this.media.ask();
    if (picture) give(picture);
  }

  protected async giveWidget(give: Wanted<WidgetPlacement>): Promise<void> {
    const placement = await this.widgets.ask();
    if (placement) give(placement);
  }
}
