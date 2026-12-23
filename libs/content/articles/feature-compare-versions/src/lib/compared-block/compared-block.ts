import { Component, computed, input } from '@angular/core';
import { ContentBlocks } from '@marketplace/core/editor/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge, BadgeTone } from '@marketplace/design-system/badge';
import { BlockChange } from '@marketplace/content/articles/util';
import { ChangedWords } from '../changed-words/changed-words';

const MARKS: Readonly<
  Record<
    BlockChange['kind'],
    { readonly label: string; readonly tone: BadgeTone } | undefined
  >
> = {
  same: undefined,
  added: { label: 'New', tone: 'success' },
  removed: { label: 'Gone', tone: 'danger' },
  changed: { label: 'Changed', tone: 'warning' },
  moved: { label: 'In another place', tone: 'neutral' },
};

/** One part of an article in two versions, as people read it. */
@Component({
  selector: 'content-compared-block',
  imports: [Badge, ChangedWords, ContentBlocks, TextPipe],
  template: `
    @let one = change();
    @if (mark(); as mark) {
      <ds-badge [tone]="mark.tone">{{ mark.label | text }}</ds-badge>
    }
    @if (one.words.length) {
      <p><content-changed-words [pieces]="one.words" /></p>
    } @else {
      <div class="sides">
        @if (before(); as before) {
          <core-content-blocks class="before" [blocks]="before" />
        }
        @if (after(); as after) {
          <core-content-blocks [blocks]="after" />
        }
      </div>
    }
  `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 2);
      justify-items: start;
      min-inline-size: 0;
      padding-inline-start: calc(var(--space) * 4);
      border-inline-start: 3px solid transparent;
    }

    :host([data-kind='added']) {
      border-color: var(--color-success);
    }

    :host([data-kind='removed']) {
      border-color: var(--color-danger);
    }

    :host([data-kind='changed']) {
      border-color: var(--color-warning);
    }

    :host([data-kind='moved']) {
      border-color: var(--color-border);
    }

    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
    }

    .sides {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 4) calc(var(--space) * 8);
      inline-size: 100%;
    }

    core-content-blocks {
      flex: 1 1 18rem;
      max-inline-size: 45rem;
      min-inline-size: 0;
    }

    :host([data-kind='removed']) core-content-blocks,
    :host([data-kind='changed']) .before {
      opacity: 0.6;
    }
  `,
  host: { '[attr.data-kind]': 'change().kind' },
})
export class ComparedBlock {
  readonly change = input.required<BlockChange>();

  protected readonly mark = computed(() => MARKS[this.change().kind]);
  /** Only where both look different and no word says how. */
  protected readonly before = computed(() => {
    const { kind, before } = this.change();
    return before && (kind === 'removed' || kind === 'changed')
      ? [before]
      : undefined;
  });
  protected readonly after = computed(() => {
    const { after } = this.change();
    return after && [after];
  });
}
