import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { App } from '@marketplace/entities/app/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AppTitlePipe } from '../app-title-pipe';

/** The apps by their logo, large enough to recognise. */
@Component({
  selector: 'entity-app-wall',
  imports: [AppTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './app-wall.html',
  styleUrl: './app-wall.scss',
})
export class AppWall {
  readonly apps = input.required<readonly App[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.apps().filter((one) => one.logo),
  );
  protected readonly without = computed(
    () => this.apps().length - this.pictured().length,
  );
}
