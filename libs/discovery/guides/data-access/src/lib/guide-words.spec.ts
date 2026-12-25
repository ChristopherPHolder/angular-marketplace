import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  GuideRepositoryFake,
  guideMother,
  provideGuideRepositoryFake,
} from '@marketplace/entities/guide/testing';
import { guideTopics, injectGuideWords } from './guide-words';

describe(guideTopics, () => {
  it('names the main topic first, and each once', () => {
    const guide = guideMother.build({
      topic: 'Engines',
      moreTopics: ['Boats', 'Engines'],
    });

    expect(guideTopics(guide)).toEqual(['Engines', 'Boats']);
  });
});

describe(injectGuideWords, () => {
  it('counts the published guides behind each word, by name', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideGuideRepositoryFake(),
      ],
    });
    const status = 'published';
    TestBed.inject(GuideRepositoryFake).setGuides([
      guideMother.build({ id: 'demo:1', status, tags: ['sail', 'motor'] }),
      guideMother.build({ id: 'demo:2', status, tags: ['motor'] }),
      guideMother.build({ id: 'demo:3', status: 'draft', tags: ['oars'] }),
    ]);

    const words = TestBed.runInInjectionContext(() =>
      injectGuideWords(({ tags = [] }) => tags),
    );

    await expect.poll(words).toEqual([
      { word: 'motor', count: 2 },
      { word: 'sail', count: 1 },
    ]);
  });
});
