import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { HandedIn } from '@marketplace/services/paperwork/util';

export interface ChosenPaper {
  readonly paper: string;
  readonly file: File;
}

const EXPLANATIONS: Readonly<Record<string, string>> = {
  'Your identity card': 'Both sides, and not run out',
  'The sales contract': 'Signed by both of you',
  'The papers it has': 'The ones the seller gave you',
  'Proof that it is safe': 'Not older than a year',
  'The address it goes to': 'With a name and the country',
};

/** The papers an office wants to see, what it has, and a way to hand in the rest. */
@Component({
  selector: 'services-needed-papers',
  imports: [DatePipe, Icon, TextPipe],
  template: `
    <ul>
      @for (paper of papers(); track paper.name) {
        <li [class.done]="paper.given">
          <ds-icon [name]="paper.given ? 'check' : 'receipt'" [size]="20" />
          <strong>{{ paper.name | text }}</strong>
          @if (paper.given; as given) {
            <span>{{ given.file }}, {{ given.day | date }}</span>
          } @else {
            <span>{{ paper.text | text }}</span>
          }
          @if (canHandIn()) {
            <label [class.busy]="busy() === paper.name">
              {{ (paper.given ? 'Replace' : 'Hand in') | text }}
              <span class="for">{{ paper.name | text }}</span>
              <input
                type="file"
                accept="image/*,.pdf"
                [disabled]="!!busy()"
                (change)="choose(paper.name, $event)"
              />
            </label>
          }
        </li>
      }
    </ul>
  `,
  styleUrl: './needed-papers.scss',
})
export class NeededPapers {
  readonly needs = input.required<readonly string[]>();
  readonly handedIn = input<readonly HandedIn[]>([]);
  readonly canHandIn = input(false, { transform: booleanAttribute });
  /** The paper that is on its way. */
  readonly busy = input('');
  readonly chosen = output<ChosenPaper>();

  protected readonly papers = computed(() =>
    this.needs().map((name) => ({
      name,
      text: EXPLANATIONS[name] ?? '',
      given: this.handedIn().find(({ paper }) => paper === name),
    })),
  );

  protected choose(paper: string, event: Event): void {
    const field = event.target as HTMLInputElement;
    const file = field.files?.[0];
    if (file) this.chosen.emit({ paper, file });
    // So the same file can be chosen again when it didn't arrive.
    field.value = '';
  }
}
