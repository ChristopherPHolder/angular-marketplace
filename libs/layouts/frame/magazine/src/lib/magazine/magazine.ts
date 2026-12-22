import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SkipLink } from '@marketplace/design-system/link';
import { MAGAZINE_OPTIONS } from '../magazine-options';

/**
 * A printed page: a large name between double lines, a text column and a narrow
 * one in the margin. On a phone the sections are a strip to leaf through.
 */
@Component({
  selector: 'layout-frame-magazine',
  imports: [NgTemplateOutlet, SkipLink, TextPipe],
  templateUrl: './magazine.html',
  styleUrl: './magazine.scss',
  host: {
    '[attr.data-masthead]': 'options().masthead',
    '[attr.data-rules]': 'options().rules',
  },
})
export class Magazine {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(MAGAZINE_OPTIONS.standard, {
    transform: MAGAZINE_OPTIONS.read,
  });
}
