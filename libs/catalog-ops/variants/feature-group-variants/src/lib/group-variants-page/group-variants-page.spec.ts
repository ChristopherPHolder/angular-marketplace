import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideVariantsFakes } from '@marketplace/catalog-ops/variants/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { GroupVariantsPage } from '../group-variants-page/group-variants-page';

describe(GroupVariantsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Family name': 'Harbour',
      'Product numbers, one per line': 'Close to the water, if possible',
      'Differ by': 'Size',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Group them' }),
    );

    expect(await screen.findByText('Grouped into one family.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'catalog-ops/variants/group-variants' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Group them' }),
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
      'Family name': 'Harbour',
      'Product numbers, one per line': 'Close to the water, if possible',
      'Differ by': 'Size',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Group them' }),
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
        provideVariantsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(GroupVariantsPage);
    return api;
  }
});
