import { TestBed } from '@angular/core/testing';
import { Actions } from '@marketplace/core/actions/util';
import { WidgetChoice } from './widget-choice';

const MAP = { widget: 'discovery/stores/store-map' };

describe(WidgetChoice, () => {
  it('gives back what somebody chose, starting with what is there', async () => {
    const choice = setup((widgets) =>
      widgets.answer({ ...MAP, design: 'large' }),
    );

    expect(await choice.ask(MAP)).toEqual({ ...MAP, design: 'large' });
    expect(choice.start()).toEqual(MAP);
  });

  it('gives nothing when somebody changes their mind, not what was chosen before', async () => {
    let isFirst = true;
    const choice = setup((widgets) => {
      if (isFirst) widgets.answer(MAP);
      isFirst = false;
    });
    await choice.ask();

    expect(await choice.ask()).toBeUndefined();
  });

  /** `library` is what somebody does once it is open. */
  function setup(library: (widgets: WidgetChoice) => void): WidgetChoice {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: Actions,
          useValue: {
            isAvailable: (name) => name === 'widget.pick',
            run: async () => library(TestBed.inject(WidgetChoice)),
          } satisfies Actions,
        },
      ],
    });
    return TestBed.inject(WidgetChoice);
  }
});
