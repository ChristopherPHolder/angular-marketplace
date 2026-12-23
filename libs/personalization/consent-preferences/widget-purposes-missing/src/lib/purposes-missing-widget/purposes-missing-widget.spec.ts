import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { PurposesMissingWidget } from '../purposes-missing-widget/purposes-missing-widget';

describe(PurposesMissingWidget, () => {
  it('counts what is there', async () => {
    mountPurposesMissing();

    expect(await screen.findByText('2 of 4')).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountPurposesMissing();

    expect((await screen.findAllByText('Measuring')).length).toBeGreaterThan(0);
  });

  function mountPurposesMissing(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(PurposesMissingWidget);
  }
});
