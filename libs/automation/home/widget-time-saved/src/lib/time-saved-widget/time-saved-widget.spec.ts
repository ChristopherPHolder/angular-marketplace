import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  HomeSeed,
  provideHomeFakes,
} from '@marketplace/automation/home/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  WorkflowRepositoryFake,
  workflowMother,
} from '@marketplace/entities/workflow/testing';
import { TimeSavedWidget } from '../time-saved-widget/time-saved-widget';

describe(TimeSavedWidget, () => {
  it('shows no more than the market wants', async () => {
    mountTimeSaved({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(workflowMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountTimeSaved({ label: 'In a tab' });

    await screen.findAllByText(workflowMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'Time saved' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountTimeSaved({ seed: { workflows: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No workflow is on yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTimeSaved({ seed: { workflows: [] } });

    const words = await screen.findByText('No workflow is on yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTimeSaved({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountTimeSaved();

    expect(
      (await screen.findAllByText(workflowMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountTimeSaved({
    seed = {
      workflows: workflowMother.list(4, { status: 'on', minutesSaved: 7 }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HomeSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHomeFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(WorkflowRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(TimeSavedWidget);
    return repository;
  }
});
