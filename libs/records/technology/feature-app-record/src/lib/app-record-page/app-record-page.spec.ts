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
import { appTitle } from '@marketplace/entities/app/model';
import {
  appMother,
  provideAppRepositoryFake,
  AppRepositoryFake,
} from '@marketplace/entities/app/testing';
import { AppRecordPage } from './app-record-page';

describe(AppRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = appMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideAppRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(AppRepositoryFake).setApps([one]);
    TestBed.createComponent(AppRecordPage);

    expect((await screen.findAllByText(appTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
