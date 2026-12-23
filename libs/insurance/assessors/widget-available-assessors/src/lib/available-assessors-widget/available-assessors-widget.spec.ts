import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PartnerRepositoryFake,
  partnerMother,
} from '@marketplace/entities/partner/testing';
import {
  AssessorsSeed,
  provideAssessorsFakes,
} from '@marketplace/insurance/assessors/testing';
import { AvailableAssessorsWidget } from '../available-assessors-widget/available-assessors-widget';

describe(AvailableAssessorsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountAvailableAssessors({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(partnerMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountAvailableAssessors({ label: 'In a tab' });

    await screen.findAllByText(partnerMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Available assessors' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountAvailableAssessors({
      seed: { partners: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nobody is free');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountAvailableAssessors({ seed: { partners: [] } });

    const words = await screen.findByText('Nobody is free');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountAvailableAssessors({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountAvailableAssessors();

    expect(
      (await screen.findAllByText(partnerMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountAvailableAssessors({
    seed = { partners: partnerMother.list(4, { status: 'active', orders: 7 }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AssessorsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAssessorsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PartnerRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(AvailableAssessorsWidget);
    return repository;
  }
});
