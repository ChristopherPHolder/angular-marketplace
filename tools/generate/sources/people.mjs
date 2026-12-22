/** Who can sign in to the demo, and what the plan lets them do. */
import { accessTo } from '../../map/libraries.mjs';

const AREAS = {
  SELLING: ['selling', 'insights', 'earnings', 'advertising'],
  STAFF: ['studio', 'analytics', 'operations', 'platform'],
};

export function peopleFile(map) {
  const domainsOf = (names) =>
    map.areas
      .filter(({ name }) => names.includes(name))
      .flatMap((area) =>
        area.domains
          .filter((domain) => accessTo(area, domain) === 'permission')
          .map((domain) => `'${area.name}.${domain.name}'`),
      );
  return `import type { AuthenticatedPerson } from '@marketplace/core/authentication/contract';

/** Somebody to try the demo as. */
export interface DemoPerson extends AuthenticatedPerson {
  readonly email: string;
  readonly role: 'buyer' | 'seller' | 'staff';
  /** \`<area>.<domain>.view\` and \`.manage\`, as the plan names them. */
  readonly permissions: readonly string[];
  /** The company they act for. */
  readonly organization?: string;
  /** The seller that company is. */
  readonly sellerId?: string;
}

const SELLING = [${domainsOf(AREAS.SELLING).join(', ')}];
const STAFF = [${domainsOf(AREAS.STAFF).join(', ')}];

const everything = (domains: readonly string[]) =>
  domains.flatMap((domain) => [\`\${domain}.view\`, \`\${domain}.manage\`]);

/** The first three people of every market in the demo, with the same ids there. */
export const DEMO_PEOPLE: readonly DemoPerson[] = [
  { id: 'demo:1', name: 'Ada Field', email: 'ada.field@mail.invalid', role: 'buyer', permissions: [] },
  {
    id: 'demo:2',
    name: 'Milo Brandt',
    email: 'milo.brandt@mail.invalid',
    role: 'seller',
    permissions: everything(SELLING),
    organization: 'Harbour Supply',
    sellerId: 'demo:1',
  },
  {
    id: 'demo:3',
    name: 'Noor Vale',
    email: 'noor.vale@mail.invalid',
    role: 'staff',
    permissions: everything(STAFF),
    organization: 'The marketplace',
  },
];

export function demoPerson(id: string): DemoPerson | undefined {
  return DEMO_PEOPLE.find((one) => one.id === id);
}
`;
}
