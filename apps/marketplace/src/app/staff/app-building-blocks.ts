import { Service } from '@angular/core';
import { LayoutKind, OptionsDeclaration } from '@marketplace/core/layout/util';
import { WidgetSettings } from '@marketplace/core/widgets/util';
import {
  Blocks,
  BuildingBlocks,
} from '@marketplace/studio/markets/data-access';
import { LANGUAGES } from '../backend/api-text-source';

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

  async layoutOptions(
    kind: LayoutKind,
    name: string,
  ): Promise<OptionsDeclaration | undefined> {
    const { layoutOptions } = await import('../registry/layout-options');
    return layoutOptions[`${kind}/${name}`]?.();
  }

  async widgetSettings(name: string): Promise<WidgetSettings | undefined> {
    const { widgetSettings } = await import(
      '../registry/studio/widget-settings'
    );
    return widgetSettings[name]?.();
  }
}
