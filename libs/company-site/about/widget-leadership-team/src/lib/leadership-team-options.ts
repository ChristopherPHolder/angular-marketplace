/** Somebody who leads the company, or a part of it. */
export interface Leader {
  readonly name: string;
  readonly role: string;
  /** The group people can filter by, such as `Management` or `Supervisory board`. */
  readonly group?: string;
  readonly about: string;
  /** Since when, such as `2019`. */
  readonly since?: string;
  readonly picture?: string;
  /** What they can be asked about. */
  readonly topics?: readonly string[];
}

/** What a market can choose about this widget. */
export interface LeadershipTeamOptions {
  readonly heading: string;
  readonly text: string;
  readonly leaders: readonly Leader[];
}

export const LEADERSHIP_TEAM_DEFAULTS: LeadershipTeamOptions = {
  heading: 'Who leads {company}',
  text: '',
  leaders: [
    {
      name: 'Ines Aldermoor',
      role: 'Chief executive',
      group: 'Management',
      since: '2018',
      about:
        'Ines sold bicycles before joining, first in a shop and later here. Every Friday morning is reserved for calls from customers.',
      topics: ['Strategy', 'Sellers'],
    },
    {
      name: 'Tobiah Renn',
      role: 'Money and planning',
      group: 'Management',
      since: '2020',
      about:
        'Tobiah makes sure that money we hold for others is never money we use. Before that: ten years of checking the books of cooperatives.',
      topics: ['Finance', 'Investors'],
    },
    {
      name: 'Mirela Okonjo-Faber',
      role: 'Product and technology',
      group: 'Management',
      since: '2016',
      about:
        'Mirela wrote the first search of the market and still answers when it is down. Leads 140 people who build and run everything.',
      topics: ['Technology', 'Security'],
    },
    {
      name: 'Jonte Vasquel',
      role: 'People and places',
      group: 'Management',
      since: '2022',
      about:
        'Jonte looks after how we hire, learn and work together, and after the four houses we do it in.',
      topics: ['Jobs', 'Offices'],
    },
    {
      name: 'Hedda Brandvik',
      role: 'Chair',
      group: 'Supervisory board',
      since: '2021',
      about:
        'Hedda led a chain of repair shops for twenty years. The board meets six times a year and appoints the management.',
    },
    {
      name: 'Samir Quell',
      role: 'Elected by the sellers',
      group: 'Supervisory board',
      since: '2024',
      about:
        'Samir sells restored radios and speaks for everybody who sells here. A change of the fees needs this vote.',
    },
    {
      name: 'Lioba Santen',
      role: 'Elected by the staff',
      group: 'Supervisory board',
      since: '2023',
      about:
        'Lioba works in customer service and brings to the board what goes wrong every day.',
    },
  ],
};

/** Fills the gaps. */
export function readLeadershipTeamOptions(
  options: Partial<LeadershipTeamOptions> = {},
): LeadershipTeamOptions {
  return { ...LEADERSHIP_TEAM_DEFAULTS, ...options };
}
