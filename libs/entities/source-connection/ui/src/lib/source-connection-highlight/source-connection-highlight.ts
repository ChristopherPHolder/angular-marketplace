import { Component, computed, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  SourceConnection,
  connectionHealth,
} from '@marketplace/entities/source-connection/model';

/** What people look for in a connected source. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-source-connection-highlight',
  imports: [Badge, Icon, NumberPipe],
  templateUrl: './source-connection-highlight.html',
  styleUrl: './source-connection-highlight.scss',
})
export class SourceConnectionHighlight {
  readonly sourceConnection = input.required<SourceConnection>();

  protected readonly health = computed(() =>
    connectionHealth(this.sourceConnection()),
  );
}
