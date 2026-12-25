import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Accordion, AccordionItem } from '@marketplace/design-system/accordion';
import { TOPICS } from '../topics-options';

/** Something to read, in short pieces: tips, policies or reasons to buy here. */
@Component({
  selector: 'blocks-topics-widget',
  imports: [Accordion, AccordionItem, TextPipe, WidgetFrame],
  templateUrl: './topics-widget.html',
  styleUrl: './topics-widget.scss',
})
export class TopicsWidget {
  private readonly widget = injectWidget();
  protected readonly label = this.widget.label;
  protected readonly options = TOPICS.read(this.widget.options);
  protected readonly design = this.widget.design ?? this.options.as;
}
