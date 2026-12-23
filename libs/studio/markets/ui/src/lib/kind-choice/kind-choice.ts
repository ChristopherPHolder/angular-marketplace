import { Component, computed, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Switch } from '@marketplace/design-system/switch';
import { toggleItem } from '@marketplace/toolkit/collections';

/** A kind of listing, as much as it takes to choose it. */
export interface NamedKind {
  readonly name: string;
  readonly label: string;
}

/** All kinds of listing, or only some of them. */
@Component({
  selector: 'studio-kind-choice',
  imports: [Checkbox, Switch, TextPipe],
  template: `<fieldset [disabled]="locked()">
    <legend>{{ legend() }}</legend>
    <ds-switch
      [checked]="!chosen()"
      (checkedChange)="changed.emit($event ? undefined : all())"
      >{{ everything() | text }}</ds-switch
    >
    @if (chosen(); as chosen) {
      <div class="kinds">
        @for (kind of kinds(); track kind.name) {
          <ds-checkbox
            [checked]="chosen.includes(kind.name)"
            (checkedChange)="toggle(kind.name)"
            >{{ kind.label | text }}</ds-checkbox
          >
        }
      </div>
    }
  </fieldset>`,
  styles: `
    fieldset {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      border: 0;
    }
    legend {
      padding: 0;
      margin-block-end: calc(var(--space) * 3);
      font-size: 1.125rem;
      font-weight: 600;
    }
    .kinds {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2) calc(var(--space) * 5);
    }
  `,
})
export class KindChoice {
  readonly legend = input.required<string>();
  /** What the switch for all of them says. */
  readonly everything = input('Everything sold here');
  /** Missing means every kind, also those that come later. */
  readonly chosen = input<readonly string[]>();
  readonly kinds = input.required<readonly NamedKind[]>();
  readonly locked = input(false);
  readonly changed = output<readonly string[] | undefined>();

  /** To start with all, and take away what doesn't fit. */
  protected readonly all = computed(() => this.kinds().map(({ name }) => name));

  /** Kinds that are gone go for good with the next change. */
  protected toggle(kind: string): void {
    const chosen = toggleItem(this.chosen() ?? [], kind);
    this.changed.emit(this.all().filter((name) => chosen.includes(name)));
  }
}
