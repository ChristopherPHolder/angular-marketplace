import { drawWays, frameOf, stepAt } from './draw-flow';
import { Flow } from './flow';

const flow: Flow = {
  steps: [
    { id: 's1', type: 'trigger', settings: {}, x: 0, y: 0 },
    { id: 's2', type: 'condition', settings: {}, x: -100, y: 160 },
    { id: 's3', type: 'end', settings: {}, x: 0, y: 320 },
  ],
  links: [
    { from: 's1', port: 'next', to: 's2' },
    { from: 's2', port: 'yes', to: 's3' },
  ],
};

describe(frameOf, () => {
  it('has room for everything, also left of the first step', () => {
    expect(frameOf(flow)).toEqual({
      left: -164,
      top: -64,
      width: 460,
      height: 572,
    });
  });
});

describe(drawWays, () => {
  it('goes from the bottom of a step to the top of the next', () => {
    const [first] = drawWays(flow);

    expect(first).toMatchObject({
      from: 's1',
      to: 's2',
      start: { x: 280, y: 152 },
      path: 'M 280 152 C 280 188 180 188 180 224',
      middle: { x: 230, y: 188 },
    });
  });

  it('puts several ways next to each other, and ends the open ones', () => {
    const [, yes, no] = drawWays(flow);

    expect(yes).toMatchObject({ label: 'Yes', isNamed: true, to: 's3' });
    expect(no.to).toBeUndefined();
    expect(no.middle).toEqual({ x: no.start.x, y: no.start.y + 36 });
    expect(no.start.x).toBeGreaterThan(yes.start.x);
  });
});

describe(stepAt, () => {
  it('finds what is under a point', () => {
    expect(stepAt(flow, { x: 70, y: 230 })?.id).toBe('s2');
    expect(stepAt(flow, { x: 5, y: 5 })).toBeUndefined();
  });
});
