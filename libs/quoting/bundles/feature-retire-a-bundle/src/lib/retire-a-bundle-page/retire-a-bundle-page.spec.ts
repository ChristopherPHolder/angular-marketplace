import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideBundlesFakes } from '@marketplace/quoting/bundles/testing';
import { RetireABundlePage } from '../retire-a-bundle-page/retire-a-bundle-page';

describe(RetireABundlePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Bundle name': 'Harbour', 'Last day': '2026-04-02' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Retire it' }),
    );

    expect(
      await screen.findByText('Retired. Open quotes keep their price.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'quoting/bundles/retire-a-bundle' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Retire it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Bundle name': 'Harbour', 'Last day': '2026-04-02' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Retire it' }),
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
        provideBundlesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RetireABundlePage);
    return api;
  }
});
