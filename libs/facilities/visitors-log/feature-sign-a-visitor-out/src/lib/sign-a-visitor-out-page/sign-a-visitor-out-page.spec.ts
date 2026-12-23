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
import { provideVisitorsLogFakes } from '@marketplace/facilities/visitors-log/testing';
import { SignAVisitorOutPage } from '../sign-a-visitor-out-page/sign-a-visitor-out-page';

describe(SignAVisitorOutPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Visitor name': 'Harbour', 'Pass returned': true });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Sign out' }),
    );

    expect(await screen.findByText('The visit is closed.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'facilities/visitors-log/sign-a-visitor-out',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Sign out' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Visitor name': 'Harbour', 'Pass returned': true });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Sign out' }),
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
        provideVisitorsLogFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SignAVisitorOutPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
