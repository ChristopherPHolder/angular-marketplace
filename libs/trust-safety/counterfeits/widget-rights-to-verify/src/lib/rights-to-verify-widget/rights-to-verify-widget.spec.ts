import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CompanyRepositoryFake,
  companyMother,
} from '@marketplace/entities/company/testing';
import {
  CounterfeitsSeed,
  provideCounterfeitsFakes,
} from '@marketplace/trust-safety/counterfeits/testing';
import { RightsToVerifyWidget } from '../rights-to-verify-widget/rights-to-verify-widget';

describe(RightsToVerifyWidget, () => {
  it('shows no more than the market wants', async () => {
    mountRightsToVerify({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(companyMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountRightsToVerify({ label: 'In a tab' });

    await screen.findAllByText(companyMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Rights to verify' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountRightsToVerify({
      seed: { companies: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No claim waits');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRightsToVerify({ seed: { companies: [] } });

    const words = await screen.findByText('No claim waits');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRightsToVerify({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountRightsToVerify();

    expect(
      (await screen.findAllByText(companyMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountRightsToVerify({
    seed = { companies: companyMother.list(4, { status: 'prospect' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CounterfeitsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCounterfeitsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CompanyRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RightsToVerifyWidget);
    return repository;
  }
});
