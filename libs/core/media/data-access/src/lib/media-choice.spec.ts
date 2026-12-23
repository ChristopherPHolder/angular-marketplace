import { TestBed } from '@angular/core/testing';
import { Action, Actions } from '@marketplace/core/actions/util';
import { Picture } from '@marketplace/core/media/util';
import { MediaChoice } from './media-choice';

describe(MediaChoice, () => {
  it('gives back what somebody chose in the library', async () => {
    const choice = setup((media) => media.answer([picture('a')]));

    expect(await choice.ask({ search: 'pier' })).toEqual([picture('a')]);
    expect(choice.wish()).toEqual({ search: 'pier' });
  });

  it('gives one picture, unless several were asked for', async () => {
    const choice = setup((media) => media.answer([picture('a'), picture('b')]));

    expect(await choice.ask()).toHaveLength(1);
    expect(await choice.ask({ many: true })).toHaveLength(2);
  });

  it('gives nothing when the library is closed again, not what was chosen before', async () => {
    let isFirst = true;
    const choice = setup((media) => {
      if (isFirst) media.answer([picture('a')]);
      isFirst = false;
    });
    await choice.ask();

    expect(await choice.ask()).toEqual([]);
  });

  /** `library` is what somebody does once it is open. */
  function setup(library: (media: MediaChoice) => void): MediaChoice {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: Actions,
          useValue: {
            isAvailable: (name: string) => name === 'media.pick',
            run: async (_: Action) => library(TestBed.inject(MediaChoice)),
          } satisfies Actions,
        },
      ],
    });
    return TestBed.inject(MediaChoice);
  }

  const picture = (name: string): Picture => ({
    src: `/${name}.jpg`,
    alt: name,
    width: 4,
    height: 3,
  });
});
