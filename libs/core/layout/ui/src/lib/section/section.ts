import {
  Component,
  computed,
  inject,
  input,
  viewChildren,
} from '@angular/core';
import { Screen, WidgetPlacement } from '@marketplace/core/configuration/util';
import {
  LayoutItem,
  LayoutRegistry,
  SectionPlan,
  labelOf,
} from '@marketplace/core/layout/util';
import { Texts } from '@marketplace/core/localization/util';
import { WidgetHost } from '@marketplace/core/widgets/ui';
import { PageContext, WidgetRegistry } from '@marketplace/core/widgets/util';
import { LayoutOutlet } from '../layout-outlet/layout-outlet';
import { LayoutPart } from '../layout-outlet/layout-part';

/** Some widgets, in the arrangement the market chose for them. */
@Component({
  selector: 'core-section',
  imports: [LayoutOutlet, LayoutPart, WidgetHost],
  template: `
    @for (placement of placements(); track placement) {
      <ng-template [coreLayoutPart]="placement">
        <core-widget-host
          [placement]="placement"
          [context]="context()"
          [screen]="screen()"
        />
      </ng-template>
    }
    <core-layout-outlet
      [name]="'arrangement/' + section().arrangement"
      [layout]="arrangement()"
      [inputs]="inputs"
      [contents]="contents()"
    />
  `,
  styles: ':host { display: block; min-width: 0; }',
})
export class Section {
  private readonly layouts = inject(LayoutRegistry);
  private readonly widgets = inject(WidgetRegistry);
  private readonly texts = inject(Texts);

  /** Unique on the page, for arrangements that need ids in the document. */
  readonly name = input.required<string>();
  readonly section = input.required<SectionPlan>();
  readonly context = input.required<PageContext>();
  readonly screen = input.required<Screen>();

  private readonly parts =
    viewChildren<LayoutPart<WidgetPlacement>>(LayoutPart);

  protected readonly placements = computed(() =>
    this.section().widgets.filter(({ widget }) => this.widgets.find(widget)),
  );
  protected readonly arrangement = computed(() =>
    this.layouts.find('arrangement', this.section().arrangement, this.screen()),
  );
  protected readonly inputs = computed(() => ({
    items: this.items(),
    options: this.section().options,
  }));
  private readonly items = computed<readonly LayoutItem[]>(() => {
    const { widgets } = this.section();
    return this.parts().map(({ template, coreLayoutPart }) => {
      const placement = coreLayoutPart();
      return {
        id: `${this.name()}-${widgets.indexOf(placement)}`,
        label: this.texts.text(labelOf(placement)),
        content: template,
      };
    });
  });
  protected readonly contents = computed(() =>
    this.parts().map(({ template }) => template),
  );
}
