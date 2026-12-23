import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Client } from '@marketplace/entities/client/model';

import { ClientDetailPanel } from '../client-detail-panel/client-detail-panel';
import { ClientPrintSheet } from '../client-print-sheet/client-print-sheet';
import { ClientQuickEdit } from '../client-quick-edit/client-quick-edit';
import { ClientActivity } from '../client-activity/client-activity';
import { ClientFlow } from '../client-flow/client-flow';

/** More ways to look at one client. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-client-inspector',
  imports: [
    ClientActivity,
    ClientDetailPanel,
    ClientFlow,
    ClientPrintSheet,
    ClientQuickEdit,
    TextPipe,
  ],
  templateUrl: './client-inspector.html',
  styleUrl: './client-inspector.scss',
})
export class ClientInspector {
  readonly client = input.required<Client>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Client>>();

  protected readonly way = signal('');
}
