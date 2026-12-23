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
import { SurveyWidget } from '../survey-widget/survey-widget';

describe(SurveyWidget, () => {
  it('sends the answers, and thanks for them', async () => {
    mountSurvey();
    await screen.findByLabelText(/^How was your visit\?/);

    await fillInForm({ 'How was your visit?': 'Great' });
    await userEvent.click(screen.getByRole('button', { name: 'Send answers' }));

    expect(await screen.findByText('Thank you for telling us')).toBeInstanceOf(
      HTMLElement,
    );
  });

  function mountSurvey({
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
    TestBed.createComponent(SurveyWidget);
  }
});
