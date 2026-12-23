import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { Rule } from '@marketplace/design-system/rule-builder';
import { appTitle } from '@marketplace/entities/app/model';
import {
  AppRepositoryFake,
  appMother,
} from '@marketplace/entities/app/testing';
import {
  RuleLibrarySeed,
  provideRuleLibraryFakes,
} from '@marketplace/rules-engine/rule-library/testing';
import { TemplateAdoptionPage } from '../template-adoption-page/template-adoption-page';

describe(TemplateAdoptionPage, () => {
  it('shows the newest', async () => {
    openPage({ apps: [appMother.build({ id: 'demo:3' })] });

    expect(
      (await screen.findAllByText(appTitle(appMother.build({ id: 'demo:3' }))))
        .length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ apps: appMother.list(3, { status: 'draft' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Draft')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ apps: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(appTitle(appMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Rule templates/ })
      ).getAttribute('href'),
    ).toBe('/wheels/rules-engine/rule-library');
  });

  function openPage(seed: RuleLibrarySeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideRuleLibraryFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(AppRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(TemplateAdoptionPage);
    return fake;
  }
});
