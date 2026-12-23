import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { lotTitle } from '@marketplace/entities/lot/model';
import {
  lotMother,
  provideLotRepositoryFake,
  LotRepositoryFake,
} from '@marketplace/entities/lot/testing';
import { LotsPage } from './lots-page';

describe(LotsPage, () => {
  it('shows what there is', async () => {
    const one = lotMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideLotRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(LotRepositoryFake).setLots([one]);
    TestBed.createComponent(LotsPage);

    expect((await screen.findAllByText(lotTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
