import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Chip, ChipGroup } from '@marketplace/design-system/chip';
import { ProofStore } from '@marketplace/product/proof/data-access';
import {
  ApprovalMarksOptions,
  readApprovalMarksOptions,
} from '../approval-marks-options';
import { ApprovalMarksTag } from '../approval-marks-tag';

/** The marks of approval on the label. */
@Component({
  selector: 'product-approval-marks-widget',
  imports: [Chip, ChipGroup, TextPipe, WidgetFrame],
  templateUrl: './approval-marks-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class ApprovalMarksWidget {
  private readonly widget = injectWidget<ApprovalMarksOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ProofStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readApprovalMarksOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly tags = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([name = '']): ApprovalMarksTag => ({ name }),
        )
      : [],
  );
}
