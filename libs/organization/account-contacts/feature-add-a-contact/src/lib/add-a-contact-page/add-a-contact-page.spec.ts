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
import { provideAccountContactsFakes } from '@marketplace/organization/account-contacts/testing';
import { AddAContactPage } from '../add-a-contact-page/add-a-contact-page';

describe(AddAContactPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Full name': 'Harbour',
      'E-mail': 'ada@harbour.example',
      'Responsible for': 'Orders',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add them' }),
    );

    expect(await screen.findByText('The contact is added.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'organization/account-contacts/add-a-contact',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add them' }),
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
      'Full name': 'Harbour',
      'E-mail': 'ada@harbour.example',
      'Responsible for': 'Orders',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add them' }),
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
        provideAccountContactsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AddAContactPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
