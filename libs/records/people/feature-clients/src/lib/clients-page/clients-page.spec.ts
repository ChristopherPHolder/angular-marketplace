import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { clientTitle } from '@marketplace/entities/client/model';
import {
  clientMother,
  provideClientRepositoryFake,
  ClientRepositoryFake,
} from '@marketplace/entities/client/testing';
import { ClientsPage } from './clients-page';

describe(ClientsPage, () => {
  it('shows what there is', async () => {
    const one = clientMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideClientRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(ClientRepositoryFake).setClients([one]);
    TestBed.createComponent(ClientsPage);

    expect(
      (await screen.findAllByText(clientTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
