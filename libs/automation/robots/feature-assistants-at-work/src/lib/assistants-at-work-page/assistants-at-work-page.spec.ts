import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  RobotsSeed,
  provideRobotsFakes,
} from '@marketplace/automation/robots/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { workflowTitle } from '@marketplace/entities/workflow/model';
import {
  WorkflowRepositoryFake,
  workflowMother,
} from '@marketplace/entities/workflow/testing';
import { AssistantsAtWorkPage } from '../assistants-at-work-page/assistants-at-work-page';

describe(AssistantsAtWorkPage, () => {
  it('shows what there is', async () => {
    const workflows = workflowMother.list(3, {});
    await openPage({ workflows });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Assistants at work',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(workflowTitle(workflows[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      workflows: [
        workflowMother.build({ id: 'demo:1', name: 'Lantern' }),
        workflowMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ workflows: workflowMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const workflows = workflowMother.list(1, {});
    await openPage({ workflows }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(WorkflowRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(workflowTitle(workflows[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ workflows: workflowMother.list(2, { status: 'draft' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'undefined (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(WorkflowRepositoryFake)
          .getWorkflows()
          .map(({ status }) => status),
      )
      .toEqual(['on', 'on']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = workflowMother.list(2);
    await openPage(
      {
        workflows: [
          { ...first, status: 'draft' },
          { ...second, status: 'on' },
        ],
      },
      '?status=on',
    );

    expect(
      (await screen.findAllByText(workflowTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(workflowTitle(first))).toEqual([]);
  });

  async function openPage(seed: RobotsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideRobotsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: AssistantsAtWorkPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(WorkflowRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
