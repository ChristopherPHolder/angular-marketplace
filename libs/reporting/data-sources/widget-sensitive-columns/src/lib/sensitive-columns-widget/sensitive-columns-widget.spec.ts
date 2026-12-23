import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { SensitiveColumnsWidget } from '../sensitive-columns-widget/sensitive-columns-widget';

describe(SensitiveColumnsWidget, () => {
  it('counts what is there', async () => {
    mountSensitiveColumns();

    expect(await screen.findByText('3 of 5')).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountSensitiveColumns();

    expect((await screen.findAllByText('City')).length).toBeGreaterThan(0);
  });

  function mountSensitiveColumns(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(SensitiveColumnsWidget);
  }
});
