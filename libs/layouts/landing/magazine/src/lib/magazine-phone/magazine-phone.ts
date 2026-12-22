import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { Reveal } from '@marketplace/core/motion/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readMagazineOptions } from '../magazine-options';

/** A cover, then the smaller stories, then everything else, each on a page of its own. */
@Component({
  selector: 'layout-landing-magazine-phone',
  imports: [NgTemplateOutlet, Reveal, TextPipe],
  templateUrl: './magazine-phone.html',
  styleUrl: './magazine-phone.scss',
})
export class MagazinePhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readMagazineOptions(this.options()),
  );
}
