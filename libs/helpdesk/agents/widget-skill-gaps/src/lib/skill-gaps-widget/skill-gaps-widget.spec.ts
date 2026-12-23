import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  UserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import {
  AgentsSeed,
  provideAgentsFakes,
} from '@marketplace/helpdesk/agents/testing';
import { SkillGapsWidget } from '../skill-gaps-widget/skill-gaps-widget';

describe(SkillGapsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountSkillGaps({ options: { count: 2 } });

    await screen.findAllByText(userMother.list(1)[0].name);
    expect(screen.queryByText(userMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountSkillGaps({ label: 'In a tab' });

    await screen.findAllByText(userMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Invited, not yet started' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountSkillGaps({ seed: { users: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Everybody has started');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSkillGaps({ seed: { users: [] } });

    const words = await screen.findByText('Everybody has started');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSkillGaps({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountSkillGaps();

    expect(
      (await screen.findAllByText(userMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountSkillGaps({
    seed = { users: userMother.list(4, { status: 'invited' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AgentsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAgentsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(UserRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SkillGapsWidget);
    return repository;
  }
});
