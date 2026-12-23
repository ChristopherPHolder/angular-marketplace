import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  AppRepositoryFake,
  appMother,
} from '@marketplace/entities/app/testing';
import {
  RuleLibrarySeed,
  provideRuleLibraryFakes,
} from '@marketplace/rules-engine/rule-library/testing';
import { PopularTemplatesWidget } from '../popular-templates-widget/popular-templates-widget';

const appsInTest = [
  appMother.build({ id: 'demo:1', name: 'Shipping zones', installs: 410 }),
  appMother.build({ id: 'demo:2', name: 'Fraud basics', installs: 275 }),
  appMother.build({ id: 'demo:3', name: 'Welcome discount', installs: 130 }),
];

describe(PopularTemplatesWidget, () => {
  it('starts with the largest', async () => {
    mountPopularTemplates();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Shipping zones');
  });

  it('disappears when there is nothing to show', async () => {
    mountPopularTemplates({
      seed: { apps: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No templates yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPopularTemplates({ seed: { apps: [] } });

    const words = await screen.findByText('No templates yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPopularTemplates({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountPopularTemplates({
    seed = { apps: appsInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RuleLibrarySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRuleLibraryFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(AppRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PopularTemplatesWidget);
    return repository;
  }
});
