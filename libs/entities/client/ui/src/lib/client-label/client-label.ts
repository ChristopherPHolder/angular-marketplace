import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  CLIENT_STATUSES,
  Client,
  clientOption,
} from '@marketplace/entities/client/model';

/** Where it stands, in a word and a color: trial, active, paused, ended. */
@Component({
  selector: 'entity-client-label',
  imports: [Badge, TextPipe],
  templateUrl: './client-label.html',
  styleUrl: './client-label.scss',
})
export class ClientLabel {
  readonly client = input.required<Client>();

  protected readonly status = computed(() =>
    clientOption(CLIENT_STATUSES, this.client().status),
  );
}
