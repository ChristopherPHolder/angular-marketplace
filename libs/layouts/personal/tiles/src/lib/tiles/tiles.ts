import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { TILES_OPTIONS } from '../tiles-options';

/**
 * Tiles of different sizes that lock into each other and lift when the pointer
 * comes near. On a phone it is a home screen: a greeting, where to go, the page.
 */
@Component({
  selector: 'layout-personal-tiles',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './tiles.html',
  styleUrl: './tiles.scss',
  host: {
    '[attr.data-size]': 'options().size',
    '[class.main-first]': 'options().mainFirst',
  },
})
export class Tiles {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(TILES_OPTIONS.standard, {
    transform: TILES_OPTIONS.read,
  });
}
