import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Reveal } from '@marketplace/core/motion/ui';
import { MAGAZINE_OPTIONS } from '../magazine-options';

/**
 * A cover story and everything else below a double line, with the smaller stories
 * running down the side of both. On a phone each part is a page of its own.
 */
@Component({
  selector: 'layout-landing-magazine',
  imports: [NgTemplateOutlet, Only, Reveal, TextPipe],
  templateUrl: './magazine.html',
  styleUrl: './magazine.scss',
  host: { '[attr.data-lead]': 'options().lead' },
})
export class Magazine {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(MAGAZINE_OPTIONS.standard, {
    transform: MAGAZINE_OPTIONS.read,
  });
}
