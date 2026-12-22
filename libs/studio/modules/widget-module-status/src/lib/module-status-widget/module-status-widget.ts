import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { ModulesStore } from '@marketplace/studio/modules/data-access';
import {
  ModuleStatusOptions,
  readModuleStatusOptions,
} from '../module-status-options';

/** Parts of the business that are off, or that change with the next version. */
@Component({
  selector: 'studio-module-status-widget',
  imports: [MarketLink, Skeleton, TextPipe],
  template: `@if (rows(); as rows) {
      <h2>{{ heading | text: { count: rows.length } }}</h2>
      @if (rows.length) {
        <ul>
          @for (module of rows; track module.block.name) {
            <li>
              <a
                coreMarketLink="studio/modules/module-settings"
                [marketLinkParams]="{ module: module.block.name }"
                >{{ module.block.label | text }}</a
              >
            </li>
          }
        </ul>
      } @else {
        <p>{{ 'Nothing to see here' | text }}</p>
      }
    } @else {
      <ds-skeleton shape="block" height="160px" />
    }`,
  styles: `
    :host {
      display: block;
    }

    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font-size: 1.125rem;
    }

    ul {
      display: grid;
      gap: calc(var(--space) * 2);
      margin: 0;
      padding: 0;
      list-style: none;
    }

    p {
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class ModuleStatusWidget {
  private readonly options = readModuleStatusOptions(
    injectWidget<ModuleStatusOptions>().options,
  );
  private readonly store = inject(ModulesStore);
  protected readonly heading =
    this.options.shows === 'what changes'
      ? '{count} modules change'
      : '{count} modules are off';
  protected readonly rows = computed(() =>
    this.store
      .modules()
      ?.filter(({ isOn, isChanged }) =>
        this.options.shows === 'what changes' ? isChanged : !isOn,
      ),
  );
}
