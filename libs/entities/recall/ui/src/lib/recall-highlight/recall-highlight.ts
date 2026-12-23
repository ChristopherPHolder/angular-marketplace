import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Progress } from '@marketplace/design-system/progress';
import { Recall, recallProgress } from '@marketplace/entities/recall/model';

/** What people look for in a recall. Every larger view has it in it. */
@Component({
  selector: 'entity-recall-highlight',
  imports: [Progress, TextPipe],
  templateUrl: './recall-highlight.html',
  styleUrl: './recall-highlight.scss',
})
export class RecallHighlight {
  readonly recall = input.required<Recall>();

  protected readonly progress = computed(() => recallProgress(this.recall()));
}
