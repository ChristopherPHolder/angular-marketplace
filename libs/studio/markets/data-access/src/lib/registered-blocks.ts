import {
  EnvironmentProviders,
  InjectionToken,
  Service,
  inject,
  makeEnvironmentProviders,
} from '@angular/core';
import { Routes } from '@angular/router';
import { AreaRegistration } from '@marketplace/core/areas/util';
import { PageLayoutResolver } from '@marketplace/core/layout/data-access';
import {
  LayoutKind,
  OptionsDeclaration,
  PageStart,
} from '@marketplace/core/layout/util';
import {
  WidgetSettings,
  isPreset,
  withPreset,
} from '@marketplace/core/widgets/util';
import {
  Blocks,
  BuildingBlocks,
  Choice,
  SharedBlocks,
} from './building-blocks';

/** What an app is made of, and where to load what is known about it. */
export interface Registrations {
  readonly areas: readonly Pick<
    AreaRegistration,
    'path' | 'load' | 'loadBlocks' | 'widgets'
  >[];
  readonly loadShared: () => Promise<SharedBlocks>;
  /** By `<kind>/<name>` of the layout. */
  readonly loadLayoutOptions: () => Promise<
    Readonly<Record<string, () => Promise<OptionsDeclaration>>>
  >;
  /** The languages the app speaks, in their own words. */
  readonly languages: readonly Choice[];
}

const REGISTRATIONS = new InjectionToken<Registrations>('Registrations');

/** Lets the studio build with everything that is registered in this app. */
export function provideBuildingBlocks(
  registrations: Registrations,
): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: REGISTRATIONS, useValue: registrations },
    { provide: BuildingBlocks, useClass: RegisteredBlocks },
  ]);
}

/** Reads each part once it is needed. */
@Service({ autoProvided: false })
class RegisteredBlocks extends BuildingBlocks {
  private readonly registered = inject(REGISTRATIONS);
  readonly languages = this.registered.languages;

  async all(): Promise<Blocks> {
    const [shared, ...areas] = await Promise.all([
      this.registered.loadShared(),
      ...this.registered.areas.map((area) => area.loadBlocks()),
    ]);
    return {
      ...shared,
      modules: areas.flatMap(({ modules }) => modules),
      pages: areas.flatMap(({ pages }) => pages),
      widgets: areas.flatMap(({ widgets }) => widgets),
    };
  }

  /** It stands on the route of the page, which only its own area knows. */
  async pageStart(page: string): Promise<PageStart | undefined> {
    const [, domainName] = page.split('/');
    const domains = await this.areaOf(page)?.load();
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
    const options = await this.registered.loadLayoutOptions();
    return options[`${kind}/${name}`]?.();
  }

  async widgetSettings(name: string): Promise<WidgetSettings | undefined> {
    const area = this.areaOf(name);
    const blocks = await area?.loadBlocks();
    const like = blocks?.widgets.find((one) => one.name === name)?.like;
    if (!like) return blocks?.widgetSettings[name]?.();
    const [settings, found] = await Promise.all([
      this.widgetSettings(like),
      area?.widgets.find((one) => one.name === name)?.load(),
    ]);
    return settings && found && isPreset(found)
      ? withPreset(settings, found.options)
      : settings;
  }

  /** @param name of a page or a widget, such as `listing/details/gallery` */
  private areaOf(name: string) {
    const [area] = name.split('/');
    return this.registered.areas.find(({ path }) => path === area);
  }
}
