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
import { sourceConnectionTitle } from '@marketplace/entities/source-connection/model';
import {
  sourceConnectionMother,
  provideSourceConnectionRepositoryFake,
  SourceConnectionRepositoryFake,
} from '@marketplace/entities/source-connection/testing';
import { SourceConnectionRecordPage } from './source-connection-record-page';

describe(SourceConnectionRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = sourceConnectionMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideSourceConnectionRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(SourceConnectionRepositoryFake).setSourceConnections([one]);
    TestBed.createComponent(SourceConnectionRecordPage);

    expect(
      (await screen.findAllByText(sourceConnectionTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
