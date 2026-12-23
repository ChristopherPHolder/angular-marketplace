import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { liveShowTitle } from '@marketplace/entities/live-show/model';
import {
  liveShowMother,
  provideLiveShowRepositoryFake,
  LiveShowRepositoryFake,
} from '@marketplace/entities/live-show/testing';
import { LiveShowsPage } from './live-shows-page';

describe(LiveShowsPage, () => {
  it('shows what there is', async () => {
    const one = liveShowMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideLiveShowRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(LiveShowRepositoryFake).setLiveShows([one]);
    TestBed.createComponent(LiveShowsPage);

    expect(
      (await screen.findAllByText(liveShowTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
