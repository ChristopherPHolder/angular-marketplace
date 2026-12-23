import { Component, computed, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Meter } from '@marketplace/design-system/meter';
import {
  ArticleIssue,
  ArticleLength,
  scoreOf,
} from '@marketplace/content/articles/util';

/** What could be better, and where. Pressing one goes there. */
@Component({
  selector: 'content-issue-list',
  imports: [Icon, Meter, TextPipe],
  template: `
    <ds-meter
      [label]="'How ready it is' | text"
      [max]="100"
      [value]="score()"
      [valueText]="'{score} of 100' | text: { score: score() }"
    />
    <p>
      {{
        '{words} words, {minutes} min to read'
          | text: { words: length().words, minutes: length().minutes }
      }}
    </p>
    @for (group of groups(); track group.heading) {
      <h3>{{ group.heading | text }}</h3>
      <ul>
        @for (issue of group.issues; track issue.id) {
          <li [attr.data-weight]="issue.weight">
            <ds-icon [name]="issue.weight === 'must' ? 'warning' : 'info'" />
            @if (issue.block; as block) {
              <button type="button" (click)="opened.emit(block)">
                {{ issue.message | text: issue.values }}
              </button>
            } @else {
              <span>{{ issue.message | text: issue.values }}</span>
            }
          </li>
        }
      </ul>
    } @empty {
      <p class="fine">
        <ds-icon name="check" />
        {{ 'Nothing left to do. Well written!' | text }}
      </p>
    }
  `,
  styleUrl: './issue-list.scss',
})
export class IssueList {
  readonly issues = input.required<readonly ArticleIssue[]>();
  readonly length = input.required<ArticleLength>();
  /** The block somebody wants to see. */
  readonly opened = output<string>();

  protected readonly score = computed(() => scoreOf(this.issues()));
  protected readonly groups = computed(() =>
    [
      { heading: 'Before it goes online', issues: this.weighing('must') },
      { heading: 'Would make it better', issues: this.weighing('should') },
    ].filter(({ issues }) => issues.length),
  );

  private weighing(weight: ArticleIssue['weight']): readonly ArticleIssue[] {
    return this.issues().filter((issue) => issue.weight === weight);
  }
}
