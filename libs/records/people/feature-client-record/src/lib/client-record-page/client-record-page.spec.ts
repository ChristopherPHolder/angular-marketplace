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
import { clientTitle } from '@marketplace/entities/client/model';
import {
  clientMother,
  provideClientRepositoryFake,
  ClientRepositoryFake,
} from '@marketplace/entities/client/testing';
import { ClientRecordPage } from './client-record-page';

describe(ClientRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = clientMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideClientRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(ClientRepositoryFake).setClients([one]);
    TestBed.createComponent(ClientRecordPage);

    expect(
      (await screen.findAllByText(clientTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
