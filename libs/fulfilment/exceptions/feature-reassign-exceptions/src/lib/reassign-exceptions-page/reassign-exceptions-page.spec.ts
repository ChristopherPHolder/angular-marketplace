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
import { provideExceptionsFakes } from '@marketplace/fulfilment/exceptions/testing';
import { ReassignExceptionsPage } from '../reassign-exceptions-page/reassign-exceptions-page';

describe(ReassignExceptionsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'From person': 'Harbour', 'To person': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Reassign' }),
    );

    expect(
      await screen.findByText('The cases have a new owner.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'fulfilment/exceptions/reassign-exceptions',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Reassign' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'From person': 'Harbour', 'To person': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Reassign' }),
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
        provideExceptionsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ReassignExceptionsPage, {
      bindings: [inputBinding('caseId', () => 'demo:4')],
    });
    return api;
  }
});
