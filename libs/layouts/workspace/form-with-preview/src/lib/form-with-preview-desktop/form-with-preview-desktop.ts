import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, linkedSignal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readFormWithPreviewOptions } from '../form-with-preview-options';

/** The form on one side, and on the other a device that shows every change as buyers will see it. */
@Component({
  selector: 'layout-workspace-form-with-preview-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './form-with-preview-desktop.html',
  styleUrl: './form-with-preview-desktop.scss',
  host: { '[attr.data-preview-side]': 'settings().previewSide' },
})
export class FormWithPreviewDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readFormWithPreviewOptions(this.options()),
  );
  protected readonly device = linkedSignal(() => this.settings().previewAs);
}
