import { Component } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Avatar } from '@marketplace/design-system/avatar';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import {
  ContactCardOptions,
  readContactCardOptions,
} from '../contact-card-options';

/** Who to talk to, and every way to reach them. */
@Component({
  selector: 'blocks-contact-card-widget',
  imports: [Avatar, BlockHeading, Button, Icon, MarketLink, TextPipe],
  templateUrl: './contact-card-widget.html',
  styleUrl: './contact-card-widget.scss',
})
export class ContactCardWidget {
  private readonly widget = injectWidget<ContactCardOptions>();
  protected readonly options = readContactCardOptions(this.widget.options);
}
