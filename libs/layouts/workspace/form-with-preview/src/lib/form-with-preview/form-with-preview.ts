import { NgTemplateOutlet } from '@angular/common';
import { Component, input, linkedSignal, signal } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { FORM_WITH_PREVIEW_OPTIONS } from '../form-with-preview-options';

/**
 * The form on one side, and on the other a device that shows every change as
 * buyers will see it. On a phone a switch at the top goes from one to the other.
 */
@Component({
  selector: 'layout-workspace-form-with-preview',
  imports: [Button, NgTemplateOutlet, Only, TextPipe],
  templateUrl: './form-with-preview.html',
  styleUrl: './form-with-preview.scss',
  host: {
    '[attr.data-preview-side]': 'options().previewSide',
    '[class.previewing]': 'previewing()',
  },
})
export class FormWithPreview {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(FORM_WITH_PREVIEW_OPTIONS.standard, {
    transform: FORM_WITH_PREVIEW_OPTIONS.read,
  });

  protected readonly previewing = signal(false);
  protected readonly device = linkedSignal(() => this.options().previewAs);
}
