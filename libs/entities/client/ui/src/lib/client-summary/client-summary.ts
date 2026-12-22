import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  CLIENT_PACKAGE_OPTIONS,
  CLIENT_STATUSES,
  Client,
  clientOption,
} from '@marketplace/entities/client/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-client-summary',
  imports: [Badge, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './client-summary.html',
  styleUrl: './client-summary.scss',
})
export class ClientSummary {
  readonly client = input.required<Client>();

  protected readonly status = computed(() =>
    clientOption(CLIENT_STATUSES, this.client().status),
  );
  protected readonly packageOption = computed(() =>
    clientOption(CLIENT_PACKAGE_OPTIONS, this.client().package),
  );
}
