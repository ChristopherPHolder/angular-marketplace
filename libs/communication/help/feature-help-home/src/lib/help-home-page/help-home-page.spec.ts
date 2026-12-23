import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  HelpSeed,
  provideHelpFakes,
} from '@marketplace/communication/help/testing';
import { guideTitle } from '@marketplace/entities/guide/model';
import {
  GuideRepositoryFake,
  guideMother,
} from '@marketplace/entities/guide/testing';
import { HelpHomePage } from '../help-home-page/help-home-page';

describe(HelpHomePage, () => {
  it('shows the newest', async () => {
    openPage({ guides: [guideMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          guideTitle(guideMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ guides: [] });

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
      (await screen.findAllByText(guideTitle(guideMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says what is good to know', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'Asked most often' }),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage(seed: HelpSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [provideHelpFakes(seed), provideRouter([])],
    });
    const fake = TestBed.inject(GuideRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(HelpHomePage);
    return fake;
  }
});
