import { READY_THEMES } from './ready-themes';
import { readThemeFile, toThemeFile } from './theme-file';

describe(toThemeFile, () => {
  it.each(READY_THEMES)('gives $name back as it was', ({ theme }) => {
    const { theme: read, rejected } = readThemeFile(toThemeFile(theme));

    expect(read).toMatchObject(theme);
    expect(rejected).toEqual([]);
  });

  it('writes what design tools understand', () => {
    expect(JSON.parse(toThemeFile({ 'color-primary': '#ff0000' }))).toEqual({
      'color-primary': {
        $type: 'color',
        $value: { colorSpace: 'srgb', components: [1, 0, 0], hex: '#ff0000' },
      },
    });
  });
});

describe(readThemeFile, () => {
  it('reads groups, and says what it left out', () => {
    const file = {
      color: {
        $type: 'color',
        primary: { $value: { colorSpace: 'srgb', components: [0, 0, 1] } },
        brand: { $value: '#123456' },
      },
      font: { body: { $value: ['Avenir Next', 'sans-serif'] } },
      radius: { $value: { value: 8, unit: 'px' } },
    };

    expect(readThemeFile(JSON.stringify(file))).toEqual({
      theme: {
        'color-primary': '#0000ff',
        'color-on-primary': '#ffffff',
        'font-body': '"Avenir Next", sans-serif',
        radius: '8px',
      },
      rejected: ['color-brand'],
    });
  });

  it('reads variables somebody copied from a stylesheet', () => {
    const { theme } = readThemeFile(
      ':root { --color-text: #222222; --radius: 4px }',
    );

    expect(theme).toEqual({ 'color-text': '#222222', radius: '4px' });
  });

  it('survives anything else', () => {
    expect(readThemeFile('{ not json')).toEqual({ theme: {}, rejected: [] });
    expect(readThemeFile('')).toEqual({ theme: {}, rejected: [] });
  });
});
