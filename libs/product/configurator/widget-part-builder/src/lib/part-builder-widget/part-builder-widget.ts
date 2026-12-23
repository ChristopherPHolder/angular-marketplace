import { Component, computed, inject, signal } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { ConfiguratorStore } from '@marketplace/product/configurator/data-access';
import { groupBy } from '@marketplace/toolkit/collections';
import { PartBuilderGroup } from '../part-builder-group';
import {
  PartBuilderOptions,
  readPartBuilderOptions,
} from '../part-builder-options';

/** Put it together part by part, with what it costs. */
@Component({
  selector: 'product-part-builder-widget',
  imports: [Alert, AmountPipe, Button, Radio, RadioOption, TextPipe],
  templateUrl: './part-builder-widget.html',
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
    .both {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    @container (width >= 48rem) {
      .both {
        grid-template-columns: 1fr 16rem;
      }
      aside {
        position: sticky;
        inset-block-start: calc(var(--space) * 4);
      }
    }
    h3 {
      flex-basis: 100%;
      margin: calc(var(--space) * 3) 0 0;
      font: 600 1.0625rem var(--font-heading);
    }
    aside {
      display: grid;
      align-self: start;
      gap: calc(var(--space) * 2);
      padding: calc(var(--space) * 5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
    small {
      color: var(--color-text-muted);
    }
    .total {
      font: 700 1.5rem var(--font-heading);
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class PartBuilderWidget {
  private readonly widget = injectWidget<PartBuilderOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ConfiguratorStore);
  protected readonly options = readPartBuilderOptions(this.widget.options);
  private readonly choice = signal<Readonly<Record<string, string>>>({});
  protected readonly groups = computed((): readonly PartBuilderGroup[] =>
    [...groupBy(this.options.parts, ({ group }) => group)].map(
      ([name, parts]) => ({
        name,
        parts,
        chosen:
          parts.find((one) => one.name === this.choice()[name]) ?? parts[0],
      }),
    ),
  );
  protected readonly total = computed(() =>
    this.groups().reduce((sum, { chosen }) => sum + chosen.price, 0),
  );
  protected readonly sending = new Attempt();
  protected readonly isSent = signal(false);

  protected pick({
    group,
    name,
  }: {
    readonly group: string;
    readonly name: string;
  }): void {
    this.choice.update((choice) => ({ ...choice, [group]: name }));
  }

  protected async order(): Promise<void> {
    const parts = Object.fromEntries(
      this.groups().map(({ name, chosen }) => [name, chosen.name]),
    );
    this.isSent.set(
      await this.sending.run(() =>
        this.store.send('part-builder', { ...parts, total: this.total() }),
      ),
    );
  }
}
