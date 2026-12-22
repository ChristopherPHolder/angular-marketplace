import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readEndlessFeedOptions } from '../endless-feed-options';

/** The feed runs down the middle. The parts that would come after it stay in view at its sides. */
@Component({
  selector: 'layout-landing-endless-feed-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './endless-feed-desktop.html',
  styleUrl: './endless-feed-desktop.scss',
  host: {
    '(window:scroll)': 'isDeep.set(isFarDown())',
    '[attr.data-width]': 'settings().width',
  },
})
export class EndlessFeedDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readEndlessFeedOptions(this.options()),
  );
  protected readonly isDeep = signal(false);

  protected isFarDown(): boolean {
    return window.scrollY > window.innerHeight;
  }

  protected goUp(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
