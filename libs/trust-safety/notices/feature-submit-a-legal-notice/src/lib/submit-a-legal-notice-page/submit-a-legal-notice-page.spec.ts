import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideNoticesFakes } from '@marketplace/trust-safety/notices/testing';
import { SubmitALegalNoticePage } from '../submit-a-legal-notice-page/submit-a-legal-notice-page';

describe(SubmitALegalNoticePage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Content' });
    await fillInForm({
      'Address of the content': 'https://harbour.example/file',
      'What kind of breach': 'Intellectual property',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Your grounds' });
    await fillInForm({
      'Why it is unlawful': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'You' });
    await fillInForm({
      'Your name or organisation': 'Harbour',
      'E-mail': 'ada@harbour.example',
      'I state this in good faith': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Submit the notice' }),
    );

    expect(
      await screen.findByText(
        'We received your notice. You get a reference and an answer.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'trust-safety/notices/submit-a-legal-notice' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'Content' });
    await fillInForm({
      'Address of the content': 'https://harbour.example/file',
      'What kind of breach': 'Intellectual property',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Your grounds' });
    await fillInForm({
      'Why it is unlawful': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'You' });
    await fillInForm({
      'Your name or organisation': 'Harbour',
      'E-mail': 'ada@harbour.example',
      'I state this in good faith': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Content' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Content' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Content' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Content' });
    await fillInForm({
      'Address of the content': 'https://harbour.example/file',
      'What kind of breach': 'Intellectual property',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Your grounds' });
    await fillInForm({
      'Why it is unlawful': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'You' });
    await fillInForm({
      'Your name or organisation': 'Harbour',
      'E-mail': 'ada@harbour.example',
      'I state this in good faith': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Submit the notice' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideNoticesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SubmitALegalNoticePage);
    return api;
  }
});
