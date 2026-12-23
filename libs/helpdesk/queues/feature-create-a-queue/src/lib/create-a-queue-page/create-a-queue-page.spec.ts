import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideQueuesFakes } from '@marketplace/helpdesk/queues/testing';
import { CreateAQueuePage } from '../create-a-queue-page/create-a-queue-page';

describe(CreateAQueuePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Queue name': 'Harbour', Topic: 'Account' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the queue' }),
    );

    expect(await screen.findByText('The queue is ready.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'helpdesk/queues/create-a-queue', about: 'demo:4' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the queue' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Queue name': 'Harbour', Topic: 'Account' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the queue' }),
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
        provideQueuesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(CreateAQueuePage, {
      bindings: [inputBinding('caseId', () => 'demo:4')],
    });
    return api;
  }
});
