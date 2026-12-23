import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { tillTitle } from '@marketplace/entities/till/model';
import {
  tillMother,
  provideTillRepositoryFake,
  TillRepositoryFake,
} from '@marketplace/entities/till/testing';
import { TillsPage } from './tills-page';

describe(TillsPage, () => {
  it('shows what there is', async () => {
    const one = tillMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideTillRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(TillRepositoryFake).setTills([one]);
    TestBed.createComponent(TillsPage);

    expect((await screen.findAllByText(tillTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
