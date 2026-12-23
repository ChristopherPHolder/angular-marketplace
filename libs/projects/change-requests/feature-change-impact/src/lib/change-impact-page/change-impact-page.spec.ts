import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { formTitle } from '@marketplace/entities/form/model';
import {
  FormRepositoryFake,
  formMother,
} from '@marketplace/entities/form/testing';
import { Project } from '@marketplace/entities/project/model';
import {
  ChangeRequestsSeed,
  provideChangeRequestsFakes,
} from '@marketplace/projects/change-requests/testing';
import { ChangeImpactPage } from '../change-impact-page/change-impact-page';

describe(ChangeImpactPage, () => {
  it('shows the newest', async () => {
    openPage({ forms: [formMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          formTitle(formMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ forms: formMother.list(3, { status: 'draft' }) });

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
    openPage({ forms: [] });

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
      (await screen.findAllByText(formTitle(formMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Project changes/ })
      ).getAttribute('href'),
    ).toBe('/wheels/projects/change-requests');
  });

  function openPage(seed: ChangeRequestsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideChangeRequestsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(FormRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ChangeImpactPage);
    return fake;
  }
});
