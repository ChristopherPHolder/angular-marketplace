import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Progress } from '@marketplace/design-system/progress';
import { Release } from '@marketplace/entities/release/model';

/** What people look for in a release. Every larger view has it in it. */
@Component({
  selector: 'entity-release-highlight',
  imports: [Progress, TextPipe],
  templateUrl: './release-highlight.html',
  styleUrl: './release-highlight.scss',
})
export class ReleaseHighlight {
  readonly release = input.required<Release>();
}
