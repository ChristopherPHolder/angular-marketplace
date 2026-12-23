import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Chip, ChipGroup } from '@marketplace/design-system/chip';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ProofStore } from '@marketplace/product/proof/data-access';
import {
  ApprovalMarksOptions,
  readApprovalMarksOptions,
} from '../approval-marks-options';
import { ApprovalMarksTag } from '../approval-marks-tag';

/** The marks of approval on the label. */
@Component({
  selector: 'product-approval-marks-widget',
  imports: [Chip, ChipGroup, EmptyState, ErrorMessage, LoadingState, TextPipe],
  templateUrl: './approval-marks-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !tags().length))`,
  },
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
