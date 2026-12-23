import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PolicyRepositoryFake,
  policyMother,
} from '@marketplace/entities/policy/testing';
import {
  StandardsSeed,
  provideStandardsFakes,
} from '@marketplace/quality/standards/testing';
import { NonCoveredWidget } from '../non-covered-widget/non-covered-widget';

describe(NonCoveredWidget, () => {
  it('shows no more than the market wants', async () => {
    mountNonCovered({ options: { count: 2 } });

    await screen.findAllByText(policyMother.list(1)[0].title);
    expect(screen.queryByText(policyMother.list(3)[2].title)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountNonCovered({ label: 'In a tab' });

    await screen.findAllByText(policyMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Not yet covered' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountNonCovered({ seed: { policies: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Every standard is covered');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNonCovered({ seed: { policies: [] } });

    const words = await screen.findByText('Every standard is covered');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNonCovered({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountNonCovered();

    expect(
      (await screen.findAllByText(policyMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountNonCovered({
    seed = { policies: policyMother.list(4, { status: 'draft' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: StandardsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideStandardsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PolicyRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NonCoveredWidget);
    return repository;
  }
});
