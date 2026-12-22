import { Component, inject } from '@angular/core';
import { CompanyTextPipe, Part } from '@marketplace/company-site/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Icon } from '@marketplace/design-system/icon';
import { UniqueIds } from '@marketplace/toolkit/ids';
import {
  PrinciplesOptions,
  readPrinciplesOptions,
} from '../principles-options';

/**
 * What the company believes, in large words. Each opens into what it does about
 * it, and what it gives up for it. One is open at a time.
 */
@Component({
  selector: 'company-site-principles-widget',
  imports: [CompanyTextPipe, Icon, Part, TextPipe],
  templateUrl: './principles-widget.html',
  styleUrl: './principles-widget.scss',
})
export class PrinciplesWidget {
  private readonly widget = injectWidget<PrinciplesOptions>();

  protected readonly options = readPrinciplesOptions(this.widget.options);
  protected readonly heading = this.widget.label ? '' : this.options.heading;
  /** The browser closes the others that have the same name. */
  protected readonly group = inject(UniqueIds).next('principles');
}
