import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { Reveal } from '@marketplace/core/motion/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readMagazineOptions } from '../magazine-options';

/** An uneven grid of twelve columns: the cover story takes eight, the smaller ones run down its side. */
@Component({
  selector: 'layout-landing-magazine-desktop',
  imports: [NgTemplateOutlet, Reveal, TextPipe],
  templateUrl: './magazine-desktop.html',
  styleUrl: './magazine-desktop.scss',
  host: { '[attr.data-lead]': 'settings().lead' },
})
export class MagazineDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readMagazineOptions(this.options()),
  );
}
