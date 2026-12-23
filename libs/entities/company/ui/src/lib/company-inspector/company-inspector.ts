import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Company } from '@marketplace/entities/company/model';

import { CompanyDetailPanel } from '../company-detail-panel/company-detail-panel';
import { CompanyPrintSheet } from '../company-print-sheet/company-print-sheet';
import { CompanyQuickEdit } from '../company-quick-edit/company-quick-edit';
import { CompanyActivity } from '../company-activity/company-activity';
import { CompanyFlow } from '../company-flow/company-flow';

/** More ways to look at one company. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-company-inspector',
  imports: [
    CompanyActivity,
    CompanyDetailPanel,
    CompanyFlow,
    CompanyPrintSheet,
    CompanyQuickEdit,
    TextPipe,
  ],
  templateUrl: './company-inspector.html',
  styleUrl: './company-inspector.scss',
})
export class CompanyInspector {
  readonly company = input.required<Company>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Company>>();

  protected readonly way = signal('');
}
