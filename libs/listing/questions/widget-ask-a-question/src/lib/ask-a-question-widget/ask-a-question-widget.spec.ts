import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  QuestionsSeed,
  provideQuestionsFakes,
} from '@marketplace/listing/questions/testing';
import { AskAQuestionOptions } from '../ask-a-question-options';
import { AskAQuestionSettings } from '../ask-a-question-settings/ask-a-question-settings';
import { AskAQuestionWidget } from '../ask-a-question-widget/ask-a-question-widget';

describe(AskAQuestionWidget, () => {
  it.each(['full', 'panel'])('sends the answers as “%s”', async (design) => {
    mountAskAQuestion({ design });
    await screen.findByLabelText(/^Your question/);

    await fillInForm({ 'Your question': 'Is it still for sale?' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Send question' }),
    );

    expect(
      await screen.findByText('Your question is on its way'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('asks in a dialog where there is little room', async () => {
    mountAskAQuestion({ design: 'compact' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask the seller' }),
    );

    expect(
      await screen.findByRole('dialog', { name: 'Ask the seller' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('needs a page that is about one', async () => {
    mountAskAQuestion({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountAskAQuestion({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: QuestionsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideQuestionsFakes(seed),
        provideRouter([]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(AskAQuestionWidget);
  }

  function mountSettings(options: Partial<AskAQuestionOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<AskAQuestionOptions>) => void>();
    TestBed.createComponent(AskAQuestionSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
