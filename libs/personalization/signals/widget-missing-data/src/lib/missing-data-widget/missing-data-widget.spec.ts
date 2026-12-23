import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { MissingDataWidget } from '../missing-data-widget/missing-data-widget';

describe(MissingDataWidget, () => {
  it('counts what is there', async () => {
    mountMissingData();

    expect(await screen.findByText('3 of 5')).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountMissingData();

    expect((await screen.findAllByText('Location')).length).toBeGreaterThan(0);
  });

  function mountMissingData(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(MissingDataWidget);
  }
});
