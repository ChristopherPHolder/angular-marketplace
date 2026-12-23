import { PagePlan, planPage } from './page-plan';
import {
  arrangeable,
  moved,
  readOwnLayout,
  rearrange,
} from './own-arrangement';

const place = (widget: string) => ({ widget });

const PLAN: PagePlan = planPage({
  template: 'dashboard',
  slots: {
    main: [
      { arrange: 'stack', widgets: [place('sales'), place('to-do')] },
      { arrange: 'stack', widgets: [place('news')] },
    ],
  },
});

const widgetsIn = ({ slots }: PagePlan) =>
  Object.values(slots)
    .flat()
    .flatMap(({ widgets }) => widgets.map((one) => one.placement.widget));

describe(rearrange, () => {
  it('hides and reorders, sections too', () => {
    const own = { hidden: ['to-do'], order: ['news', 'sales'] };

    expect(widgetsIn(rearrange(PLAN, own))).toEqual(['news', 'sales']);
  });

  it('still lists what is hidden, to bring it back', () => {
    const own = { hidden: ['to-do'], order: ['news'] };

    expect(arrangeable(PLAN, own)).toEqual(['news', 'sales', 'to-do']);
  });

  it('leaves a slot out once nothing is left of it', () => {
    const own = { hidden: ['sales', 'to-do', 'news'], order: [] };

    expect(rearrange(PLAN, own).slots).toEqual({});
  });
});

describe(moved, () => {
  it('stays within the list', () => {
    expect(moved(['a', 'b'], 'b', -1)).toEqual(['b', 'a']);
    expect(moved(['a', 'b'], 'b', 1)).toEqual(['a', 'b']);
  });
});

describe(readOwnLayout, () => {
  it('makes sense of what an older version stored', () => {
    expect(readOwnLayout({ hidden: 'x', saved: [{ name: 'A' }, 4] })).toEqual({
      hidden: [],
      order: [],
      saved: [{ name: 'A', hidden: [], order: [] }],
    });
  });
});
