import { Component, computed, input, signal } from '@angular/core';
import { placesOnRuler } from '@marketplace/company-site/about/util';
import { CompanyTextPipe } from '@marketplace/company-site/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SwipeArea } from '@marketplace/core/motion/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Milestone } from '../milestones-options';
import { WhenPipe } from '../when-pipe';

/**
 * One milestone at a time in large, above a ruler on which years are as long as
 * they were. The ruler, the arrows and a swipe all lead to the others.
 */
@Component({
  selector: 'company-site-milestones-ruler',
  imports: [Button, CompanyTextPipe, Icon, SwipeArea, TextPipe, WhenPipe],
  templateUrl: './milestones-ruler.html',
  styleUrl: './milestones-ruler.scss',
})
export class MilestonesRuler {
  readonly milestones = input.required<readonly Milestone[]>();

  protected readonly index = signal(0);
  protected readonly current = computed(() => this.milestones()[this.index()]);
  protected readonly places = computed(() =>
    placesOnRuler(this.milestones().map(({ on }) => on)),
  );

  protected go(steps: number): void {
    const last = this.milestones().length - 1;
    this.index.update((index) => Math.min(last, Math.max(0, index + steps)));
  }
}
