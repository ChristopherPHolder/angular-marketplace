import { isPlatformServer } from '@angular/common';
import {
  Component,
  PLATFORM_ID,
  PendingTasks,
  ViewContainerRef,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  inputBinding,
  output,
  outputBinding,
  untracked,
  viewChild,
} from '@angular/core';
import { injectArrivesLater } from '@marketplace/core/api/util';
import { FieldRegistry, FieldSurface } from '@marketplace/core/catalog/util';
import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { Texts } from '@marketplace/core/localization/util';
import { plainText } from './plain-text';

const EDITABLE: readonly FieldSurface[] = ['filter', 'form-input', 'settings'];

/**
 * One attribute, drawn by the library in `fields/` for its type. Until that is
 * loaded it shows its content, or the value as text when there is none.
 */
@Component({
  selector: 'core-field',
  template: `
    @if (!component()) {
      <ng-content>{{ text() }}</ng-content>
    }
    <ng-container #outlet />
  `,
})
export class Field {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<unknown>();
  readonly surface = input<FieldSurface>('display');
  /** For a filter, an input or its settings. */
  readonly valueChange = output<unknown>();

  private readonly fields = inject(FieldRegistry);
  private readonly texts = inject(Texts);
  private readonly outlet = viewChild.required('outlet', {
    read: ViewContainerRef,
  });

  private readonly type = computed(() => this.attribute().type);
  protected readonly component = computed(() =>
    this.fields.find(this.type(), this.surface()),
  );
  protected readonly text = computed(() =>
    plainText(this.value(), this.attribute(), this.texts),
  );

  constructor() {
    effect(() => {
      const component = this.component();
      const surface = this.surface();
      const outlet = this.outlet();
      untracked(() => {
        outlet.clear();
        if (!component) return;
        outlet.createComponent(component, {
          bindings: [
            inputBinding('attribute', this.attribute),
            inputBinding('value', this.value),
            ...(EDITABLE.includes(surface)
              ? [
                  outputBinding('valueChange', (value) =>
                    this.valueChange.emit(value),
                  ),
                ]
              : []),
          ],
        });
      });
    });
    const load = () => this.fields.preload([this.type()], [this.surface()]);
    afterNextRender(load);
    // The server waits for it and says so in the page, so that the browser has
    // it before the page comes to life. Too late for a part that is sent after.
    if (isPlatformServer(inject(PLATFORM_ID)) && !injectArrivesLater()) {
      const tasks = inject(PendingTasks);
      effect(() => {
        if (!this.component()) tasks.run(load);
      });
    }
  }
}
