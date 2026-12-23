import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { DriftFoundWidget } from '../drift-found-widget/drift-found-widget';

describe(DriftFoundWidget, () => {
  it('counts what is there', async () => {
    mountDriftFound();

    expect(await screen.findByText('2 of 4')).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountDriftFound();

    expect((await screen.findAllByText('Schedules')).length).toBeGreaterThan(0);
  });

  function mountDriftFound(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(DriftFoundWidget);
  }
});
