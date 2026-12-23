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
import { provideTechniciansFakes } from '@marketplace/field-service/technicians/testing';
import { AddATechnicianPage } from '../add-a-technician-page/add-a-technician-page';

describe(AddATechnicianPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Name of the technician': 'Harbour',
      'Contact e-mail': 'ada@harbour.example',
      'Main trade': 'Electrical',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add them' }),
    );

    expect(
      await screen.findByText('An invitation is on its way.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'field-service/technicians/add-a-technician',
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
      'Name of the technician': 'Harbour',
      'Contact e-mail': 'ada@harbour.example',
      'Main trade': 'Electrical',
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
        provideTechniciansFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AddATechnicianPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
