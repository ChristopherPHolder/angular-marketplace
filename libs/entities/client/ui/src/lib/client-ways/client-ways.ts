import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Client } from '@marketplace/entities/client/model';

import { ClientBoard } from '../client-board/client-board';
import { ClientMonth } from '../client-month/client-month';
import { ClientTimeline } from '../client-timeline/client-timeline';
import { ClientPlaces } from '../client-places/client-places';
import { ClientComparison } from '../client-comparison/client-comparison';
import { ClientBreakdown } from '../client-breakdown/client-breakdown';
import { ClientFigures } from '../client-figures/client-figures';
import { ClientWall } from '../client-wall/client-wall';
import { ClientListSheet } from '../client-list-sheet/client-list-sheet';
import { ClientBulk } from '../client-bulk/client-bulk';

/** The clients of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-client-ways',
  imports: [
    ClientBoard,
    ClientBreakdown,
    ClientBulk,
    ClientComparison,
    ClientFigures,
    ClientListSheet,
    ClientMonth,
    ClientPlaces,
    ClientTimeline,
    ClientWall,
    TextPipe,
  ],
  templateUrl: './client-ways.html',
  styleUrl: './client-ways.scss',
})
export class ClientWays {
  readonly clients = input.required<readonly Client[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Client['status'];
  }>();

  protected readonly way = signal('list');
}
