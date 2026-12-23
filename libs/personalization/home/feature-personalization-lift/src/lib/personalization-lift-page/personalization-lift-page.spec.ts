import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { segmentTitle } from '@marketplace/entities/segment/model';
import {
  SegmentRepositoryFake,
  segmentMother,
} from '@marketplace/entities/segment/testing';
import {
  HomeSeed,
  provideHomeFakes,
} from '@marketplace/personalization/home/testing';
import { PersonalizationLiftPage } from '../personalization-lift-page/personalization-lift-page';

describe(PersonalizationLiftPage, () => {
  it('shows the newest', async () => {
    openPage({ segments: [segmentMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          segmentTitle(segmentMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ segments: segmentMother.list(3, { status: 'draft' }) });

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
    openPage({ segments: [] });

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
      (await screen.findAllByText(segmentTitle(segmentMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Personalized placements/ })
      ).getAttribute('href'),
    ).toBe('/wheels/personalization/home');
  });

  function openPage(seed: HomeSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideHomeFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(SegmentRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(PersonalizationLiftPage);
    return fake;
  }
});
