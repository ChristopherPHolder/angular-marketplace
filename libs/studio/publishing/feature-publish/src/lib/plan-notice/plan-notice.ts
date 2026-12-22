import {
  afterNextRender,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { PublishingPlan } from '@marketplace/studio/markets/data-access';
import { SECTION_OWNERS } from '@marketplace/studio/publishing/data-access';

/** What becomes visible by itself, and when. As long as it waits, somebody can stop it. */
@Component({
  selector: 'studio-plan-notice',
  imports: [Alert, Button, TextPipe],
  template: `<ds-alert>
    <p>
      {{
        'On {moment} everybody sees what {name} planned: {parts}'
          | text: { moment: moment(), name: plan().by, parts: parts() }
      }}
    </p>
    @if (plan().note; as note) {
      <p>{{ note }}</p>
    }
    <p>{{ 'What you change until then waits for the next version.' | text }}</p>
    @if (!locked()) {
      <button
        dsButton
        type="button"
        variant="secondary"
        size="small"
        [disabled]="busy()"
        (click)="cancelled.emit()"
      >
        {{ 'Don’t publish it' | text }}
      </button>
    }
  </ds-alert>`,
  styles: `
    p {
      margin: 0 0 calc(var(--space) * 2);
    }
  `,
})
export class PlanNotice {
  readonly plan = input.required<PublishingPlan>();
  readonly locked = input(false);
  readonly busy = input(false);
  readonly cancelled = output<void>();

  private readonly texts = inject(Texts);
  /** The server doesn't know where somebody is, so the time of day comes later. */
  private readonly isHere = signal(false);
  protected readonly moment = computed(() => {
    const { at } = this.plan();
    if (!this.isHere()) return this.texts.date(at);
    return new Intl.DateTimeFormat(this.texts.language(), {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(at));
  });
  protected readonly parts = computed(() =>
    this.plan()
      .sections.map((section) => this.texts.text(SECTION_OWNERS[section].label))
      .join(', '),
  );

  constructor() {
    afterNextRender(() => this.isHere.set(true));
  }
}
