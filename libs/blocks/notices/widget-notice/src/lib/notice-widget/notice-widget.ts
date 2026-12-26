import { NgTemplateOutlet } from '@angular/common';
import { Component, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { Banner } from '@marketplace/design-system/banner';
import { Link } from '@marketplace/design-system/link';
import { NOTICE } from '../notice-options';

/** Something people should know, with where to read more. It is gone once somebody closed it. */
@Component({
  selector: 'blocks-notice-widget',
  imports: [Alert, Banner, Link, MarketLink, NgTemplateOutlet, TextPipe],
  templateUrl: './notice-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    :host:empty {
      display: none;
    }
  `,
})
export class NoticeWidget {
  protected readonly options = NOTICE.read(injectWidget().options);
  protected readonly isClosed = signal(false);
}
