import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readEndlessFeedOptions } from '../endless-feed-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

/** Edge to edge and without an end. What would be below it is behind a button instead. */
@Component({
  selector: 'layout-landing-endless-feed-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './endless-feed-phone.html',
  styleUrl: './endless-feed-phone.scss',
  host: { '(window:scroll)': 'isDeep.set(isFarDown())' },
})
export class EndlessFeedPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readEndlessFeedOptions(this.options()),
  );
  protected readonly isDeep = signal(false);
  protected readonly aboutId = `layout-about-${count++}`;

  protected isFarDown(): boolean {
    return window.scrollY > window.innerHeight;
  }

  protected goUp(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
