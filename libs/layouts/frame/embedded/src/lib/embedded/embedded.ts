import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { DEFAULTS, readOptions } from '../embedded-options';

/**
 * Small enough for a corner of somebody else's site: one slim toolbar and the
 * page. It has no height of its own, and follows the space it was given instead
 * of the window.
 */
@Component({
  selector: 'layout-frame-embedded',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './embedded.html',
  styleUrl: './embedded.scss',
  host: { '[attr.data-edge]': 'options().edge' },
})
export class Embedded {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(DEFAULTS, { transform: readOptions });
}
