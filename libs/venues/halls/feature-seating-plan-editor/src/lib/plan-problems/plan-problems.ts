import { Component, computed, inject, output } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { HallProblem, HallProblemKind } from '@marketplace/toolkit/hall-plan';
import { PlanDraft } from '@marketplace/venues/halls/data-access';
import { HallTexts } from '@marketplace/venues/halls/ui';

const WORDS: Readonly<Record<HallProblemKind, string>> = {
  'same-part': 'Two parts are called {part} on tickets.',
  'same-row': '{part} has two rows called {row}.',
  outside: '{part} stands outside of the hall.',
  'too-close': '{part} and {other} stand in each other.',
  'wheelchair-alone':
    'A place for a wheelchair in {part}, row {row}, has no seat beside it for who comes along.',
  'no-stage': 'There is no stage, so nobody knows which way to look.',
};
/** So many seats are named. Everybody sees the rest once these are back. */
const NAMED = 3;

/** What is wrong with the plan. A press shows where. */
@Component({
  selector: 'venues-plan-problems',
  imports: [Icon, TextPipe],
  template: `
    @if (draft.missing().length) {
      <p class="serious" role="alert">
        <ds-icon name="warning" [size]="18" />
        <span>
          {{
            'Sold or held for an event, but gone from this plan: {places}. Bring that back before you save.'
              | text: { places: missing() }
          }}
        </span>
      </p>
    }
    <ul>
      @for (problem of problems(); track problem.text) {
        <li [class.serious]="problem.isSerious">
          <ds-icon
            [name]="problem.isSerious ? 'warning' : 'info'"
            [size]="18"
          />
          @if (problem.partId; as id) {
            <button type="button" (click)="show(id)">
              {{ problem.text }}
            </button>
          } @else {
            <span>{{ problem.text }}</span>
          }
        </li>
      } @empty {
        @if (!draft.missing().length) {
          <li class="fine">
            <ds-icon name="success" [size]="18" />
            {{ 'Everything fits.' | text }}
          </li>
        }
      }
    </ul>
  `,
  styleUrl: './plan-problems.scss',
})
export class PlanProblems {
  readonly shown = output<string>();

  protected readonly draft = inject(PlanDraft);
  private readonly texts = inject(Texts);
  private readonly hallTexts = inject(HallTexts);

  protected readonly missing = computed(() => {
    const places = this.draft.missing();
    const names = places
      .slice(0, NAMED)
      .map((id) => this.hallTexts.nameOf(this.draft.savedPlan(), id));
    return names.join('; ') + (places.length > NAMED ? ' …' : '');
  });
  protected readonly problems = computed(() =>
    this.draft.problems().map((problem) => ({
      ...problem,
      text: this.describe(problem),
    })),
  );

  protected show(id: string): void {
    this.draft.choose([id]);
    this.shown.emit(id);
  }

  private describe({ kind, partId, row, otherId }: HallProblem): string {
    return this.texts.text(WORDS[kind], {
      part: this.partName(partId),
      other: this.partName(otherId),
      row: row ?? '',
    });
  }

  private partName(id = ''): string {
    return this.draft.plan().parts.find((part) => part.id === id)?.name ?? id;
  }
}
