import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { MissingSectionsWidget } from '../missing-sections-widget/missing-sections-widget';

describe(MissingSectionsWidget, () => {
  it('counts what is there', async () => {
    mountMissingSections();

    expect(await screen.findByText('2 of 5')).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountMissingSections();

    expect(
      (await screen.findAllByText('Letter from the board')).length,
    ).toBeGreaterThan(0);
  });

  function mountMissingSections(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(MissingSectionsWidget);
  }
});
