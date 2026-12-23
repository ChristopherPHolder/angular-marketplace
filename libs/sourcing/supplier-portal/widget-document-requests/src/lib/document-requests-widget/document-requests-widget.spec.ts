import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { DocumentRequestsWidget } from '../document-requests-widget/document-requests-widget';

describe(DocumentRequestsWidget, () => {
  it('counts what somebody ticks off', async () => {
    mountDocumentRequests();
    await screen.findByText('0 of 3');

    await userEvent.click(
      screen.getByRole('checkbox', { name: 'Tax certificate' }),
    );

    expect(await screen.findByText('1 of 3')).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountDocumentRequests();

    expect(
      (await screen.findAllByText('Tax certificate')).length,
    ).toBeGreaterThan(0);
  });

  function mountDocumentRequests(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(DocumentRequestsWidget);
  }
});
