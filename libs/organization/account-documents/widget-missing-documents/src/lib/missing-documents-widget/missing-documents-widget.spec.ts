import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { MissingDocumentsWidget } from '../missing-documents-widget/missing-documents-widget';

describe(MissingDocumentsWidget, () => {
  it('counts what somebody ticks off', async () => {
    mountMissingDocuments();
    await screen.findByText('0 of 3');

    await userEvent.click(
      screen.getByRole('checkbox', { name: 'Framework agreement' }),
    );

    expect(await screen.findByText('1 of 3')).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountMissingDocuments();

    expect(
      (await screen.findAllByText('Framework agreement')).length,
    ).toBeGreaterThan(0);
  });

  function mountMissingDocuments(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(MissingDocumentsWidget);
  }
});
