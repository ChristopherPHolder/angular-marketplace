import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { ContentBlocks, blockName } from '@marketplace/core/editor/ui';
import {
  ContentBlock,
  PageSection,
  isEmptyBlock,
  partsOf,
  withoutHeading,
} from '@marketplace/core/editor/util';
import { Arranged } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { arrangementOf } from '@marketplace/content/page-builder/util';

/** Blocks that belong together, or the place where one is still missing. */
interface Run {
  readonly id: string;
  readonly blocks: readonly ContentBlock[];
  readonly missing?: string;
}

/** What is in a section, arranged the way somebody chose. */
@Component({
  selector: 'content-section-view',
  imports: [Arranged, ContentBlocks, NgTemplateOutlet, TextPipe],
  template: `
    @if (parts(); as parts) {
      <core-arranged
        [like]="arrangement().name"
        [options]="section().look.options"
        [items]="parts"
      >
        <ng-template let-part>
          @for (run of part.runs; track run.id) {
            <ng-container
              [ngTemplateOutlet]="shown"
              [ngTemplateOutletContext]="{ $implicit: run }"
            />
          }
        </ng-template>
      </core-arranged>
    } @else {
      @for (run of all(); track run.id) {
        <ng-container
          [ngTemplateOutlet]="shown"
          [ngTemplateOutletContext]="{ $implicit: run }"
        />
      }
    }
    <ng-template #shown let-run>
      @if (run.missing; as missing) {
        <p class="missing">{{ missing | text }}</p>
      } @else {
        <core-content-blocks [blocks]="run.blocks" />
      }
    </ng-template>
  `,
  styles: `
    :host {
      display: block;
      min-inline-size: 0;
    }

    .missing {
      margin: 0 0 calc(var(--space) * 3);
      padding: calc(var(--space) * 4);
      border: 1px dashed currentcolor;
      border-radius: var(--radius);
      opacity: 0.6;
      text-align: center;
    }
  `,
})
export class SectionView {
  readonly section = input.required<PageSection>();
  /** Also shows where something is still missing. Visitors never see that. */
  readonly editing = input(false);

  protected readonly arrangement = computed(() =>
    arrangementOf(this.section().look.arrangement),
  );
  protected readonly all = computed(() => this.runsOf(this.section().blocks));
  /** Without them, everything is simply below each other. */
  protected readonly parts = computed(() => {
    const { name, namesParts } = this.arrangement();
    if (name === 'stack') return undefined;
    return partsOf(this.section().blocks)
      .map((part) => ({
        id: part.id,
        label: part.label,
        runs: this.runsOf(namesParts ? withoutHeading(part) : part.blocks),
      }))
      .filter(({ runs }) => runs.length);
  });

  private runsOf(blocks: readonly ContentBlock[]): readonly Run[] {
    const runs: { id: string; blocks: ContentBlock[]; missing?: string }[] = [];
    let isGoingOn = false;
    for (const block of blocks) {
      if (isEmptyBlock(block)) {
        if (!this.editing()) continue;
        runs.push({ id: block.id, blocks: [], missing: blockName(block.kind) });
        isGoingOn = false;
      } else if (isGoingOn) {
        runs[runs.length - 1].blocks.push(block);
      } else {
        runs.push({ id: block.id, blocks: [block] });
        isGoingOn = true;
      }
    }
    return runs;
  }
}
