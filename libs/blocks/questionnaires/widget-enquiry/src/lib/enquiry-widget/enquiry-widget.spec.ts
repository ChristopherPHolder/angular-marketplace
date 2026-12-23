import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideQuestionnairesFakes } from '@marketplace/blocks/questionnaires/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { ConfigurationLayer } from '@marketplace/core/configuration/util';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { EnquiryWidget } from '../enquiry-widget/enquiry-widget';

describe(EnquiryWidget, () => {
  it('sends the answers, and thanks for them', async () => {
    mountEnquiry();
    await screen.findByLabelText(/^Your name/);

    await fillInForm({
      'Your name': 'Something of our own',
      'Email address': 'ada@example.com',
      'Your message': 'Is it still for sale?',
    });
    await userEvent.click(screen.getByRole('button', { name: 'Send message' }));

    expect(await screen.findByText('Your message is with us')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('sends nothing before it has what it needs', async () => {
    mountEnquiry();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send message' }),
    );

    expect(
      await screen.findByLabelText(/^Your name/, {
        selector: '[aria-invalid="true"]',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Your message is with us')).toBeNull();
  });

  function mountEnquiry({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ConfigurationLayer } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideQuestionnairesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onPost('markets/wheels/requests', {
      id: '1',
      status: 'sent',
    });
    TestBed.createComponent(EnquiryWidget);
  }
});
