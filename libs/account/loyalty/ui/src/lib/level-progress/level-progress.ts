import { Component, computed, inject, input } from '@angular/core';
import { Membership } from '@marketplace/account/loyalty/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Progress } from '@marketplace/design-system/progress';

/** Where somebody stands between their level and the next one. */
@Component({
  selector: 'account-level-progress',
  imports: [NumberPipe, Progress, TextPipe],
  template: `
    @let now = membership();
    <p class="level">{{ now.level.name | text }}</p>
    @if (now.next; as next) {
      <ds-progress
        [value]="now.progress"
        [max]="1"
        [label]="'Way to the next level' | text"
        [valueText]="missing()"
      />
      <p>{{ missing() }}</p>
    } @else {
      <p>{{ 'Higher than this doesn’t exist.' | text }}</p>
    }
    <p class="note">
      {{ 'Points in the last twelve months' | text }}:
      {{ now.earned | number }}
    </p>
  `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 2);
    }
    p {
      margin: 0;
    }
    .level {
      font: 600 1.5rem / 1.2 var(--font-heading);
    }
    .note {
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
  `,
})
export class LevelProgress {
  private readonly texts = inject(Texts);
  readonly membership = input.required<Membership>();

  protected readonly missing = computed(() => {
    const { next, missing } = this.membership();
    return next
      ? this.texts.text('{points} more points until “{level}”', {
          points: this.texts.number(missing),
          level: this.texts.text(next.name),
        })
      : '';
  });
}
