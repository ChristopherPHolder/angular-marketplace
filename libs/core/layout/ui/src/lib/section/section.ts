import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  computed,
  inject,
  input,
  viewChildren,
} from '@angular/core';
import {
  LayoutItem,
  LayoutRegistry,
  Only,
  SectionPlan,
  labelOf,
  onlyOf,
  widgetsOf,
} from '@marketplace/core/layout/util';
import { Texts } from '@marketplace/core/localization/util';
import { WidgetHost } from '@marketplace/core/widgets/ui';
import { PageContext } from '@marketplace/core/widgets/util';
import { Appearing } from '@marketplace/interactions/appearing-on-screen';
import { LayoutOutlet } from '../layout-outlet/layout-outlet';
import { LayoutPart } from '../layout-outlet/layout-part';
import { SectionFrame } from '../section-frame/section-frame';

type Part = Omit<LayoutItem, 'content'>;

/**
 * Some widgets, and then other sections, in the arrangement the market chose for
 * them. For the arrangement a section inside is one thing more, such as a tab.
 */
@Component({
  selector: 'core-section',
  imports: [
    LayoutOutlet,
    LayoutPart,
    NgTemplateOutlet,
    Only,
    SectionFrame,
    WidgetHost,
  ],
  hostDirectives: [{ directive: Appearing, inputs: ['interactionAppearing'] }],
  template: `
    @for (widget of section().widgets; track widget.placement) {
      <ng-template
        [coreLayoutPart]="{
          id: widget.id,
          label: labelOf(widget.placement),
          only: widget.placement.only,
        }"
      >
        <core-widget-host
          [placement]="widget.placement"
          [context]="context()"
        />
      </ng-template>
    }
    @for (inside of insides(); track inside.section.name) {
      <ng-template [coreLayoutPart]="inside.part">
        <core-section
          [section]="inside.section"
          [context]="context()"
          [coreOnly]="inside.part.only"
          interactionAppearing="nothing"
        />
      </ng-template>
    }
    <ng-template #all>
      <core-layout-outlet
        [name]="'arrangement/' + section().arrangement"
        [layout]="arrangement()"
        [inputs]="inputs"
        [contents]="contents()"
      />
    </ng-template>
    @if (section().look; as look) {
      <core-section-frame [look]="look">
        <ng-container [ngTemplateOutlet]="all" />
      </core-section-frame>
    } @else {
      <ng-container [ngTemplateOutlet]="all" />
    }
  `,
  styles: ':host { display: block; min-width: 0; }',
})
export class Section {
  private readonly layouts = inject(LayoutRegistry);
  private readonly texts = inject(Texts);

  /** With only what can be drawn. */
  readonly section = input.required<SectionPlan>();
  readonly context = input.required<PageContext>();

  private readonly parts = viewChildren<LayoutPart<Part>>(LayoutPart);

  protected readonly labelOf = labelOf;
  protected readonly insides = computed(() =>
    this.section().sections.map((section) => {
      const widgets = widgetsOf(section);
      const label = section.label ?? labelOf(widgets[0]);
      const part: Part = { id: section.name, label, only: onlyOf(widgets) };
      return { section, part };
    }),
  );
  protected readonly arrangement = computed(() =>
    this.layouts.find('arrangement', this.section().arrangement),
  );
  protected readonly inputs = computed(() => ({
    items: this.items(),
    options: this.section().options,
  }));
  private readonly items = computed<readonly LayoutItem[]>(() =>
    this.parts().map(({ template, coreLayoutPart }) => {
      const part = coreLayoutPart();
      return {
        ...part,
        label: this.texts.text(part.label),
        content: template,
      };
    }),
  );
  protected readonly contents = computed(() =>
    this.parts().map(({ template }) => template),
  );
}
