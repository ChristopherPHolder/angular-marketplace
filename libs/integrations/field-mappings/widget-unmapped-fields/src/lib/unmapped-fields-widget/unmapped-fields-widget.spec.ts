import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { UnmappedFieldsWidget } from '../unmapped-fields-widget/unmapped-fields-widget';

describe(UnmappedFieldsWidget, () => {
  it('counts what is there', async () => {
    mountUnmappedFields();

    expect(await screen.findByText('3 of 6')).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountUnmappedFields();

    expect((await screen.findAllByText('Colour')).length).toBeGreaterThan(0);
  });

  function mountUnmappedFields(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(UnmappedFieldsWidget);
  }
});
