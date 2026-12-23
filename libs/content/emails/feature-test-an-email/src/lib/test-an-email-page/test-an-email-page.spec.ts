import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideEmailsFakes } from '@marketplace/content/emails/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { TestAnEmailPage } from '../test-an-email-page/test-an-email-page';

describe(TestAnEmailPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Send it to': 'ada@harbour.example',
      'Which email': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the test' }),
    );

    expect(
      await screen.findByText('Sent. Look into your inbox in a minute.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'content/emails/test-an-email' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the test' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      'Send it to': 'ada@harbour.example',
      'Which email': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the test' }),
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
        provideEmailsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(TestAnEmailPage);
    return api;
  }
});
