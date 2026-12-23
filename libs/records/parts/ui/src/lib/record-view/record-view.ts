import {
  Component,
  OnInit,
  TemplateRef,
  Type,
  ViewContainerRef,
  input,
  inputBinding,
  outputBinding,
  viewChild,
} from '@angular/core';

/** What to do about each output of a view, by its name. */
export type ViewHandlers = Readonly<
  Record<string, (happened: never) => unknown>
>;

/**
 * Draws a view of an entity that only the description of its kind knows. Which
 * view, and which inputs and outputs it has, is settled when this starts. The
 * values may change.
 */
@Component({
  selector: 'records-view',
  template: `<ng-container #place />`,
  styles: ':host { display: block; min-width: 0; }',
  // What is projected into it comes from another view, which can’t be hydrated.
  host: { ngSkipHydration: 'true' },
})
export class RecordView implements OnInit {
  readonly view = input.required<Type<unknown>>();
  readonly values = input.required<Readonly<Record<string, unknown>>>();
  readonly handlers = input<ViewHandlers>({});
  /** What stands between its tags. */
  readonly content = input<TemplateRef<unknown>>();

  private readonly place = viewChild.required('place', {
    read: ViewContainerRef,
  });

  ngOnInit(): void {
    const place = this.place();
    const content = this.content();
    const nodes = content && place.createEmbeddedView(content).rootNodes;
    place.createComponent(this.view(), {
      projectableNodes: nodes && [nodes],
      bindings: [
        ...Object.keys(this.values()).map((name) =>
          inputBinding(name, () => this.values()[name]),
        ),
        ...Object.keys(this.handlers()).map((name) =>
          outputBinding<never>(name, (happened) =>
            this.handlers()[name](happened),
          ),
        ),
      ],
    });
  }
}
