import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { GALLERY_FIRST_OPTIONS } from '../gallery-first-options';

/**
 * Pictures from edge to edge, and over their end a bar with the name, the price and
 * the buttons, which can stay in view. On a phone the page is pulled over the
 * pictures like a sheet.
 */
@Component({
  selector: 'layout-details-gallery-first',
  imports: [NgTemplateOutlet, Only, TextPipe],
  templateUrl: './gallery-first.html',
  styleUrl: './gallery-first.scss',
  host: {
    '[attr.data-height]': 'options().height',
    '[class.sticky]': 'options().stickyBar',
  },
})
export class GalleryFirst {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(GALLERY_FIRST_OPTIONS.standard, {
    transform: GALLERY_FIRST_OPTIONS.read,
  });
}
