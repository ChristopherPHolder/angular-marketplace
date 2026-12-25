import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Chip, ChipGroup } from '@marketplace/design-system/chip';
import {
  QuickRepliesOptions,
  readQuickRepliesOptions,
} from '../quick-replies-options';

/** Answers sellers give often, ready to be taken. */
@Component({
  selector: 'communication-quick-replies-widget',
  imports: [Chip, ChipGroup, TextPipe, WidgetFrame],
  template: `<core-widget-frame [heading]="label ? '' : options.title"
    ><ng-template>
      <ds-chip-group [label]="options.title | text">
        @for (tag of options.tags; track tag.name) {
          <ds-chip>{{ tag.name | text }}</ds-chip>
        }
      </ds-chip-group></ng-template
    ></core-widget-frame
  >`,
})
export class QuickRepliesWidget {
  private readonly widget = injectWidget<QuickRepliesOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readQuickRepliesOptions(this.widget.options);
}
