import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  SOURCE_CONNECTION_STATUSES,
  SourceConnection,
  sourceConnectionOption,
} from '@marketplace/entities/source-connection/model';

/** Where it stands, in a word and a color: being set up, connected, has problems, switched off. */
@Component({
  selector: 'entity-source-connection-label',
  imports: [Badge, TextPipe],
  templateUrl: './source-connection-label.html',
  styleUrl: './source-connection-label.scss',
})
export class SourceConnectionLabel {
  readonly sourceConnection = input.required<SourceConnection>();

  protected readonly status = computed(() =>
    sourceConnectionOption(
      SOURCE_CONNECTION_STATUSES,
      this.sourceConnection().status,
    ),
  );
}
