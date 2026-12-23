import { calendarFile } from './calendar-entry';

describe(calendarFile, () => {
  it('writes the time without a time zone to guess', () => {
    const file = calendarFile({
      title: 'Doors open',
      startsAt: '2026-05-20T20:00:00+02:00',
    });

    expect(file).toContain('DTSTART:20260520T180000Z');
    expect(file).toContain('DTEND:20260520T190000Z');
  });

  it('escapes what means something in such a file', () => {
    const file = calendarFile({
      title: 'Kites, lamps; more',
      text: 'Bring a bag.\nSee you!',
      startsAt: '2026-05-20T18:00:00Z',
    });

    expect(unfolded(file)).toContain('SUMMARY:Kites\\, lamps\\; more');
    expect(unfolded(file)).toContain('DESCRIPTION:Bring a bag.\\nSee you!');
  });

  it('breaks long lines the way calendars expect', () => {
    const title = 'Ä🚲'.repeat(60);

    const file = calendarFile({ title, startsAt: '2026-05-20T18:00:00Z' });

    const bytes = file
      .split('\r\n')
      .map((line) => new TextEncoder().encode(line).length);
    expect(Math.max(...bytes)).toBeLessThanOrEqual(75);
    expect(unfolded(file)).toContain(title);
  });
});

const unfolded = (file: string) => file.replaceAll('\r\n ', '');
