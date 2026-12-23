import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import { Progress } from '@marketplace/design-system/progress';
import { EditorPart, Readiness } from '@marketplace/selling/editor/util';

/** How good a listing is, and what would help it. Each hint leads to its part. */
@Component({
  selector: 'selling-readiness-list',
  imports: [Badge, Icon, MarketLink, NgTemplateOutlet, Progress, TextPipe],
  template: `<ds-progress
      [label]="'How good your listing is' | text"
      [value]="readiness().score"
      [valueText]="'{score} of 100' | text: { score: readiness().score }"
      [tone]="tone()"
    />
    @if (hints().length) {
      <ul>
        @for (hint of hints(); track hint.text) {
          <li>
            @if (link(); as link) {
              <a [coreMarketLink]="link">
                <ng-container
                  [ngTemplateOutlet]="words"
                  [ngTemplateOutletContext]="{ $implicit: hint }"
                />
              </a>
            } @else {
              <button type="button" (click)="chosen.emit(hint.part)">
                <ng-container
                  [ngTemplateOutlet]="words"
                  [ngTemplateOutletContext]="{ $implicit: hint }"
                />
              </button>
            }
          </li>
        }
      </ul>
    } @else {
      <p>{{ 'Nothing left to improve.' | text }}</p>
    }
    <ng-template #words let-hint>
      <span>{{ hint.text | text: hint.values }}</span>
      @if (hint.isNeeded) {
        <ds-badge tone="warning">{{ 'Needed' | text }}</ds-badge>
      }
      <ds-icon name="chevron-right" />
    </ng-template>`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 3);
    }
    ul {
      display: grid;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li + li {
      border-block-start: 1px solid var(--color-border);
    }
    a,
    button {
      display: flex;
      gap: calc(var(--space) * 2);
      align-items: center;
      inline-size: 100%;
      min-block-size: 2.75rem;
      padding: calc(var(--space) * 2) 0;
      border: 0;
      background: none;
      color: inherit;
      font: inherit;
      text-align: start;
      text-decoration: none;
      cursor: pointer;
    }
    :is(a, button):hover span {
      text-decoration: underline;
    }
    :is(a, button):focus-visible {
      outline: 2px solid var(--color-focus);
      outline-offset: 2px;
    }
    span {
      flex: 1;
    }
    p {
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class ReadinessList {
  readonly readiness = input.required<Readiness>();
  /** How many to show at once. The rest comes when these are done. */
  readonly most = input(20);
  /** Where all of them lead, when the parts are on another page. */
  readonly link = input<string>();
  readonly chosen = output<EditorPart>();

  protected readonly hints = computed(() =>
    this.readiness().hints.slice(0, this.most()),
  );
  protected readonly tone = computed(() => {
    const { score, canPublish } = this.readiness();
    if (!canPublish) return 'warning';
    return score >= 80 ? 'success' : 'primary';
  });
}
