import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  UnreadBulletinsOptions,
  readUnreadBulletinsOptions,
} from '../unread-bulletins-options';

/** Bulletins many sellers have not opened. */
@Component({
  selector: 'seller-relations-unread-bulletins-widget',
  imports: [Table, TableContainer, TextPipe],
  templateUrl: './unread-bulletins-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
})
export class UnreadBulletinsWidget {
  private readonly widget = injectWidget<UnreadBulletinsOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readUnreadBulletinsOptions(this.widget.options);
}
