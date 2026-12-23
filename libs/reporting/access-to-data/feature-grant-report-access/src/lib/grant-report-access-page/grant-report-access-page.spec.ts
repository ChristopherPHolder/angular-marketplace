import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideAccessToDataFakes } from '@marketplace/reporting/access-to-data/testing';
import { GrantReportAccessPage } from '../grant-report-access-page/grant-report-access-page';

describe(GrantReportAccessPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Access' });
    await fillInForm({
      'Role or e-mail': 'Harbour',
      'Report or folder': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Limits' });
    await fillInForm({
      Level: 'View',
      Reason: 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Grant it' }),
    );

    expect(
      await screen.findByText('Access is granted and logged.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'reporting/access-to-data/grant-report-access' } },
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
    await screen.findByRole('heading', { name: 'Access' });
    await fillInForm({
      'Role or e-mail': 'Harbour',
      'Report or folder': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Limits' });
    await fillInForm({
      Level: 'View',
      Reason: 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Access' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Access' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Access' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Access' });
    await fillInForm({
      'Role or e-mail': 'Harbour',
      'Report or folder': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Limits' });
    await fillInForm({
      Level: 'View',
      Reason: 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Grant it' }),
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
        provideAccessToDataFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(GrantReportAccessPage);
    return api;
  }
});
