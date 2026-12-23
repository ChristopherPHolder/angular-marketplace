import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideRestrictionsFakes } from '@marketplace/cross-border/restrictions/testing';
import { RequestALicenseCheckPage } from '../request-a-license-check-page/request-a-license-check-page';

describe(RequestALicenseCheckPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Item number': 'Harbour', Destination: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask for the check' }),
    );

    expect(
      await screen.findByText('Legal answers within three days.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'cross-border/restrictions/request-a-license-check' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask for the check' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Item number': 'Harbour', Destination: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask for the check' }),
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
        provideRestrictionsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RequestALicenseCheckPage);
    return api;
  }
});
