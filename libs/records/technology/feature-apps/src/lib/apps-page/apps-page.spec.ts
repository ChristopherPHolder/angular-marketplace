import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { appTitle } from '@marketplace/entities/app/model';
import {
  appMother,
  provideAppRepositoryFake,
  AppRepositoryFake,
} from '@marketplace/entities/app/testing';
import { AppsPage } from './apps-page';

describe(AppsPage, () => {
  it('shows what there is', async () => {
    const one = appMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideAppRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(AppRepositoryFake).setApps([one]);
    TestBed.createComponent(AppsPage);

    expect((await screen.findAllByText(appTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
