import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { projectTitle } from '@marketplace/entities/project/model';
import {
  ProjectRepositoryFake,
  projectMother,
} from '@marketplace/entities/project/testing';
import {
  TemplatesSeed,
  provideTemplatesFakes,
} from '@marketplace/projects/templates/testing';
import { PopularTemplateWidget } from '../popular-template-widget/popular-template-widget';

const project = projectMother.build({ id: 'demo:1', status: 'done' });

describe(PopularTemplateWidget, () => {
  it('leads to all about it', async () => {
    mountPopularTemplate();

    const link = await screen.findByRole('link', {
      name: 'Open a project to copy',
    });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/projects/templates');
  });

  it('disappears when there is nothing to show', async () => {
    mountPopularTemplate({
      seed: { projects: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There is no project to copy');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPopularTemplate({ seed: { projects: [] } });

    const words = await screen.findByText('There is no project to copy');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPopularTemplate({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountPopularTemplate();

    expect(
      (await screen.findAllByText(projectTitle(project))).length,
    ).toBeGreaterThan(0);
  });

  function mountPopularTemplate({
    seed = { projects: [project] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TemplatesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTemplatesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ProjectRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PopularTemplateWidget);
    return repository;
  }
});
