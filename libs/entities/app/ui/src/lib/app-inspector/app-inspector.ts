import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { App } from '@marketplace/entities/app/model';

import { AppDetailPanel } from '../app-detail-panel/app-detail-panel';
import { AppPrintSheet } from '../app-print-sheet/app-print-sheet';
import { AppQuickEdit } from '../app-quick-edit/app-quick-edit';
import { AppActivity } from '../app-activity/app-activity';
import { AppFlow } from '../app-flow/app-flow';

/** More ways to look at one app. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-app-inspector',
  imports: [
    AppActivity,
    AppDetailPanel,
    AppFlow,
    AppPrintSheet,
    AppQuickEdit,
    TextPipe,
  ],
  templateUrl: './app-inspector.html',
  styleUrl: './app-inspector.scss',
})
export class AppInspector {
  readonly app = input.required<App>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<App>>();

  protected readonly way = signal('');
}
