import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Meter } from '@marketplace/design-system/meter';
import { Client, needsLargerPackage } from '@marketplace/entities/client/model';

/** What people look for in a client. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-client-highlight',
  imports: [Icon, Meter, NumberPipe, TextPipe],
  templateUrl: './client-highlight.html',
  styleUrl: './client-highlight.scss',
})
export class ClientHighlight {
  readonly client = input.required<Client>();

  protected readonly needsMore = computed(() =>
    needsLargerPackage(this.client()),
  );
}
