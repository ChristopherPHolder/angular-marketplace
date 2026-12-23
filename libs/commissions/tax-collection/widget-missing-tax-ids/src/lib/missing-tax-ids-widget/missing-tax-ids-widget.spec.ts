import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { MissingTaxIdsWidget } from '../missing-tax-ids-widget/missing-tax-ids-widget';

describe(MissingTaxIdsWidget, () => {
  it('counts what is there', async () => {
    mountMissingTaxIds();

    expect(await screen.findByText('2 of 4')).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountMissingTaxIds();

    expect((await screen.findAllByText('Sole traders')).length).toBeGreaterThan(
      0,
    );
  });

  function mountMissingTaxIds(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(MissingTaxIdsWidget);
  }
});
