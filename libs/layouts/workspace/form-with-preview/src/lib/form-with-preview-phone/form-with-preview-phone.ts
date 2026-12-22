import { NgTemplateOutlet } from '@angular/common';
import { Component, input, signal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';

/** Writing and looking take turns: a switch at the top goes from one to the other. */
@Component({
  selector: 'layout-workspace-form-with-preview-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './form-with-preview-phone.html',
  styleUrl: './form-with-preview-phone.scss',
})
export class FormWithPreviewPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly view = signal<'edit' | 'preview'>('edit');
}
