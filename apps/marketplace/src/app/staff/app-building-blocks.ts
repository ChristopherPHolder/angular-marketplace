import { Service } from '@angular/core';
import { Routes } from '@angular/router';
import { PageLayoutResolver } from '@marketplace/core/layout/data-access';
import {
  LayoutKind,
  OptionsDeclaration,
  PageStart,
} from '@marketplace/core/layout/util';
import { WidgetSettings } from '@marketplace/core/widgets/util';
import { loadLayoutOptions } from '@marketplace/layouts/registration';
import { LANGUAGES } from '@marketplace/shell/backend';
import {
  Blocks,
  BuildingBlocks,
} from '@marketplace/studio/markets/data-access';

/** Reads from the registry what this app can be made of, each part once it is needed. */
@Service({ autoProvided: false })
export class AppBuildingBlocks extends BuildingBlocks {
  readonly languages = LANGUAGES.map(({ code, name }) => ({
    value: code,
    label: name,
  }));

  async all(): Promise<Blocks> {
    return (await import('../registry/studio/blocks')).blocks;
  }

  /** It stands on the route of the page, which only its own area knows. */
  async pageStart(page: string): Promise<PageStart | undefined> {
    const [areaName, domainName] = page.split('/');
    const { areas } = await import('../registry/areas');
    const domains = await areas.find(({ path }) => path === areaName)?.load();
    const domain = domains?.find(({ path }) => path === domainName);
    const routes = (await domain?.loadChildren?.()) as Routes | undefined;
    return routes
      ?.flatMap((route) => [route, ...(route.children ?? [])])
      .map(({ resolve }) => resolve?.['page'] as PageLayoutResolver | undefined)
      .find((layout) => layout?.page === page)?.startWith;
  }

  async layoutOptions(
    kind: LayoutKind,
    name: string,
  ): Promise<OptionsDeclaration | undefined> {
    const layoutOptions = await loadLayoutOptions();
    return layoutOptions[`${kind}/${name}`]?.();
  }

  async widgetSettings(name: string): Promise<WidgetSettings | undefined> {
    const { widgetSettings } = await import(
      '../registry/studio/widget-settings'
    );
    return widgetSettings[name]?.();
  }
}
