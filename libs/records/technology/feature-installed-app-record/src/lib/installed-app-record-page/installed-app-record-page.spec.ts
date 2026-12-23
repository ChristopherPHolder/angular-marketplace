import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { installedAppTitle } from '@marketplace/entities/installed-app/model';
import {
  installedAppMother,
  provideInstalledAppRepositoryFake,
  InstalledAppRepositoryFake,
} from '@marketplace/entities/installed-app/testing';
import { InstalledAppRecordPage } from './installed-app-record-page';

describe(InstalledAppRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = installedAppMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideInstalledAppRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(InstalledAppRepositoryFake).setInstalledApps([one]);
    TestBed.createComponent(InstalledAppRecordPage);

    expect(
      (await screen.findAllByText(installedAppTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
