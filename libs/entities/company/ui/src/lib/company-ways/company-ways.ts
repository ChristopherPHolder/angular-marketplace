import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Company } from '@marketplace/entities/company/model';

import { CompanyBoard } from '../company-board/company-board';
import { CompanyMonth } from '../company-month/company-month';
import { CompanyTimeline } from '../company-timeline/company-timeline';
import { CompanyPlaces } from '../company-places/company-places';
import { CompanyBreakdown } from '../company-breakdown/company-breakdown';
import { CompanyWall } from '../company-wall/company-wall';
import { CompanyListSheet } from '../company-list-sheet/company-list-sheet';
import { CompanyBulk } from '../company-bulk/company-bulk';

/** The companies of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-company-ways',
  imports: [
    CompanyBoard,
    CompanyBreakdown,
    CompanyBulk,
    CompanyListSheet,
    CompanyMonth,
    CompanyPlaces,
    CompanyTimeline,
    CompanyWall,
    TextPipe,
  ],
  templateUrl: './company-ways.html',
  styleUrl: './company-ways.scss',
})
export class CompanyWays {
  readonly companies = input.required<readonly Company[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Company['status'];
  }>();

  protected readonly way = signal('list');
}
