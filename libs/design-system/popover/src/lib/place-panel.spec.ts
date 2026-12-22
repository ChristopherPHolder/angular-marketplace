import { placePanel, type Placement } from './place-panel';

const SCREEN = { width: 400, height: 600 };
const PANEL = { width: 200, height: 240 };
const BELOW: Placement = {
  side: 'below',
  align: 'start',
  isRightToLeft: false,
};

describe(placePanel, () => {
  it('goes below its trigger, from the same edge', () => {
    const trigger = { left: 40, top: 100, width: 80, height: 40 };

    expect(placePanel(trigger, PANEL, SCREEN, BELOW)).toMatchObject({
      left: 40,
      top: 148,
    });
  });

  it('goes to the other side when there is more room', () => {
    const trigger = { left: 40, top: 500, width: 80, height: 40 };

    expect(placePanel(trigger, PANEL, SCREEN, BELOW)).toMatchObject({
      top: 252,
    });
  });

  it('stays within the screen', () => {
    const trigger = { left: 340, top: 100, width: 40, height: 40 };

    expect(placePanel(trigger, PANEL, SCREEN, BELOW)).toMatchObject({
      left: 192,
    });
  });

  it('starts at the right where people read from there', () => {
    const trigger = { left: 240, top: 100, width: 80, height: 40 };
    const placement = { ...BELOW, isRightToLeft: true };

    expect(placePanel(trigger, PANEL, SCREEN, placement)).toMatchObject({
      left: 120,
    });
  });
});
