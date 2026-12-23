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
import { ComposeABundlePage } from '../compose-a-bundle-page/compose-a-bundle-page';

describe(ComposeABundlePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Name: 'Harbour',
      'Product numbers, one per line': 'Close to the water, if possible',
      'Bundle price': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the bundle' }),
    );

    expect(
      await screen.findByText('The bundle can be quoted now.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'quoting/bundles/compose-a-bundle' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the bundle' }),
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
      Name: 'Harbour',
      'Product numbers, one per line': 'Close to the water, if possible',
      'Bundle price': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the bundle' }),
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
    TestBed.createComponent(ComposeABundlePage);
    return api;
  }
});
