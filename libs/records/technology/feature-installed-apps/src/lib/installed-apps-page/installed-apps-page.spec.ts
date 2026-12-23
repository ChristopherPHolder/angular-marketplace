import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { installedAppTitle } from '@marketplace/entities/installed-app/model';
import {
  installedAppMother,
  provideInstalledAppRepositoryFake,
  InstalledAppRepositoryFake,
} from '@marketplace/entities/installed-app/testing';
import { InstalledAppsPage } from './installed-apps-page';

describe(InstalledAppsPage, () => {
  it('shows what there is', async () => {
    const one = installedAppMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideInstalledAppRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(InstalledAppRepositoryFake).setInstalledApps([one]);
    TestBed.createComponent(InstalledAppsPage);

    expect(
      (await screen.findAllByText(installedAppTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
