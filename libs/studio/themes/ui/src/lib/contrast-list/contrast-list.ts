import { Component, computed, input, output } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { ColorName, ContrastProblem } from '@marketplace/core/theming/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';

/** What people in the studio call each color. */
export const COLOR_LABELS: Record<ColorName, string> = {
  'color-primary': 'Main color',
  'color-on-primary': 'Text on buttons',
  'color-background': 'Background',
  'color-surface': 'Panels',
  'color-text': 'Text',
  'color-text-muted': 'Quiet text',
  'color-border': 'Lines',
  'color-success': 'Good news',
  'color-warning': 'Warnings',
  'color-danger': 'Errors',
  'color-focus': 'Around what is selected',
  'color-button': 'Buttons',
  'color-on-button': 'Text on those buttons',
  'color-strong': 'Dark areas',
  'color-on-strong': 'Text on dark areas',
  'color-tint': 'Tinted areas',
  'color-heading': 'Headings',
};

/** Which colors can't be read on which. While there is one, nothing can be published. */
@Component({
  selector: 'studio-contrast-list',
  imports: [Button, Icon, NumberPipe, TextPipe],
  template: `<p [class.good]="!problems().length">
      <ds-icon [name]="problems().length ? 'warning' : 'success'" />
      {{
        (problems().length
          ? 'Not everybody can read this yet'
          : 'Everybody can read this'
        ) | text
      }}
    </p>
    @if (lines().length) {
      <ul>
        @for (line of lines(); track line.id) {
          <li>
            {{ '{color} on {on}' | text: line.names }}
            @if (line.atNight) {
              ({{ 'At night' | text }})
            }
            <small>{{
              'Contrast {contrast}, and it takes {needed}'
                | text
                  : {
                      contrast: line.contrast | number,
                      needed: line.needed | number,
                    }
            }}</small>
          </li>
        }
      </ul>
      @if (canFix()) {
        <button
          dsButton
          type="button"
          variant="secondary"
          size="small"
          (click)="fixed.emit()"
        >
          {{ 'Make it readable' | text }}
        </button>
      }
    }`,
  styles: `
    :host {
      display: block;
    }

    p {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      margin: 0;
      color: var(--color-warning);
      font-weight: 600;
    }

    .good {
      color: var(--color-success);
    }

    ul {
      display: grid;
      gap: calc(var(--space) * 2);
      margin: calc(var(--space) * 3) 0 0;
      padding: 0;
      list-style: none;
    }

    button {
      margin-block-start: calc(var(--space) * 3);
    }

    small {
      display: block;
      color: var(--color-text-muted);
    }
  `,
})
export class ContrastList {
  readonly problems = input.required<readonly ContrastProblem[]>();

  /** Offers to make the colors darker or lighter. */
  readonly canFix = input(false);
  readonly fixed = output<void>();

  protected readonly lines = computed(() =>
    this.problems().map(({ color, on, contrast, needed, atNight }) => ({
      id: `${color} ${on} ${atNight ?? ''}`,
      atNight,
      names: { color: COLOR_LABELS[color], on: COLOR_LABELS[on] },
      contrast: Math.floor(contrast * 10) / 10,
      needed,
    })),
  );
}
