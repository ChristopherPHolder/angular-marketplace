import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { policyTitle } from '@marketplace/entities/policy/model';
import {
  PolicyRepositoryFake,
  policyMother,
} from '@marketplace/entities/policy/testing';
import {
  PoliciesSeed,
  providePoliciesFakes,
} from '@marketplace/returns-center/policies/testing';
import { WindowLengthWidget } from '../window-length-widget/window-length-widget';

const policy = policyMother.build({ id: 'demo:1', status: 'published' });

describe(WindowLengthWidget, () => {
  it('leads to all about it', async () => {
    mountWindowLength();

    const link = await screen.findByRole('link', { name: 'Read the policy' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/returns-center/policies/return-policy/demo:1');
  });

  it('disappears when there is nothing to show', async () => {
    mountWindowLength({
      seed: { policies: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No policy is published');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountWindowLength({ seed: { policies: [] } });

    const words = await screen.findByText('No policy is published');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountWindowLength({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountWindowLength();

    expect(
      (await screen.findAllByText(policyTitle(policy))).length,
    ).toBeGreaterThan(0);
  });

  function mountWindowLength({
    seed = { policies: [policy] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PoliciesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePoliciesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PolicyRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(WindowLengthWidget);
    return repository;
  }
});
