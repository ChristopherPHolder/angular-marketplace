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
  StoriesSeed,
  provideStoriesFakes,
} from '@marketplace/community/stories/testing';
import { guideTitle } from '@marketplace/entities/guide/model';
import {
  GuideRepositoryFake,
  guideMother,
} from '@marketplace/entities/guide/testing';
import { StoriesPage } from '../stories-page/stories-page';

describe(StoriesPage, () => {
  it('shows what there is', async () => {
    const guides = guideMother.list(3, { kind: 'article' });
    await openPage({ guides });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Stories' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(guideTitle(guides[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      guides: [
        guideMother.build({ id: 'demo:1', title: 'Lantern', kind: 'article' }),
        guideMother.build({ id: 'demo:2', title: 'Compass', kind: 'article' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { guides: guideMother.list(2, { kind: 'article' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const guides = guideMother.list(1, { kind: 'article' });
    await openPage({ guides }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(GuideRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(guideTitle(guides[0]))).length,
    ).toBeGreaterThan(0);
  });

  async function openPage(seed: StoriesSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideStoriesFakes(seed),
        provideRouter(
          [{ path: 'page', component: StoriesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(GuideRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
