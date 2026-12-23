import { widgetSettings, withPreset } from './widget-settings';

interface PlanOptions {
  readonly title: string;
  readonly most: number;
  readonly words: readonly string[];
  readonly plans: readonly Plan[];
}

interface Plan {
  readonly name: string;
  readonly price?: number;
  readonly isBest: boolean;
  readonly parts: readonly string[];
}

const USUAL: PlanOptions = {
  title: 'Plans',
  most: 3,
  words: ['Fast', 'Safe'],
  plans: [
    { name: 'Small', price: 5, isBest: false, parts: ['One seat'] },
    { name: 'Large', isBest: true, parts: ['Ten seats', 'Support'] },
  ],
};

describe(widgetSettings, () => {
  it('starts with what the widget shows when nobody chose anything', () => {
    expect(settings.toAnswers({ title: 'Our plans' })).toEqual({
      title: 'Our plans',
      most: 3,
      words: 'Fast\nSafe',
      plans: [
        'Small | 5 | no | One seat',
        'Large |  | yes | Ten seats; Support',
      ],
    });
  });

  it('gives back the same options when nothing was changed', () => {
    expect(settings.toOptions(settings.toAnswers({}))).toEqual(USUAL);
  });

  it('takes lines somebody wrote, without the empty ones', () => {
    const answers = { ...settings.toAnswers({}), words: ' Kind \n\nCalm\n' };

    expect(settings.toOptions(answers)['words']).toEqual(['Kind', 'Calm']);
  });

  it('understands that somebody took every line away', () => {
    const answers = { ...settings.toAnswers({}), plans: [], words: '' };

    expect(settings.toOptions(answers)).toMatchObject({ plans: [], words: [] });
  });

  it('asks for what the widget can’t do without', () => {
    const needed = settings.schema.fields.filter(({ required }) => required);

    expect(needed.map(({ name }) => name)).toEqual(['most']);
  });

  it('starts a preset with its own options, and keeps what somebody chose', () => {
    const { toAnswers } = withPreset(settings, { title: 'For teams', most: 5 });

    expect(toAnswers({ most: 9 })).toMatchObject({
      title: 'For teams',
      most: 9,
      words: 'Fast\nSafe',
    });
  });

  const settings = widgetSettings<PlanOptions>(
    (options) => ({ ...USUAL, ...options }),
    [
      { name: 'title', label: 'Heading', type: 'text' },
      { name: 'most', label: 'How many', type: 'number' },
      { name: 'words', label: 'Words', type: 'long-text' },
      {
        name: 'plans',
        label: 'Plans',
        type: 'rows',
        columns: [
          { name: 'name', label: 'Name', type: 'text', required: true },
          { name: 'price', label: 'Price', type: 'number' },
          { name: 'isBest', label: 'Best', type: 'yes-no', required: true },
          {
            name: 'parts',
            label: 'Parts',
            type: 'text',
            required: true,
            isList: true,
          },
        ],
      },
    ],
  );
});
